import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users2, Shield, User as UserIcon, Calendar, Mail, RefreshCw } from 'lucide-react';
import { UsersApi } from '../api/users.api';
import { Spinner } from '../components/ui/Spinner';
import { ErrorState } from '../components/ui/ErrorState';
import { Badge } from '../components/ui/Badge';
import { formatDate } from '../utils/formatDate';
import { ROLES } from '../constants/roles';

export const UsersPage: React.FC = () => {
  const { data: usersData, isLoading, isError, refetch } = useQuery({
    queryKey: ['users-directory'],
    queryFn: UsersApi.getUsers,
  });

  if (isLoading) {
    return (
      <div className="w-full py-16 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError || !usersData) {
    return (
      <ErrorState
        title="Failed to load user directory"
        description="A database connection failure occurred while querying registered user accounts. Please retry."
        onRetry={refetch}
      />
    );
  }

  const usersList = usersData.data || [];

  return (
    <div className="flex flex-col gap-5">
      {/* Header Info */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-stone-900 dark:text-stone-100 tracking-tight flex items-center gap-2">
            <Users2 className="text-stone-700 dark:text-stone-200" size={20} />
            Users Directory
          </h1>
          <p className="text-xs text-stone-400 dark:text-stone-500 font-medium">
            System directory displaying all active administrators and sales representatives.
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-250 border border-stone-200 dark:border-stone-880 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-850 active:scale-95 transition-all outline-none"
        >
          <RefreshCw size={12} />
          Sync
        </button>
      </div>

      {/* Directory Grid Table */}
      <div className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-850 rounded shadow-premium-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 dark:bg-stone-900/50 border-b border-stone-150 dark:border-stone-850 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <th className="px-6 py-3.5">User</th>
                <th className="px-6 py-3.5">System Role</th>
                <th className="px-6 py-3.5">Date Registered</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-150 dark:divide-stone-850">
              {usersList.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-stone-50/50 dark:hover:bg-stone-900/20 transition-colors duration-150 text-xs font-semibold"
                >
                  {/* Name Card */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center font-bold text-stone-700 dark:text-stone-250 text-xs shrink-0">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-stone-850 dark:text-stone-100">{user.name}</span>
                        <span className="text-[10px] text-stone-400 dark:text-stone-500 font-medium flex items-center gap-1 mt-0.5">
                          <Mail size={10} className="text-stone-400" />
                          {user.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* System Role Badge */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {user.role === ROLES.ADMIN ? (
                      <Badge variant="danger" className="flex items-center gap-1 w-fit">
                        <Shield size={10} />
                        Administrator
                      </Badge>
                    ) : (
                      <Badge variant="info" className="flex items-center gap-1 w-fit">
                        <UserIcon size={10} />
                        Sales Representative
                      </Badge>
                    )}
                  </td>

                  {/* Registration Date */}
                  <td className="px-6 py-4 whitespace-nowrap text-stone-500 dark:text-stone-550">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Calendar size={12} className="text-stone-400" />
                      {formatDate(user.createdAt, true)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
