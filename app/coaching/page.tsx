'use client';

import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import { useState } from 'react';

interface CoachingPlan {
  id: string;
  agentName: string;
  agentEmail: string;
  createdDate: string;
  status: 'active' | 'completed' | 'on-hold';
  priority: 'high' | 'medium' | 'low';
  focusAreas: string[];
  progress: number;
  interactions: number;
  assignedTo: string;
}

interface FocusArea {
  area: string;
  count: number;
  trend: 'improving' | 'stable' | 'declining';
}

export default function CoachingPage() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedPlan, setSelectedPlan] = useState<CoachingPlan | null>(null);

  const coachingPlans: CoachingPlan[] = [
    {
      id: 'CP-001',
      agentName: 'Mike Chen',
      agentEmail: 'mike.chen@company.com',
      createdDate: '2025-10-25',
      status: 'active',
      priority: 'high',
      focusAreas: ['Empathy & Active Listening', 'Problem Resolution'],
      progress: 35,
      interactions: 47,
      assignedTo: 'Manager: Lisa Wong',
    },
    {
      id: 'CP-002',
      agentName: 'Tom Anderson',
      agentEmail: 'tom.anderson@company.com',
      createdDate: '2025-10-22',
      status: 'active',
      priority: 'medium',
      focusAreas: ['Clear Communication', 'Documentation'],
      progress: 65,
      interactions: 89,
      assignedTo: 'Manager: Lisa Wong',
    },
    {
      id: 'CP-003',
      agentName: 'Emily Rodriguez',
      agentEmail: 'emily.rodriguez@company.com',
      createdDate: '2025-10-18',
      status: 'active',
      priority: 'low',
      focusAreas: ['Proper Closing'],
      progress: 80,
      interactions: 124,
      assignedTo: 'Manager: James Park',
    },
    {
      id: 'CP-004',
      agentName: 'David Kim',
      agentEmail: 'david.kim@company.com',
      createdDate: '2025-10-15',
      status: 'completed',
      priority: 'medium',
      focusAreas: ['Professional Greeting', 'Clear Communication'],
      progress: 100,
      interactions: 156,
      assignedTo: 'Manager: Lisa Wong',
    },
    {
      id: 'CP-005',
      agentName: 'Anna Martinez',
      agentEmail: 'anna.martinez@company.com',
      createdDate: '2025-10-10',
      status: 'on-hold',
      priority: 'low',
      focusAreas: ['Product Knowledge'],
      progress: 45,
      interactions: 67,
      assignedTo: 'Manager: James Park',
    },
  ];

  const topFocusAreas: FocusArea[] = [
    { area: 'Empathy & Active Listening', count: 12, trend: 'improving' },
    { area: 'Problem Resolution', count: 8, trend: 'stable' },
    { area: 'Clear Communication', count: 7, trend: 'improving' },
    { area: 'Documentation', count: 5, trend: 'declining' },
    { area: 'Product Knowledge', count: 4, trend: 'stable' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'on-hold':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return '📈';
      case 'declining':
        return '📉';
      case 'stable':
        return '➡️';
      default:
        return '➖';
    }
  };

  const filteredPlans = coachingPlans.filter((plan) => {
    if (filterStatus === 'all') return true;
    return plan.status === filterStatus;
  });

  return (
    <AppLayout>
      <Header
        title="Coaching Plans"
        subtitle="Track and manage agent development plans"
        action={
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            + Create Coaching Plan
          </button>
        }
      />

      <div className="p-8 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-600">Active Plans</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {coachingPlans.filter((p) => p.status === 'active').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-600">Completed Plans</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {coachingPlans.filter((p) => p.status === 'completed').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-600">On Hold</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {coachingPlans.filter((p) => p.status === 'on-hold').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-600">Avg Progress</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {Math.round(
                coachingPlans.reduce((sum, p) => sum + p.progress, 0) / coachingPlans.length
              )}
              %
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coaching Plans List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Coaching Plans</h2>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="on-hold">On Hold</option>
                </select>
              </div>

              <div className="space-y-3">
                {filteredPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors cursor-pointer"
                    onClick={() => setSelectedPlan(plan)}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{plan.agentName}</h3>
                        <p className="text-sm text-gray-500">{plan.agentEmail}</p>
                      </div>
                      <div className="flex gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            plan.status
                          )}`}
                        >
                          {plan.status}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(
                            plan.priority
                          )}`}
                        >
                          {plan.priority}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-600">Progress</span>
                        <span className="text-xs font-bold text-gray-900">{plan.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${plan.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Focus Areas */}
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-600 mb-1">Focus Areas:</p>
                      <div className="flex flex-wrap gap-1">
                        {plan.focusAreas.map((area, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded border border-purple-200"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                      <span>{plan.interactions} interactions reviewed</span>
                      <span>Created: {plan.createdDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Top Focus Areas */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Focus Areas</h2>
              <div className="space-y-3">
                {topFocusAreas.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.area}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.count} active plan{item.count !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <span className="ml-3 text-xl">{getTrendIcon(item.trend)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Plan Detail */}
            {selectedPlan && (
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow-sm border border-blue-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Plan Details</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-gray-600">Agent</p>
                    <p className="text-sm font-bold text-gray-900 mt-0.5">
                      {selectedPlan.agentName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-600">Plan ID</p>
                    <p className="text-sm text-gray-900 mt-0.5">{selectedPlan.id}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-600">Assigned To</p>
                    <p className="text-sm text-gray-900 mt-0.5">{selectedPlan.assignedTo}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-600">Interactions Reviewed</p>
                    <p className="text-sm text-gray-900 mt-0.5">{selectedPlan.interactions}</p>
                  </div>
                  <div className="pt-3 border-t border-blue-200">
                    <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      View Full Details
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 text-sm font-medium text-left text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
                  📊 Generate Coaching Report
                </button>
                <button className="w-full px-4 py-2 text-sm font-medium text-left text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
                  📧 Send Progress Updates
                </button>
                <button className="w-full px-4 py-2 text-sm font-medium text-left text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
                  🎯 Set Team Goals
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
