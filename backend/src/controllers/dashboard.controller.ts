import { Request, Response } from 'express';
import { Lead } from '../models/Lead.model';
import { LEAD_STATUS } from '../constants/lead';
import { ROLES } from '../constants/roles';
import { asyncHandler } from '../utils/asyncHandler';
import { apiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/ApiError';

export class DashboardController {
  /**
   * Generates dashboard overview stats, respecting RBAC boundaries.
   */
  static getStats = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }

    const filter: any = {};

    // Filter leads to the user's own if role is SALES
    if (req.user.role === ROLES.SALES) {
      filter.owner = req.user._id;
    }

    // Parallel aggregation of dashboard stats
    const [
      totalLeads,
      newLeads,
      contactedLeads,
      qualifiedLeads,
      lostLeads,
      sourceBreakdownRaw,
      recentLeads,
    ] = await Promise.all([
      Lead.countDocuments(filter),
      Lead.countDocuments({ ...filter, status: LEAD_STATUS.NEW }),
      Lead.countDocuments({ ...filter, status: LEAD_STATUS.CONTACTED }),
      Lead.countDocuments({ ...filter, status: LEAD_STATUS.QUALIFIED }),
      Lead.countDocuments({ ...filter, status: LEAD_STATUS.LOST }),
      // Grouping by lead source
      Lead.aggregate([
        { $match: { ...filter, source: { $exists: true } } },
        { $group: { _id: '$source', count: { $sum: 1 } } },
      ]),
      // Retrieve the 5 most recent leads
      Lead.find(filter)
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('owner', 'name email role'),
    ]);

    // Map source breakdown to a reliable format with defaults
    const sourceBreakdown = {
      Website: 0,
      Instagram: 0,
      Referral: 0,
    };

    sourceBreakdownRaw.forEach((item) => {
      if (item._id in sourceBreakdown) {
        sourceBreakdown[item._id as keyof typeof sourceBreakdown] = item.count;
      }
    });

    const stats = {
      totalLeads,
      statusBreakdown: {
        new: newLeads,
        contacted: contactedLeads,
        qualified: qualifiedLeads,
        lost: lostLeads,
      },
      sourceBreakdown,
      recentLeads,
    };

    const formatted = apiResponse(200, stats, 'Dashboard statistics aggregated successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });
}
