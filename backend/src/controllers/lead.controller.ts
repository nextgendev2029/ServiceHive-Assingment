import { Request, Response } from 'express';
import { LeadService } from '../services/lead.service';
import { CsvService } from '../services/csv.service';
import { asyncHandler } from '../utils/asyncHandler';
import { apiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/ApiError';
import { Lead } from '../models/Lead.model';
import { ROLES } from '../constants/roles';
import { escapeRegex } from '../utils/escapeRegex';

export class LeadController {
  /**
   * Creates a new lead.
   */
  static createLead = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }
    const lead = await LeadService.createLead(req.body, req.user);
    const formatted = apiResponse(201, lead, 'Lead created successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });

  /**
   * Fetches paginated leads based on search/status/source filters.
   */
  static getLeads = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }
    const { page, limit, status, source, search, sort } = req.query;

    const result = await LeadService.getLeads(
      {
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined,
        status: status as string,
        source: source as string,
        search: search as string,
        sort: sort as 'latest' | 'oldest',
      },
      req.user
    );

    const formatted = apiResponse(200, result, 'Leads fetched successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });

  /**
   * Fetches a single lead by ID.
   */
  static getLeadById = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }
    const lead = await LeadService.getLeadById(req.params.id, req.user);
    const formatted = apiResponse(200, lead, 'Lead retrieved successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });

  /**
   * Updates an existing lead.
   */
  static updateLead = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }
    const lead = await LeadService.updateLead(req.params.id, req.body, req.user);
    const formatted = apiResponse(200, lead, 'Lead updated successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });

  /**
   * Deletes an existing lead.
   */
  static deleteLead = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }
    const result = await LeadService.deleteLead(req.params.id, req.user);
    const formatted = apiResponse(200, result, 'Lead deleted successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });

  /**
   * Exports filtered leads to CSV, respecting RBAC bounds.
   */
  static exportLeadsCSV = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }

    const { status, source, search, sort } = req.query;
    const filter: any = {};

    // Apply exact same filters as list query (minus pagination skips)
    if (req.user.role === ROLES.SALES) {
      filter.owner = req.user._id;
    }
    if (status) {
      filter.status = status as string;
    }
    if (source) {
      filter.source = source as string;
    }
    if (search) {
      const escaped = escapeRegex(search as string);
      filter.$or = [
        { name: { $regex: escaped, $options: 'i' } },
        { email: { $regex: escaped, $options: 'i' } },
      ];
    }

    let sortOption: any = { createdAt: -1 };
    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const leads = await Lead.find(filter)
      .sort(sortOption)
      .populate('owner', 'name email role');

    const csvData = CsvService.generateLeadsCSV(leads);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=leads_export_${Date.now()}.csv`);
    
    return res.status(200).send(csvData);
  });
}
