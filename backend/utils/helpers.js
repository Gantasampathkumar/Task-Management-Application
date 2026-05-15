// Utility functions for the backend

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case "High":
      return "#ef4444";
    case "Medium":
      return "#f97316";
    case "Low":
      return "#22c55e";
    default:
      return "#6b7280";
  }
};

export const getStatusColor = (status) => {
  switch (status) {
    case "Completed":
      return "#10b981";
    case "In Progress":
      return "#3b82f6";
    case "Pending":
      return "#ef4444";
    default:
      return "#6b7280";
  }
};

export const calculateTaskProgress = (tasks) => {
  if (tasks.length === 0) return 0;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  return Math.round((completedTasks / tasks.length) * 100);
};
