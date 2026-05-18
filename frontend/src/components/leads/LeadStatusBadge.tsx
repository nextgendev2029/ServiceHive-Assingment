import React from 'react';
import { Badge } from '../ui/Badge';
import { LEAD_STATUS, LeadStatus } from '../../constants/lead';

interface LeadStatusBadgeProps {
  status: LeadStatus;
  className?: string;
}

export const LeadStatusBadge: React.FC<LeadStatusBadgeProps> = ({ status, className }) => {
  const getVariant = () => {
    switch (status) {
      case LEAD_STATUS.QUALIFIED:
        return 'success'; // Emerald
      case LEAD_STATUS.NEW:
        return 'info';    // Blue
      case LEAD_STATUS.CONTACTED:
        return 'warning'; // Amber
      case LEAD_STATUS.LOST:
        return 'danger';  // Red
      default:
        return 'neutral';
    }
  };

  return (
    <Badge variant={getVariant()} className={className}>
      {status}
    </Badge>
  );
};

export default LeadStatusBadge;
