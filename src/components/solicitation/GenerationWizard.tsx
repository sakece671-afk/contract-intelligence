import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, FileText, Settings, Send } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { projects, solicitations } from '../../data/mockData';
import { Project, Solicitation } from '../../types';

interface GenerationWizardProps {
  projectId?: string;
  onComplete: (solicitation: Partial<Solicitation>) => void;
  onCancel: () => void;
}

const GenerationWizard: React.FC<GenerationWizardProps> = ({ projectId, onComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [solicitationData, setSolicitationData] = useState<Partial<Solicitation>>({
    projectId: projectId || '',
    title: '',
    template: '',
    responseDeadline: '',
    evaluationCriteria: [
      { name: 'Technical Approach', weight: 40 },
      { name: 'Cost', weight: 30 },
      { name: 'Past Performance', weight: 20 },
      { name: 'Staffing Qualifications', weight: 10 }
    ],
    sections: []
  });

  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  const project = projects.find(p => p.id === projectId);

  const steps = [
    { id: 1, title: 'Select Template', description: 'Choose a solicitation template to start with' },
    { id: 2, title: 'Configure Details', description: 'Set response deadline and evaluation criteria' },
    { id: 3, title: 'Generate & Review', description: 'AI generates solicitation content for your review' }
  ];

  const templates = [
    {
      id: 'professional-services-v2',
      name: 'Professional Services v2.0',
      description: 'Standard professional services template with evaluation criteria',
      lastUpdated: '2025-10-15',
      usage: 45
    },
    {
      id: 'it-services-v1',
      name: 'IT Services v1.0',
      description: 'Specialized template for IT infrastructure and services',
      lastUpdated: '2025-09-20',
      usage: 23
    },
    {
      id: 'construction-v1',
      name: 'Construction Services v1.0',
      description: 'Template for construction and facilities projects',
      lastUpdated: '2025-08-10',
      usage: 18
    },
    {
      id: 'healthcare-v1',
      name: 'Healthcare Services v1.0',
      description: 'Specialized for healthcare and medical services',
      lastUpdated: '2025-11-01',
      usage: 67
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setSolicitationData(prev => ({ ...prev, template: templateId }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    // Simulate AI generation with progress updates
    const progressSteps = [
      { progress: 20, message: 'Analyzing project requirements...' },
      { progress: 40, message: 'Processing related legislation and templates...' },
      { progress: 60, message: 'Generating solicitation sections...' },
      { progress: 80, message: 'Creating evaluation criteria...' },
      { progress: 100, message: 'Finalizing solicitation content...' }
    ];

    for (const step of progressSteps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setGenerationProgress(step.progress);
    }

    // Mock generated sections
    const generatedSections = [
      {
        id: 'sec-001',
        title: 'Background & Purpose',
        content: `The Texas Health and Human Services Commission seeks qualified vendors to provide comprehensive ${project?.name || 'services'} as mandated by the relevant legislation. This solicitation encompasses service delivery requirements, performance standards, and compliance obligations across all operational areas.`,
        aiGenerated: true,
        sources: ['Legislative Requirements', 'Policy Documentation']
      },
      {
        id: 'sec-002',
        title: 'Scope of Work',
        content: 'The vendor shall provide comprehensive services including: 1) Service delivery according to specified standards; 2) Regular reporting and quality assurance; 3) Compliance with all applicable regulations; 4) Staffing with appropriate qualifications and experience; 5) Emergency response and continuity planning.',
        aiGenerated: true,
        sources: ['Technical Requirements', 'Service Standards']
      },
      {
        id: 'sec-003',
        title: 'Evaluation Criteria',
        content: 'Technical Approach (40%): Methodology, service delivery model, and innovation. Cost (30%): Total cost of ownership and value proposition. Past Performance (20%): Relevant experience and client references. Staffing Qualifications (10%): Professional credentials and experience levels.',
        aiGenerated: true,
        sources: ['Standard Evaluation Guidelines']
      }
    ];

    setSolicitationData(prev => ({
      ...prev,
      sections: generatedSections,
      title: `${project?.name || 'Services'} - Solicitation ${new Date().getFullYear()}`,
      number: `RFP-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`
    }));

    setIsGenerating(false);
  };

  const handleComplete = () => {
    onComplete(solicitationData);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Choose a Template</h3>
            <p className="text-gray-600">
              Select a solicitation template that best fits your project type. Templates provide standard structure and evaluation criteria that you can customize.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => handleTemplateSelect(template.id)}
                  className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                    selectedTemplate === template.id
                      ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{template.name}</h4>
                      <p className="text-sm text-gray-500 mt-1">Last updated {template.lastUpdated}</p>
                    </div>
                    <Badge variant="primary" className="text-xs">
                      {template.usage} uses
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Configure Solicitation Details</h3>
            <p className="text-gray-600">
              Customize the solicitation settings for your specific project requirements.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Solicitation Title
                </label>
                <input
                  type="text"
                  value={solicitationData.title}
                  onChange={(e) => setSolicitationData(prev => ({ ...prev, title: e.target.value }))}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Enter solicitation title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Response Deadline
                </label>
                <input
                  type="date"
                  value={solicitationData.responseDeadline}
                  onChange={(e) => setSolicitationData(prev => ({ ...prev, responseDeadline: e.target.value }))}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Evaluation Criteria Weights
                </label>
                <div className="space-y-3">
                  {solicitationData.evaluationCriteria?.map((criteria, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">{criteria.name}</label>
                        <span className="text-xs text-gray-500">Weight determines scoring importance</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={criteria.weight}
                          onChange={(e) => {
                            const newCriteria = [...(solicitationData.evaluationCriteria || [])];
                            newCriteria[index] = { ...criteria, weight: parseInt(e.target.value) };
                            setSolicitationData(prev => ({ ...prev, evaluationCriteria: newCriteria }));
                          }}
                          className="w-24"
                        />
                        <span className="text-sm font-medium text-gray-900 w-12 text-right">{criteria.weight}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Total weight: {solicitationData.evaluationCriteria?.reduce((sum, c) => sum + c.weight, 0)}% (should equal 100%)
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            {!isGenerating ? (
              <>
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-primary-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Generate</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Our AI will analyze your project requirements and generate a comprehensive solicitation based on the selected template and configuration.
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">What will be generated:</h4>
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li>• Background and purpose section with legislative context</li>
                    <li>• Detailed scope of work with specific deliverables</li>
                    <li>• Technical requirements and compliance standards</li>
                    <li>• Evaluation criteria with weighting methodology</li>
                    <li>• Contract terms and conditions template</li>
                    <li>• Required deliverables and reporting requirements</li>
                  </ul>
                </div>
              </>
            ) : (
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className={`w-8 h-8 text-primary-600 ${generationProgress > 0 && generationProgress < 100 ? 'animate-pulse' : ''}`} />
                  </div>
                  <div className="mt-4">
                    <div className="text-sm font-medium text-gray-900 mb-2">Generating Solicitation</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${generationProgress}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      {generationProgress === 20 && 'Analyzing project requirements...'}
                      {generationProgress === 40 && 'Processing related legislation...'}
                      {generationProgress === 60 && 'Generating solicitation sections...'}
                      {generationProgress === 80 && 'Creating evaluation criteria...'}
                      {generationProgress === 100 && 'Finalizing content...'}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {solicitationData.sections && solicitationData.sections.length > 0 && (
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Generated Sections Preview</h4>
                {solicitationData.sections.map((section) => (
                  <Card key={section.id} className="border border-gray-200">
                    <CardContent className="p-4">
                      <h5 className="font-medium text-gray-900 mb-2">{section.title}</h5>
                      <p className="text-sm text-gray-600 line-clamp-3">{section.content}</p>
                      {section.aiGenerated && (
                        <div className="flex items-center space-x-2 mt-2">
                          <Sparkles className="w-4 h-4 text-primary-600" />
                          <span className="text-xs text-primary-700">AI Generated</span>
                          {section.sources && (
                            <span className="text-xs text-gray-500">• Sources: {section.sources.join(', ')}</span>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep > step.id
                    ? 'bg-success-100 border-success-500 text-success-600'
                    : currentStep === step.id
                    ? 'bg-primary-100 border-primary-500 text-primary-600'
                    : 'bg-gray-100 border-gray-300 text-gray-500'
                }`}
              >
                {currentStep > step.id ? '✓' : step.id}
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-success-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 text-center">
          <h3 className="text-lg font-semibold text-gray-900">
            {steps[currentStep - 1]?.title}
          </h3>
          <p className="text-sm text-gray-600">
            {steps[currentStep - 1]?.description}
          </p>
        </div>
      </div>

      {/* Step Content */}
      <Card>
        <CardContent className="p-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <Button
          variant="ghost"
          onClick={onCancel}
          disabled={isGenerating}
        >
          Cancel
        </Button>

        <div className="flex items-center space-x-3">
          {currentStep > 1 && (
            <Button
              variant="secondary"
              onClick={handlePrevious}
              disabled={isGenerating}
              icon={<ChevronLeft className="w-4 h-4" />}
            >
              Previous
            </Button>
          )}

          {currentStep === 1 ? (
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={!selectedTemplate}
              icon={<ChevronRight className="w-4 h-4" />}
            >
              Next
            </Button>
          ) : currentStep === 2 ? (
            <Button
              variant="primary"
              onClick={handleNext}
              icon={<ChevronRight className="w-4 h-4" />}
            >
              Next
            </Button>
          ) : currentStep === 3 && !isGenerating && !solicitationData.sections ? (
            <Button
              variant="primary"
              onClick={handleGenerate}
              icon={<Sparkles className="w-4 h-4" />}
            >
              Generate Solicitation
            </Button>
          ) : currentStep === 3 && solicitationData.sections && solicitationData.sections.length > 0 ? (
            <Button
              variant="primary"
              onClick={handleComplete}
              icon={<Send className="w-4 h-4" />}
            >
              Complete & Save
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default GenerationWizard;