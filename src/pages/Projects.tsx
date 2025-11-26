import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Grid, List } from 'lucide-react';
import ProjectCard from '../components/projects/ProjectCard';
import  ProjectFilters from '../components/projects/ProjectFilters';
import Button from '../components/common/Button';
import Card, { CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { projects } from '../data/mockData';
import { Project } from '../types';

interface ProjectFilters {
  query: string;
  status: string[];
  programAreas: string[];
  dateRange: {
    from: string;
    to: string;
  };
  tags: string[];
}

const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<ProjectFilters>({
    query: '',
    status: [],
    programAreas: [],
    dateRange: { from: '', to: '' },
    tags: []
  });

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // Search query
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const matchesSearch =
          project.name.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.tags.some(tag => tag.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }

      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(project.status)) {
        return false;
      }

      // Program area filter (based on tags)
      if (filters.programAreas.length > 0) {
        const hasProgramArea = filters.programAreas.some(area =>
          project.tags.some(tag => tag.toLowerCase().includes(area.toLowerCase()))
        );
        if (!hasProgramArea) return false;
      }

      // Date range filter
      if (filters.dateRange.from || filters.dateRange.to) {
        const projectDate = new Date(project.createdDate);
        const fromDate = filters.dateRange.from ? new Date(filters.dateRange.from) : null;
        const toDate = filters.dateRange.to ? new Date(filters.dateRange.to) : null;

        if (fromDate && projectDate < fromDate) return false;
        if (toDate && projectDate > toDate) return false;
      }

      // Tags filter
      if (filters.tags.length > 0) {
        const hasTags = filters.tags.some(filterTag =>
          project.tags.some(projectTag =>
            projectTag.toLowerCase().includes(filterTag.toLowerCase())
          )
        );
        if (!hasTags) return false;
      }

      return true;
    });
  }, [projects, filters]);

  const handleCreateProject = () => {
    // Navigate to project creation page
    navigate('/projects/create');
  };

  const handleFiltersChange = (newFilters: ProjectFilters) => {
    setFilters(newFilters);
  };

  const sortedProjects = useMemo(() => {
    return [...filteredProjects].sort((a, b) => {
      // Sort by last updated date, most recent first
      return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
    });
  }, [filteredProjects]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <p className="text-lg text-gray-600 mt-2">
            Organize solicitations by project/initiative. Each project contains bills, templates, and generated solicitations.
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-5 h-5" />}
          onClick={handleCreateProject}
        >
          New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <ProjectFilters onFiltersChange={handleFiltersChange} />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* View Controls */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {sortedProjects.length} of {projects.length} projects
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                size="sm"
                icon={<Grid className="w-4 h-4" />}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
              />
              <Button
                variant={viewMode === 'list' ? 'primary' : 'ghost'}
                size="sm"
                icon={<List className="w-4 h-4" />}
                onClick={() => setViewMode('list')}
                aria-label="List view"
              />
            </div>
          </div>

          {/* Projects Grid/List */}
          {sortedProjects.length > 0 ? (
            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                : 'space-y-4'
            }>
              {sortedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  className={viewMode === 'list' ? 'w-full' : ''}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent>
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
                  <p className="text-gray-500 mb-4">
                    {filters.query || filters.status.length > 0 || filters.programAreas.length > 0
                      ? 'Try adjusting your filters or search terms.'
                      : 'No projects have been created yet.'}
                  </p>
                  <Button
                    variant="primary"
                    icon={<Plus className="w-5 h-5" />}
                    onClick={handleCreateProject}
                  >
                    Create Your First Project
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;