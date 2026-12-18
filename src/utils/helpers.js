export function getStatusBadgeClass(status) {
  switch (status) {
    case 'Completed':
      return 'badge badge-completed';
    case 'In Progress':
      return 'badge badge-progress';
    default:
      return 'badge badge-todo';
  }
}

export function getPriorityBadgeClass(priority) {
  switch (priority) {
    case 'High':
      return 'badge badge-high';
    case 'Medium':
      return 'badge badge-medium';
    default:
      return 'badge badge-low';
  }
}

export const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};
