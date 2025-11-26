import React from 'react';
import {
  FolderOpen,
  CheckCircle,
  Calendar,
  Users,
  TrendingUp
} from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import TaskList from '../components/dashboard/TaskList';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import { dashboardData, users, activities } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getStatIcon = (index: number) => {
    const icons = [FolderOpen, CheckCircle, Calendar, Users];
    return icons[index];
  };

  const getStatColor = (index: number) => {
    const colors = ['blue', 'green', 'yellow', 'blue'];
    return colors[index] as 'blue' | 'green' | 'yellow' | 'red';
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-100 rounded-lg p-6 border border-primary-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {getGreeting()}, {user?.name || 'User'}!
            </h1>
            <p className="text-lg text-gray-600 mt-2">
              Here's what's happening with your contracts and projects today.
            </p>
          </div>
          <div className="hidden md:block">
            <TrendingUp className="w-12 h-12 text-primary-600 opacity-50" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(dashboardData.stats).map(([key, value], index) => (
          <StatsCard
            key={key}
            title={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            value={value}
            icon={getStatIcon(index)}
            color={getStatColor(index)}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tasks Section */}
        <div className="lg:col-span-2">
          <TaskList tasks={dashboardData.tasks} />
        </div>

        {/* Activity Feed */}
        <div className="lg:col-span-1">
          <ActivityFeed activities={activities} users={users} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 bg-primary-50 hover:bg-primary-100 rounded-lg text-center transition-colors duration-150">
            <FolderOpen className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-primary-900">New Project</span>
          </button>
          <button className="p-4 bg-success-50 hover:bg-success-100 rounded-lg text-center transition-colors duration-150">
            <CheckCircle className="w-8 h-8 text-success-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-success-900">Generate Solicitation</span>
          </button>
          <button className="p-4 bg-warning-50 hover:bg-warning-100 rounded-lg text-center transition-colors duration-150">
            <Users className="w-8 h-8 text-warning-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-warning-900">Add Vendor</span>
          </button>
          <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-center transition-colors duration-150">
            <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-blue-900">Schedule Review</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;