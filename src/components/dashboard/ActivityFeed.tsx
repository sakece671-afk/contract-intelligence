import React from 'react';
import { CheckCircle, FileText, MessageSquare, Activity as ActivityIcon } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../common/Card';
import { getRelativeTime } from '../../utils';
import { Activity, User } from '../../types';

interface ActivityFeedProps {
  activities: Activity[];
  users: User[];
  className?: string;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, users, className }) => {
  const getActivityIcon = (action: string) => {
    switch (action) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'commented':
        return <MessageSquare className="w-4 h-4 text-blue-600" />;
      case 'completed':
        return <FileText className="w-4 h-4 text-purple-600" />;
      default:
        return <ActivityIcon className="w-4 h-4 text-gray-600" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'approved':
        return 'text-green-600';
      case 'commented':
        return 'text-blue-600';
      case 'completed':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  const getUserName = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user?.name || 'System';
  };

  const getActionText = (activity: Activity) => {
    const userName = getUserName(activity.userId);
    const actionText = activity.action.replace('_', ' ');
    const isSystemUser = activity.userId === 'system';

    return (
      <>
        <span className="font-medium text-gray-900">
          {isSystemUser ? 'System' : userName}
        </span>{' '}
        <span className={getActionColor(activity.action)}>
          {actionText}
        </span>{' '}
        <span className="font-medium text-gray-700">{activity.targetName}</span>
      </>
    );
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={activity.id} className="flex items-start space-x-3">
            {/* Activity icon with connection line */}
            <div className="relative">
              <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                {getActivityIcon(activity.action)}
              </div>
              {index < activities.length - 1 && (
                <div className="absolute top-8 left-4 w-px h-6 bg-gray-200" />
              )}
            </div>

            {/* Activity content */}
            <div className="flex-1 min-w-0 pb-4">
              <p className="text-sm text-gray-600">
                {getActionText(activity)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {getRelativeTime(activity.timestamp)}
              </p>
              {activity.details && (
                <p className="text-xs text-gray-400 mt-1">
                  {activity.details}
                </p>
              )}
            </div>
          </div>
        ))}

        {activities.length === 0 && (
          <div className="text-center py-8">
            <ActivityIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No recent activity</p>
            <p className="text-xs text-gray-400 mt-1">Activity will appear here as things happen</p>
          </div>
        )}
      </div>

      {activities.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View all activity
          </button>
        </div>
      )}
    </Card>
  );
};

export default ActivityFeed;