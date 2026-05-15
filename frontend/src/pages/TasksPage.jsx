import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Filter, Plus, Search } from 'lucide-react';

import { DashboardLayout } from '../components/Layout';
import { EmptyState, TaskCard } from '../components/TaskComponents';
import { Button, Card, Select, Skeleton } from '../components/UI';
import { useTask } from '../hooks/useTask';

const defaultFilters = { search: '', status: '', priority: '', category: '', sortBy: 'newest', page: 1, limit: 9 };

export const TasksPage = () => {
  const navigate = useNavigate();
  const { tasks, loading, fetchTasks, pagination } = useTask();
  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    const timer = setTimeout(() => fetchTasks(filters), 250);
    return () => clearTimeout(timer);
  }, [filters, fetchTasks]);

  const categories = useMemo(() => {
    const values = tasks.map((task) => task.category).filter(Boolean);
    return [...new Set(values)];
  }, [tasks]);

  const updateFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value, page: name === 'page' ? value : 1 }));
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Tasks</h1>
          <p className="mt-2 text-slate-500">Search, filter, prioritize, and update your work.</p>
        </div>
        <Link to="/tasks/create"><Button><Plus size={18} /> New Task</Button></Link>
      </div>

      <Card className="mb-6">
        <div className="grid gap-3 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              className="input-field pl-10"
              placeholder="Search tasks"
              value={filters.search}
              onChange={(event) => updateFilter('search', event.target.value)}
            />
          </label>
          <Select value={filters.status} onChange={(event) => updateFilter('status', event.target.value)} options={[{ value: '', label: 'All statuses' }, { value: 'Pending', label: 'Pending' }, { value: 'In Progress', label: 'In Progress' }, { value: 'Completed', label: 'Completed' }]} />
          <Select value={filters.priority} onChange={(event) => updateFilter('priority', event.target.value)} options={[{ value: '', label: 'All priorities' }, { value: 'Low', label: 'Low' }, { value: 'Medium', label: 'Medium' }, { value: 'High', label: 'High' }]} />
          <Select value={filters.category} onChange={(event) => updateFilter('category', event.target.value)} options={[{ value: '', label: 'All categories' }, ...categories.map((value) => ({ value, label: value }))]} />
          <Select value={filters.sortBy} onChange={(event) => updateFilter('sortBy', event.target.value)} options={[{ value: 'newest', label: 'Newest' }, { value: 'dueDate', label: 'Due date' }, { value: 'priority', label: 'Priority' }]} />
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
          <Filter size={16} /> {pagination.total || 0} matching tasks
        </div>
      </Card>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-52" />)}
        </div>
      ) : tasks.length ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => <TaskCard key={task._id} task={task} onEdit={() => navigate(`/tasks/${task._id}/edit`)} />)}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <Button variant="secondary" disabled={pagination.page <= 1} onClick={() => updateFilter('page', pagination.page - 1)}>Previous</Button>
            <span className="text-sm text-slate-500">Page {pagination.page} of {pagination.pages || 1}</span>
            <Button variant="secondary" disabled={pagination.page >= pagination.pages} onClick={() => updateFilter('page', pagination.page + 1)}>Next</Button>
          </div>
        </>
      ) : (
        <EmptyState title="No tasks match your filters" description="Adjust the filters or create a new task to get started." />
      )}
    </DashboardLayout>
  );
};
