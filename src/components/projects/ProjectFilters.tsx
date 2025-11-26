import React, { useState } from 'react';
import {
  Search,
  Filter,
  Calendar,
  Tag,
  X,
  ChevronDown
} from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

interface ProjectFiltersProps {
  onFiltersChange: (filters: ProjectFilters) => void;
  className?: string;
}

export interface ProjectFilters {
  query: string;
  status: string[];
  programAreas: string[];
  dateRange: {
    from: string;
    to: string;
  };
  tags: string[];
}

const ProjectFilters: React.FC<ProjectFiltersProps> = ({ onFiltersChange, className }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<ProjectFilters>({
    query: '',
    status: [],
    programAreas: [],
    dateRange: { from: '', to: '' },
    tags: []
  });

  const statusOptions = ['planning', 'active', 'published', 'completed'];
  const programAreaOptions = [
    'Behavioral Health',
    'IT Services',
    'Healthcare',
    'Administrative Services',
    'Infrastructure'
  ];

  const handleFilterChange = (key: keyof ProjectFilters, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleStatusToggle = (status: string) => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter(s => s !== status)
      : [...filters.status, status];
    handleFilterChange('status', newStatus);
  };

  const handleProgramAreaToggle = (programArea: string) => {
    const newProgramAreas = filters.programAreas.includes(programArea)
      ? filters.programAreas.filter(p => p !== programArea)
      : [...filters.programAreas, programArea];
    handleFilterChange('programAreas', newProgramAreas);
  };

  const handleTagAdd = (tag: string) => {
    if (tag && !filters.tags.includes(tag)) {
      handleFilterChange('tags', [...filters.tags, tag]);
    }
  };

  const handleTagRemove = (tag: string) => {
    handleFilterChange('tags', filters.tags.filter(t => t !== tag));
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      query: '',
      status: [],
      programAreas: [],
      dateRange: { from: '', to: '' },
      tags: []
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const activeFiltersCount = (
    filters.query ? 1 : 0 +
    filters.status.length +
    filters.programAreas.length +
    (filters.dateRange.from || filters.dateRange.to ? 1 : 0) +
    filters.tags.length
  );

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Filter Projects</CardTitle>
          <div className="flex items-center space-x-2">
            {activeFiltersCount > 0 && (
              <Badge variant="warning" className="text-xs">
                {activeFiltersCount} active
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              icon={<X className="w-4 h-4" />}
              onClick={clearAllFilters}
              disabled={activeFiltersCount === 0}
              aria-label="Clear all filters"
            />
            <Button
              variant="ghost"
              size="sm"
              icon={<Filter className={`w-4 h-4 ${isExpanded ? 'rotate-180' : ''} transition-transform duration-200`} />}
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label="Toggle filters"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={filters.query}
            onChange={(e) => handleFilterChange('query', e.target.value)}
            placeholder="Search projects..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>

        {/* Expanded Filters */}
        {isExpanded && (
          <div className="space-y-4 pt-4 border-t border-gray-200">
            {/* Status Filters */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Status</h4>
              <div className="flex flex-wrap gap-2">
                {statusOptions.map((status) => (
                  <Button
                    key={status}
                    variant={filters.status.includes(status) ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => handleStatusToggle(status)}
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>

            {/* Program Area Filters */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Program Area</h4>
              <div className="flex flex-wrap gap-2">
                {programAreaOptions.map((programArea) => (
                  <Button
                    key={programArea}
                    variant={filters.programAreas.includes(programArea) ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => handleProgramAreaToggle(programArea)}
                  >
                    {programArea}
                  </Button>
                ))}
              </div>
            </div>

            {/* Date Range */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                Date Range
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={filters.dateRange.from}
                  onChange={(e) => handleFilterChange('dateRange', { ...filters.dateRange, from: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="From date"
                />
                <input
                  type="date"
                  value={filters.dateRange.to}
                  onChange={(e) => handleFilterChange('dateRange', { ...filters.dateRange, to: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="To date"
                />
              </div>
            </div>
          </div>
        )}

        {/* Active Tags */}
        {filters.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {filters.tags.map((tag) => (
              <Badge key={tag} variant="primary" className="flex items-center space-x-1">
                <span>{tag}</span>
                <button
                  onClick={() => handleTagRemove(tag)}
                  className="ml-1 text-primary-700 hover:text-primary-900"
                  aria-label={`Remove ${tag} tag`}
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectFilters;