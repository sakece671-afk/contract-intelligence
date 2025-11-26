import React from 'react';
import { LucideIcon } from 'lucide-react';
import Card from '../common/Card';
import { cn } from '../../utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: string;
    type: 'increase' | 'decrease';
  };
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'yellow' | 'red';
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  color = 'blue',
  className
}) => {
  const colorClasses = {
    blue: 'bg-primary-100 text-primary-600',
    green: 'bg-success-100 text-success-600',
    yellow: 'bg-warning-100 text-warning-600',
    red: 'bg-danger-100 text-danger-600',
  };

  const changeClasses = {
    increase: 'text-success-600',
    decrease: 'text-danger-600',
  };

  return (
    <Card className={cn('hover:shadow-md transition-shadow duration-200', className)}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <div className="flex items-baseline">
            <p className="text-2xl font-semibold text-gray-900">{value}</p>
            {change && (
              <p className={cn('ml-2 text-sm font-medium', changeClasses[change.type])}>
                {change.value}
              </p>
            )}
          </div>
        </div>

        <div className={cn('p-3 rounded-lg', colorClasses[color])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;