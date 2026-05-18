import { Lead } from '../models/Lead.model';
import { ApiError } from '../utils/ApiError';
import { ROLES } from '../constants/roles';
import { escapeRegex } from '../utils/escapeRegex';
import { ILead, IUserDocument } from '../types/common';
import { Types } from 'mongoose';

export interface GetLeadsQuery {
  page?: number;
  limit?: number;
  status?: string;
  source?: string;
  search?: string;
  sort?: 'latest' | 'oldest';
}

export class LeadService {
  /**
   * Creates a new lead.
   * SALES users' leads are automatically owned by themselves.
   * ADMIN users can optionally specify another owner.
   */
  static async createLead(leadData: Partial<ILead>, currentUser: IUserDocument) {
    let ownerId: string | Types.ObjectId = currentUser._id;

    if (currentUser.role === ROLES.ADMIN && leadData.owner) {
      ownerId = leadData.owner as string;
    }

    const lead = await Lead.create({
      ...leadData,
      owner: ownerId,
    });

    // Populate owner info
    return lead.populate('owner', 'name email role');
  }

  /**
   * Fetches paginated leads with advanced filters (search, status, source).
   * Restricts results for SALES users to only their owned leads.
   */
  static async getLeads(query: GetLeadsQuery, currentUser: IUserDocument) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(query.limit) || 10)); // Safe clamp, default 10
    const skip = (page - 1) * limit;

    const filter: any = {};

    // 1. Enforce RBAC ownership filter
    if (currentUser.role === ROLES.SALES) {
      filter.owner = currentUser._id;
    }

    // 2. Apply status filter
    if (query.status) {
      filter.status = query.status;
    }

    // 3. Apply source filter
    if (query.source) {
      filter.source = query.source;
    }

    // 4. Apply case-insensitive search by name or email with escaped regex
    if (query.search) {
      const escaped = escapeRegex(query.search);
      filter.$or = [
        { name: { $regex: escaped, $options: 'i' } },
        { email: { $regex: escaped, $options: 'i' } },
      ];
    }

    // 5. Apply sorting
    let sortOption: any = { createdAt: -1 }; // default: latest
    if (query.sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    // 6. Execute DB query with page skips and counts
    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .populate('owner', 'name email role'),
      Lead.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      leads,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  /**
   * Fetches a single lead by ID, checking ownership boundaries.
   */
  static async getLeadById(id: string, currentUser: IUserDocument) {
    const lead = await Lead.findById(id).populate('owner', 'name email role');
    if (!lead) {
      throw new ApiError(404, 'Lead not found');
    }

    // RBAC: SALES users can only view their own leads
    const ownerDoc = lead.owner as any;
    if (currentUser.role === ROLES.SALES && ownerDoc._id.toString() !== currentUser._id.toString()) {
      throw new ApiError(403, 'Forbidden: You do not have permission to view this lead');
    }

    return lead;
  }

  /**
   * Updates a lead.
   * SALES users can only update their own leads.
   */
  static async updateLead(id: string, updateData: Partial<ILead>, currentUser: IUserDocument) {
    const lead = await Lead.findById(id);
    if (!lead) {
      throw new ApiError(404, 'Lead not found');
    }

    // RBAC check
    if (currentUser.role === ROLES.SALES && lead.owner.toString() !== currentUser._id.toString()) {
      throw new ApiError(403, 'Forbidden: You do not have permission to update this lead');
    }

    // Safety: SALES users cannot change the lead owner
    if (currentUser.role === ROLES.SALES) {
      delete updateData.owner;
    }

    // Perform update
    const updatedLead = await Lead.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).populate('owner', 'name email role');

    return updatedLead;
  }

  /**
   * Deletes a lead.
   * SALES users can only delete their own leads.
   */
  static async deleteLead(id: string, currentUser: IUserDocument) {
    const lead = await Lead.findById(id);
    if (!lead) {
      throw new ApiError(404, 'Lead not found');
    }

    // RBAC check
    if (currentUser.role === ROLES.SALES && lead.owner.toString() !== currentUser._id.toString()) {
      throw new ApiError(403, 'Forbidden: You do not have permission to delete this lead');
    }

    await lead.deleteOne();
    return { id };
  }
}
