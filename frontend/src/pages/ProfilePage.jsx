import { Mail, Shield, User } from 'lucide-react';

import { DashboardLayout } from '../components/Layout';
import { Card } from '../components/UI';
import { useAuth } from '../hooks/useAuth';
import { getInitials } from '../utils/helpers';

export const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-black tracking-tight">Profile</h1>
      <Card className="mt-6 max-w-2xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="grid h-20 w-20 place-items-center rounded-lg bg-teal-600 text-2xl font-black text-white">{getInitials(user?.name || 'User')}</div>
          <div>
            <h2 className="text-2xl font-black">{user?.name}</h2>
            <p className="text-slate-500">{user?.email}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-3">
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-950"><User size={18} /> {user?.name}</div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-950"><Mail size={18} /> {user?.email}</div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 capitalize dark:bg-slate-950"><Shield size={18} /> {user?.role || 'user'}</div>
        </div>
      </Card>
    </DashboardLayout>
  );
};
