import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { DashboardLayout } from '../components/Layout';
import { TaskForm } from '../components/TaskComponents';
import { Card, Spinner } from '../components/UI';
import { useTask } from '../hooks/useTask';
import taskService from '../services/taskService';

export const TaskEditorPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const { createTask, updateTask } = useTask();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditing) return;
    setLoading(true);
    taskService.getTask(id)
      .then((response) => setTask(response.task))
      .catch((error) => {
        toast.error(error.response?.data?.message || 'Task not found');
        navigate('/tasks');
      })
      .finally(() => setLoading(false));
  }, [id, isEditing, navigate]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    const payload = { ...data, dueDate: data.dueDate || null, category: data.category || 'General' };
    try {
      if (isEditing) {
        await updateTask(id, payload);
        toast.success('Task updated');
      } else {
        await createTask(payload);
        toast.success('Task created');
      }
      navigate('/tasks');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not save task');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-black tracking-tight">{isEditing ? 'Edit Task' : 'Create Task'}</h1>
        <p className="mt-2 text-slate-500">{isEditing ? 'Update the task details and status.' : 'Add a task with priority, status, and due date.'}</p>
      </div>
      <Card className="max-w-3xl">
        {loading ? (
          <div className="grid h-64 place-items-center"><Spinner size="lg" /></div>
        ) : (
          <TaskForm task={task} onSubmit={handleSubmit} onCancel={() => navigate('/tasks')} loading={submitting} />
        )}
      </Card>
    </DashboardLayout>
  );
};
