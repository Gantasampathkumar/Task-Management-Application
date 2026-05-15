import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock3, Flame, ListTodo, Plus, TrendingUp } from 'lucide-react';

import { DashboardLayout } from '../components/Layout';
import { Badge, Button, Card, Skeleton } from '../components/UI';
import { useTask } from '../hooks/useTask';
import { formatDate, getPriorityVariant } from '../utils/helpers';

export const DashboardPage = () => {
  const { fetchTasks, fetchStatistics, loading, stats, tasks } = useTask();

  useEffect(() => {
    fetchTasks({ limit: 5, sortBy: 'newest' });
    fetchStatistics();
  }, [fetchTasks, fetchStatistics]);

  const statCards = [
    { label: 'Total tasks', value: stats?.total || 0, icon: ListTodo, color: 'text-teal-600' },
    { label: 'Completed', value: stats?.completed || 0, icon: CheckCircle2, color: 'text-emerald-600' },
    { label: 'In progress', value: stats?.inProgress || 0, icon: TrendingUp, color: 'text-cyan-600' },
    { label: 'Pending', value: stats?.pending || 0, icon: Clock3, color: 'text-amber-600' },
    { label: 'High priority', value: stats?.highPriority || 0, icon: Flame, color: 'text-rose-600' },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">Command center</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">Dashboard</h1>
          <p className="mt-2 text-slate-500">Track progress, spot bottlenecks, and keep the day moving.</p>
        </div>
        <Link to="/tasks/create" className="w-full sm:w-auto">
          <Button className="w-full"><Plus size={18} /> New Task</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">{label}</span>
              <Icon className={color} size={21} />
            </div>
            <p className="mt-4 text-3xl font-black">{value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Overall Progress</h2>
            <span className="text-2xl font-black text-teal-600">{stats?.completionPercentage || 0}%</span>
          </div>
          <div className="mt-5 h-4 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stats?.completionPercentage || 0}%` }}
              transition={{ duration: 0.7 }}
              className="h-full rounded-full bg-gradient-to-r from-teal-600 to-cyan-600"
            />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {['Completed', 'In Progress', 'Pending'].map((status) => {
              const value = status === 'Completed' ? stats?.completed : status === 'In Progress' ? stats?.inProgress : stats?.pending;
              return (
                <div key={status} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="text-sm text-slate-500">{status}</p>
                  <p className="mt-1 text-2xl font-black">{value || 0}</p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Recent Activity</h2>
            <Link className="text-sm font-semibold text-teal-600 hover:text-teal-700" to="/tasks">View all</Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
            </div>
          ) : tasks.length ? (
            <div className="space-y-3">
              {tasks.slice(0, 5).map((task) => (
                <div key={task._id} className="rounded-lg border border-slate-100 p-3 dark:border-slate-800">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold">{task.title}</p>
                    <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">Updated {formatDate(task.updatedAt || task.createdAt)}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-950">No activity yet. Create a task to populate this feed.</p>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};
