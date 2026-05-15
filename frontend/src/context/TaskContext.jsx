import React, { createContext, useState, useCallback, useEffect } from 'react';
import taskService from '../services/taskService';
import io from 'socket.io-client';

export const TaskContext = createContext();

const SOCKET_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);
  const [socket, setSocket] = useState(null);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 9 });

  // Initialize socket connection
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const newSocket = io(SOCKET_URL, {
        auth: { token },
      });

      newSocket.on('task-update', (data) => {
        setTasks(prev => 
          prev.map(task => task._id === data._id ? data : task)
        );
      });

      newSocket.on('task-created', (data) => {
        setTasks(prev => [data, ...prev]);
      });

      newSocket.on('task-deleted', (data) => {
        setTasks(prev => prev.filter(task => task._id !== data._id));
      });

      setSocket(newSocket);

      return () => {
        newSocket.disconnect();
      };
    }
  }, []);

  const fetchTasks = useCallback(async (filterOptions = {}) => {
    try {
      setLoading(true);
      const response = await taskService.getTasks(filterOptions);
      setTasks(response.tasks);
      setStats(response.stats);
      if (response.pagination) setPagination(response.pagination);
      return response;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    try {
      const response = await taskService.createTask(taskData);
      setTasks(prev => [response.task, ...prev]);
      socket?.emit('task-created', response.task);
      return response;
    } catch (error) {
      throw error;
    }
  }, [socket]);

  const updateTask = useCallback(async (id, taskData) => {
    try {
      const response = await taskService.updateTask(id, taskData);
      setTasks(prev =>
        prev.map(task => (task._id === id ? response.task : task))
      );
      socket?.emit('task-update', response.task);
      return response;
    } catch (error) {
      throw error;
    }
  }, [socket]);

  const deleteTask = useCallback(async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks(prev => prev.filter(task => task._id !== id));
      socket?.emit('task-deleted', { _id: id });
    } catch (error) {
      throw error;
    }
  }, [socket]);

  const fetchStatistics = useCallback(async () => {
    try {
      const response = await taskService.getStatistics();
      setStats(response.stats);
      return response;
    } catch (error) {
      console.error('Error fetching statistics:', error);
      throw error;
    }
  }, []);

  const value = {
    tasks,
    loading,
    stats,
    pagination,
    filters,
    setFilters,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    fetchStatistics,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
