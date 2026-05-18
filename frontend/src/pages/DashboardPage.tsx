import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Target, CheckCircle2, RefreshCw, BarChart3, Users, Star, ArrowUpRight, TrendingUp } from 'lucide-react';
import { DashboardApi } from '../api/dashboard.api';
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card';
import { Spinner } from '../components/ui/Spinner';
import { ErrorState } from '../components/ui/ErrorState';
import { LeadStatusBadge } from '../components/leads/LeadStatusBadge';
import { formatDate } from '../utils/formatDate';
import { useAuthStore } from '../store/auth.store';
import { LeadDetailsDrawer } from '../components/leads/LeadDetailsDrawer';
import { Lead } from '../types/lead';

export const DashboardPage: React.FC = () => {
  const { user: currentUser } = useAuthStore();
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // TanStack Query for dashboard stats
  const { data: statsData, isLoading, isError, refetch } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: DashboardApi.getStats,
  });

  if (isLoading) {
    return (
      <div className="w-full py-16 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError || !statsData) {
    return (
      <ErrorState
        title="Failed to load dashboard statistics"
        description="We had trouble aggregating leads metrics from the database. Please try reloading."
        onRetry={refetch}
      />
    );
  }

  const stats = statsData.data;
  const { totalLeads, statusBreakdown, sourceBreakdown, recentLeads } = stats;

  // Compute calculated metrics
  const conversionRate = totalLeads > 0 ? ((statusBreakdown.qualified / totalLeads) * 100).toFixed(1) : '0.0';
  const contactedPercent = totalLeads > 0 ? ((statusBreakdown.contacted / totalLeads) * 100).toFixed(1) : '0.0';

  // Detail drawer handlers
  const handleViewLead = (lead: Lead) => {
    setSelectedLead(lead);
    setIsDrawerOpen(true);
  };

  const handleEditLead = async (_lead: Lead) => {
    // Standard edit trigger will navigate or open modals. For recent leads, view details works best
    setIsDrawerOpen(false);
    setSelectedLead(null);
  };

  const handleDeleteLead = async (_lead: Lead) => {
    setIsDrawerOpen(false);
    setSelectedLead(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Upper Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            Welcome back, {currentUser?.name}!
          </h1>
          <p className="text-xs text-stone-400 dark:text-stone-500 font-medium">
            Here is your sales funnel progression overview for today.
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-250 border border-stone-200 dark:border-stone-800 rounded bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-850 active:scale-95 transition-all w-fit"
        >
          <RefreshCw size={12} />
          Sync
        </button>
      </div>

      {/* Grid of 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Leads */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
                Total Leads
              </span>
              <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {totalLeads}
              </span>
            </div>
            <div className="p-2.5 bg-stone-50 dark:bg-stone-950/20 text-stone-550 border border-stone-150 dark:border-stone-850 rounded">
              <Users size={18} />
            </div>
          </CardContent>
        </Card>

        {/* Contacted Leads */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
                Contacted Leads
              </span>
              <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {statusBreakdown.contacted}
              </span>
              <span className="text-[10px] text-stone-400 font-semibold flex items-center gap-1 mt-0.5">
                <TrendingUp size={10} className="text-emerald-500" />
                {contactedPercent}% contacted
              </span>
            </div>
            <div className="p-2.5 bg-amber-50/50 dark:bg-amber-950/10 text-amber-600 border border-amber-100/50 dark:border-amber-900/20 rounded">
              <Target size={18} />
            </div>
          </CardContent>
        </Card>

        {/* Qualified Leads */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
                Qualified Funnel
              </span>
              <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {statusBreakdown.qualified}
              </span>
            </div>
            <div className="p-2.5 bg-emerald-50/50 dark:bg-emerald-950/10 text-emerald-600 border border-emerald-100/50 dark:border-emerald-900/20 rounded">
              <CheckCircle2 size={18} />
            </div>
          </CardContent>
        </Card>

        {/* Conversion Rate */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
                Conversion Ratio
              </span>
              <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {conversionRate}%
              </span>
              <span className="text-[10px] text-stone-400 font-semibold flex items-center gap-1 mt-0.5">
                <Star size={10} className="text-yellow-500 fill-yellow-500" />
                Qualified / Total Leads
              </span>
            </div>
            <div className="p-2.5 bg-stone-50 dark:bg-stone-950/20 text-stone-550 border border-stone-150 dark:border-stone-850 rounded">
              <BarChart3 size={18} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mid Level Content: Funnel Breakdowns & Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Leads by marketing source */}
        <Card className="lg:col-span-2 shadow-premium-sm">
          <CardHeader>
            <CardTitle>Leads by Marketing Source</CardTitle>
            <p className="text-[10px] text-stone-400 dark:text-stone-500 font-semibold uppercase">Channel performance</p>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {Object.entries(sourceBreakdown).map(([source, count]) => {
              const percentage = totalLeads > 0 ? Math.round((count / totalLeads) * 100) : 0;
              return (
                <div key={source} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-stone-700 dark:text-stone-300">{source}</span>
                    <span className="text-stone-500 dark:text-stone-400">
                      {count} leads ({percentage}%)
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full bg-stone-100 dark:bg-stone-850 rounded-full h-2">
                    <div
                      className="bg-stone-800 dark:bg-stone-200 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Funnel distribution panel */}
        <Card className="shadow-premium-sm">
          <CardHeader>
            <CardTitle>Funnel Distribution</CardTitle>
            <p className="text-[10px] text-stone-400 dark:text-stone-500 font-semibold uppercase font-mono">Status volumes</p>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {[
              { label: 'New', count: statusBreakdown.new, colorClass: 'bg-blue-500 dark:bg-blue-400' },
              { label: 'Contacted', count: statusBreakdown.contacted, colorClass: 'bg-amber-500 dark:bg-amber-400' },
              { label: 'Qualified', count: statusBreakdown.qualified, colorClass: 'bg-emerald-500 dark:bg-emerald-400' },
              { label: 'Lost', count: statusBreakdown.lost, colorClass: 'bg-red-500 dark:bg-red-400' },
            ].map((item) => {
              const pct = totalLeads > 0 ? ((item.count / totalLeads) * 100).toFixed(0) : '0';
              return (
                <div key={item.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-semibold">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.colorClass}`} />
                    <span className="text-stone-700 dark:text-stone-350">{item.label}</span>
                  </div>
                  <span className="font-semibold text-stone-800 dark:text-stone-150">
                    {item.count} leads ({pct}%)
                  </span>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Level Content: Recent Leads list */}
      <Card className="shadow-premium-sm">
        <CardHeader>
          <CardTitle>Recently Acquired Leads</CardTitle>
          <span className="text-[10px] text-stone-400 dark:text-stone-500 font-semibold uppercase">Latest entries</span>
        </CardHeader>
        <CardContent className="p-0 overflow-hidden">
          {recentLeads.length === 0 ? (
            <div className="p-8 text-center text-xs text-stone-400">
              No leads currently active. Create some leads inside the Leads directory sheet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50/50 dark:bg-stone-900/50 border-b border-stone-150 dark:border-stone-850 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                    <th className="px-6 py-3">Lead</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Source</th>
                    <th className="px-6 py-3">Created</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-150 dark:divide-stone-850">
                  {recentLeads.map((lead) => (
                    <tr
                      key={lead._id}
                      className="hover:bg-stone-50/50 dark:hover:bg-stone-900/20 text-xs font-semibold transition-colors duration-150"
                    >
                      <td className="px-6 py-3 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="font-semibold text-stone-850 dark:text-stone-100">{lead.name}</span>
                          <span className="text-[10px] text-stone-400 dark:text-stone-500 font-normal">{lead.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        <LeadStatusBadge status={lead.status} />
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap text-stone-600 dark:text-stone-400">
                        {lead.source}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap text-stone-500 dark:text-stone-500">
                        {formatDate(lead.createdAt)}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap text-right">
                        <button
                          onClick={() => handleViewLead(lead)}
                          className="p-1 rounded hover:bg-stone-150 dark:hover:bg-stone-800 text-stone-500 hover:text-stone-850 dark:text-stone-400 dark:hover:text-stone-150 transition-colors"
                        >
                          <ArrowUpRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Details Slide Drawer */}
      <LeadDetailsDrawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedLead(null);
        }}
        lead={selectedLead}
        onEdit={handleEditLead}
        onDelete={handleDeleteLead}
      />
    </div>
  );
};

export default DashboardPage;
