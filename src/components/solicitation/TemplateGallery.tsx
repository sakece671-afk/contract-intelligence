import React, { useState } from 'react';
import { Search, Eye, Download, Star, Filter, Grid, List } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  lastUpdated: string;
  usage: number;
  rating: number;
  previewAvailable: boolean;
  features: string[];
}

const TemplateGallery: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const templates: Template[] = [
    {
      id: 'professional-services-v2',
      name: 'Professional Services v2.0',
      description: 'Comprehensive template for professional services with standard evaluation criteria, deliverables, and compliance requirements.',
      category: 'Professional Services',
      lastUpdated: '2025-10-15',
      usage: 156,
      rating: 4.8,
      previewAvailable: true,
      features: ['Standard evaluation criteria', 'Compliance clauses', 'Payment terms', 'Deliverables schedule']
    },
    {
      id: 'it-services-v1',
      name: 'IT Services v1.0',
      description: 'Specialized template for IT infrastructure, software development, and technology services with security requirements.',
      category: 'IT Services',
      lastUpdated: '2025-09-20',
      usage: 89,
      rating: 4.6,
      previewAvailable: true,
      features: ['Security requirements', 'Technical specifications', 'Service level agreements', 'Testing procedures']
    },
    {
      id: 'construction-v1',
      name: 'Construction Services v1.0',
      description: 'Template for construction projects, facilities management, and infrastructure development with safety requirements.',
      category: 'Construction',
      lastUpdated: '2025-08-10',
      usage: 67,
      rating: 4.7,
      previewAvailable: true,
      features: ['Safety requirements', 'Project timeline', 'Quality standards', 'Change order process']
    },
    {
      id: 'healthcare-v1',
      name: 'Healthcare Services v1.0',
      description: 'Specialized template for healthcare and medical services with HIPAA compliance and patient safety requirements.',
      category: 'Healthcare',
      lastUpdated: '2025-11-01',
      usage: 234,
      rating: 4.9,
      previewAvailable: true,
      features: ['HIPAA compliance', 'Patient safety', 'Medical records', 'Facility requirements']
    },
    {
      id: 'consulting-v1',
      name: 'Consulting Services v1.0',
      description: 'Template for consulting and advisory services with project phases, deliverables, and intellectual property terms.',
      category: 'Professional Services',
      lastUpdated: '2025-07-15',
      usage: 45,
      rating: 4.5,
      previewAvailable: false,
      features: ['Project phases', 'Deliverables', 'IP terms', 'Confidentiality']
    },
    {
      id: 'maintenance-v1',
      name: 'Maintenance Services v1.0',
      description: 'Template for maintenance and support services including response times, performance metrics, and preventive maintenance.',
      category: 'Maintenance',
      lastUpdated: '2025-06-22',
      usage: 112,
      rating: 4.4,
      previewAvailable: true,
      features: ['Response times', 'Performance metrics', 'Preventive maintenance', 'Escalation procedures']
    }
  ];

  const categories = ['all', 'Professional Services', 'IT Services', 'Construction', 'Healthcare', 'Maintenance'];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = !searchQuery ||
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.features.some(feature => feature.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Solicitation Templates</h1>
        <p className="text-lg text-gray-600 mt-2">
          Choose from our library of proven solicitation templates designed for government procurement requirements.
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                icon={<Filter className="w-4 h-4" />}
                onClick={() => setShowFilters(!showFilters)}
              >
                {selectedCategory === 'all' ? 'All Categories' : selectedCategory}
              </Button>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-gray-200 rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  icon={<Grid className="w-4 h-4" />}
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none border-r border-gray-200"
                />
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  icon={<List className="w-4 h-4" />}
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                />
              </div>
            </div>
          </div>

          {/* Category Dropdown */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowFilters(false);
                    }}
                  >
                    {category === 'all' ? 'All Categories' : category}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredTemplates.length} of {templates.length} templates
      </div>

      {/* Templates Grid/List */}
      <div className={
        viewMode === 'grid'
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
          : 'space-y-4'
      }>
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{template.name}</h3>
                  <div className="flex items-center space-x-2">
                    <Badge variant="default" size="sm">{template.category}</Badge>
                    {template.previewAvailable && (
                      <Badge variant="success" size="sm">Preview Available</Badge>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    {renderStars(template.rating)}
                    <span className="text-sm text-gray-500">({template.rating})</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{template.usage} uses</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-4 line-clamp-3">{template.description}</p>

              {/* Features */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Key Features:</h4>
                <div className="space-y-1">
                  {template.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-success-500 rounded-full" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                  {template.features.length > 3 && (
                    <span className="text-sm text-gray-500">+{template.features.length - 3} more</span>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  Updated {template.lastUpdated}
                </div>
                <div className="flex items-center space-x-2">
                  {template.previewAvailable && (
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Eye className="w-4 h-4" />}
                      onClick={() => {/* Handle preview */}}
                    >
                      Preview
                    </Button>
                  )}
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<Download className="w-4 h-4" />}
                    onClick={() => {/* Handle download */}}
                  >
                    Use Template
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredTemplates.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search terms or category filter to find what you're looking for.
            </p>
            <Button
              variant="ghost"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TemplateGallery;