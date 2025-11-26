import React, { useState } from 'react';
import { Plus, FileText, Sparkles } from 'lucide-react';
import GenerationWizard from '../components/solicitation/GenerationWizard';
import TemplateGallery from '../components/solicitation/TemplateGallery';
import Button from '../components/common/Button';
import Card, { CardHeader, CardTitle, CardContent } from '../components/common/Card';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { solicitations, projects } from '../data/mockData';
import { Solicitation } from '../types';

const Solicitations: React.FC = () => {
  const [showWizard, setShowWizard] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');

  const activeSolicitations = solicitations.filter(s => s.status !== 'draft');
  const draftSolicitations = solicitations.filter(s => s.status === 'draft');

  const handleCreateFromTemplate = () => {
    setShowTemplates(true);
  };

  const handleCreateWithWizard = (projectId?: string) => {
    setSelectedProjectId(projectId || '');
    setShowWizard(true);
  };

  const handleWizardComplete = (solicitationData: Partial<Solicitation>) => {
    // Handle saving the generated solicitation
    console.log('Solicitation created:', solicitationData);
    setShowWizard(false);
    setSelectedProjectId('');
  };

  const handleWizardCancel = () => {
    setShowWizard(false);
    setSelectedProjectId('');
  };

  const handleTemplatesClose = () => {
    setShowTemplates(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Solicitations</h1>
          <p className="text-lg text-gray-600 mt-2">
            AI-powered solicitation generation with collaborative editing and approval workflows.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="secondary"
            icon={<FileText className="w-5 h-5" />}
            onClick={handleCreateFromTemplate}
          >
            Browse Templates
          </Button>
          <Button
            variant="primary"
            icon={<Sparkles className="w-5 h-5" />}
            onClick={() => handleCreateWithWizard()}
          >
            Generate with AI
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Solicitations</p>
                <p className="text-2xl font-semibold text-gray-900">{solicitations.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Published</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {solicitations.filter(s => s.status === 'published').length}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Under Review</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {solicitations.filter(s => s.status === 'under-review').length}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <FileText className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Draft</p>
                <p className="text-2xl font-semibold text-gray-900">{draftSolicitations.length}</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <FileText className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project-based Creation */}
      <Card>
        <CardHeader>
          <CardTitle>Generate from Project</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-600 mb-6">
              Jumpstart solicitation creation by selecting an existing project
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                  onClick={() => handleCreateWithWizard(project.id)}
                >
                  <div className="text-center">
                    <h4 className="font-medium text-gray-900 mb-2">{project.name}</h4>
                    <Badge variant="default" className="mb-3">
                      {project.status}
                    </Badge>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                      {project.description}
                    </p>
                    <Button
                      variant="primary"
                      size="sm"
                      icon={<Sparkles className="w-4 h-4" />}
                    >
                      Generate
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Solicitations */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Solicitations</CardTitle>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {activeSolicitations.length > 0 ? (
            <div className="space-y-4">
              {activeSolicitations.slice(0, 5).map((solicitation) => {
                const project = projects.find(p => p.id === solicitation.projectId);
                return (
                  <div
                    key={solicitation.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-1">
                        <h4 className="font-medium text-gray-900 truncate">
                          {solicitation.title}
                        </h4>
                        <Badge variant="default" className="text-xs">
                          {solicitation.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        {project?.name} • Response: {new Date(solicitation.responseDeadline).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {/* Handle view */}}
                      >
                        View
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {/* Handle edit */}}
                      >
                        Edit
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Solicitations Yet</h3>
              <p className="text-gray-600 mb-6">
                Create your first solicitation using our AI-powered generation wizard or browse our template gallery.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <Button
                  variant="secondary"
                  icon={<FileText className="w-5 h-5" />}
                  onClick={handleCreateFromTemplate}
                >
                  Browse Templates
                </Button>
                <Button
                  variant="primary"
                  icon={<Sparkles className="w-5 h-5" />}
                  onClick={() => handleCreateWithWizard()}
                >
                  Generate with AI
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Template Gallery Modal */}
      <Modal
        isOpen={showTemplates}
        onClose={handleTemplatesClose}
        title="Solicitation Templates"
        size="xl"
      >
        <TemplateGallery />
      </Modal>

      {/* Generation Wizard Modal */}
      <Modal
        isOpen={showWizard}
        onClose={handleWizardCancel}
        title="Generate Solicitation"
        size="xl"
        showCloseButton={false}
      >
        <GenerationWizard
          projectId={selectedProjectId}
          onComplete={handleWizardComplete}
          onCancel={handleWizardCancel}
        />
      </Modal>
    </div>
  );
};

export default Solicitations;