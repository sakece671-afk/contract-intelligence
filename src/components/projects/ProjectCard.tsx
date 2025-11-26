import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderOpen,
  FileText,
  Users,
  Calendar,
  MoreVertical,
  Clock,
  CheckCircle
} from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { getStatusColor, formatDate } from '../../utils';
import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, className }) => {
  const navigate = useNavigate();

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'planning':
        return <Clock className="w-5 h-5 text-gray-600" />;
      case 'active':
        return <CheckCircle className="w-5 h-5 text-success-600" />;
      case 'published':
        return <FileText className="w-5 h-5 text-primary-600" />;
      case 'completed':
        return <FolderOpen className="w-5 h-5 text-gray-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const handleProjectClick = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <Card className={className + " hover:shadow-md transition-shadow duration-200 cursor-pointer"}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg truncate">{project.name}</CardTitle>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
              {project.description}
            </p>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            {getStatusIcon(project.status)}
            <Badge variant="default" className={getStatusColor(project.status)}>
              {project.status}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, index) => (
            <Badge key={index} variant="primary" size="sm">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              {project.solicitationsCount} solicitations
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              {project.vendorsCount} vendors
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <FolderOpen className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              {project.documentsCount} documents
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              {formatDate(project.lastUpdated)}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-500">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        {/* Budget and Timeline */}
        <div className="flex items-center justify-between text-sm">
          <div>
            <span className="text-gray-500">Budget: </span>
            <span className="font-medium text-gray-900">{project.budget}</span>
          </div>
          <div>
            <span className="text-gray-500">Timeline: </span>
            <span className="font-medium text-gray-900">{project.timeline}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <Button
            variant="primary"
            size="sm"
            onClick={handleProjectClick}
          >
            View Details
          </Button>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              icon={<FileText className="w-4 h-4" />}
              onClick={() => navigate(`/projects/${project.id}/solicitations`)}
              aria-label="View solicitations"
            />
            <Button
              variant="ghost"
              size="sm"
              icon={<Users className="w-4 h-4" />}
              onClick={() => navigate(`/projects/${project.id}/vendors`)}
              aria-label="View vendors"
            />
            <Button
              variant="ghost"
              size="sm"
              icon={<MoreVertical className="w-4 h-4" />}
              onClick={() => {}}
              aria-label="More options"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;