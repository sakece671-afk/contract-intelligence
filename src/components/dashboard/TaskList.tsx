import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  CheckCircle,
  Users,
  Clock
} from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { getPriorityColor, formatDate } from '../../utils';
import { DashboardData } from '../../types';

interface TaskListProps {
  tasks: DashboardData['tasks'];
  className?: string;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, className }) => {
  const navigate = useNavigate();

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'review':
        return <FileText className="w-5 h-5 text-blue-600" />;
      case 'approval':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'evaluation':
        return <Users className="w-5 h-5 text-purple-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTaskAction = (type: string, taskId: number) => {
    switch (type) {
      case 'review':
        return 'Review Now';
      case 'approval':
        return 'Approve/Reject';
      case 'evaluation':
        return 'Evaluate';
      default:
        return 'View Details';
    }
  };

  const handleTaskClick = (task: typeof tasks[0]) => {
    // Navigate to appropriate page based on task type
    switch (task.type) {
      case 'review':
      case 'approval':
        navigate('/solicitations');
        break;
      case 'evaluation':
        navigate('/vendors');
        break;
      default:
        navigate('/projects');
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>My Tasks</CardTitle>
      </CardHeader>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-150"
          >
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              {getTaskIcon(task.type)}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">
                  {task.title}
                </h4>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs text-gray-500">{task.project}</span>
                  {task.comments > 0 && (
                    <span className="text-xs text-gray-500">• {task.comments} comments</span>
                  )}
                  <span className="text-xs text-gray-500">• Due {formatDate(task.dueDate)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Badge variant="default" className={getPriorityColor(task.priority)}>
                {task.priority}
              </Badge>

              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleTaskClick(task)}
                className="text-xs"
              >
                {getTaskAction(task.type, task.id)}
              </Button>
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No tasks requiring your attention</p>
            <p className="text-xs text-gray-400 mt-1">Great job staying on top of things!</p>
          </div>
        )}
      </div>

      {tasks.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/tasks')}
            className="w-full"
          >
            View All Tasks
          </Button>
        </div>
      )}
    </Card>
  );
};

export default TaskList;