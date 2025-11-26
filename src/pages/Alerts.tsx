import React from 'react';
import Card from '../components/common/Card';
import CardContent from '../components/common/Card';

const Alerts: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Alerts</h1>
        <p className="text-lg text-gray-600 mt-2">
          Proactive monitoring for renewals, compliance, milestones, and legislative changes.
        </p>
      </div>

      <Card>
        <CardContent>
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Alert Management</h3>
            <p className="text-gray-500 mb-4">
              Complete alert system functionality will be implemented here including:
            </p>
            <div className="text-left max-w-md mx-auto space-y-2 text-sm text-gray-600">
              <p>• Contract renewal notifications</p>
              <p>• Compliance document expiration alerts</p>
              <p>• Deliverable milestone monitoring</p>
              <p>• Legislative change tracking</p>
              <p>• Priority-based alert management</p>
              <p>• Bulk alert operations</p>
              <p>• Automated alert configuration</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Alerts;