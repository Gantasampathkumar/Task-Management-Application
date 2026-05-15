import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, CheckCircle2, ClipboardList, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

import { useTask } from '../hooks/useTask';
import { formatDate, getPriorityVariant, getStatusVariant, isOverdue, toDateInputValue } from '../utils/helpers';
import { Badge, Button, ConfirmModal, Input, Select, Textarea } from './UI';

export const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, updateTask } = useTask();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const overdue = isOverdue(task.dueDate, task.status);

  const handleDelete = async () => {
    setBusy(true);
    try {
      await deleteTask(task._id);
      toast.success('Task deleted');
      setConfirmOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete task');
    } finally {
      setBusy(false);
    }
  };

  const cycleStatus = async () => {
    const nextStatus = task.status === 'Pending' ? 'In Progress' : task.status === 'In Progress' ? 'Completed' : 'Pending';
    try {
      await updateTask(task._id, { status: nextStatus });
      toast.success('Status updated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update status');
    }
  };

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="break-words text-base font-bold text-slate-950 dark:text-white">{task.title}</h3>
          {task.description && <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{task.description}</p>}
        </div>
        <div className="flex shrink-0 gap-1">
          <Button variant="ghost" size="icon" onClick={() => onEdit(task)} aria-label="Edit task"><Pencil size={17} /></Button>
          <Button variant="ghost" size="icon" className="text-rose-600" onClick={() => setConfirmOpen(true)} aria-label="Delete task"><Trash2 size={17} /></Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
        <button onClick={cycleStatus} aria-label="Change task status">
          <Badge variant={getStatusVariant(task.status)}>{task.status}</Badge>
        </button>
        {task.category && <Badge variant="primary">{task.category}</Badge>}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-sm text-slate-500">
        <span className={`flex items-center gap-2 ${overdue ? 'font-semibold text-rose-600' : ''}`}>
          <Calendar size={16} /> {task.dueDate ? formatDate(task.dueDate) : 'No due date'}
        </span>
        {task.status === 'Completed' && <CheckCircle2 size={18} className="text-emerald-600" />}
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        loading={busy}
        title="Delete Task"
        message={`Delete "${task.title}"? This action cannot be undone.`}
      />
    </article>
  );
};

export const TaskForm = ({ task, onSubmit, onCancel, loading = false }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
      priority: task?.priority || 'Medium',
      status: task?.status || 'Pending',
      dueDate: toDateInputValue(task?.dueDate),
      category: task?.category || 'General',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input label="Task title" placeholder="Prepare sprint review" error={errors.title?.message} {...register('title', { required: 'Title is required', minLength: { value: 3, message: 'Title must be at least 3 characters' } })} />
      <Textarea label="Description" placeholder="Add notes, acceptance criteria, or links" {...register('description')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Priority" options={['Low', 'Medium', 'High'].map((value) => ({ value, label: value }))} {...register('priority')} />
        <Select label="Status" options={['Pending', 'In Progress', 'Completed'].map((value) => ({ value, label: value }))} {...register('status')} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Due date" type="date" {...register('dueDate')} />
        <Input label="Category" placeholder="Work, Personal, Product" {...register('category')} />
      </div>
      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={loading}>{task ? 'Update Task' : 'Create Task'}</Button>
      </div>
    </form>
  );
};

export const EmptyState = ({ title = 'No tasks yet', description = 'Create your first task to start tracking progress.' }) => (
  <div className="grid place-items-center rounded-lg border border-dashed border-slate-300 bg-white py-14 text-center dark:border-slate-700 dark:bg-slate-900">
    <div className="grid h-14 w-14 place-items-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-200">
      <ClipboardList size={28} />
    </div>
    <h3 className="mt-4 text-lg font-bold">{title}</h3>
    <p className="mt-1 max-w-md px-4 text-sm text-slate-500">{description}</p>
  </div>
);
