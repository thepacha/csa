'use client';

import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import { useState } from 'react';

interface Criterion {
  id: string;
  name: string;
  description: string;
  weight: number;
}

interface Scorecard {
  id: string;
  name: string;
  description: string;
  category: string;
  criteria: Criterion[];
  isActive: boolean;
  usageCount: number;
  lastModified: string;
}

export default function ScorecardsPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedScorecard, setSelectedScorecard] = useState<Scorecard | null>(null);

  const scorecards: Scorecard[] = [
    {
      id: 'sc-001',
      name: 'Technical Support Standard',
      description: 'Standard QA rubric for technical support interactions',
      category: 'Technical Support',
      isActive: true,
      usageCount: 1247,
      lastModified: '2025-10-28',
      criteria: [
        {
          id: 'c1',
          name: 'Professional Greeting',
          description: 'Agent provides a warm, professional greeting',
          weight: 5,
        },
        {
          id: 'c2',
          name: 'Empathy & Active Listening',
          description: 'Agent demonstrates empathy and acknowledges concerns',
          weight: 10,
        },
        {
          id: 'c3',
          name: 'Clear Communication',
          description: 'Agent provides clear, jargon-free explanations',
          weight: 10,
        },
        {
          id: 'c4',
          name: 'Problem Resolution',
          description: 'Agent successfully resolves the issue',
          weight: 20,
        },
        {
          id: 'c5',
          name: 'Proper Closing',
          description: 'Agent offers additional help and closes professionally',
          weight: 5,
        },
      ],
    },
    {
      id: 'sc-002',
      name: 'Sales Excellence',
      description: 'QA rubric for sales and upselling interactions',
      category: 'Sales',
      isActive: true,
      usageCount: 823,
      lastModified: '2025-10-25',
      criteria: [
        {
          id: 'c1',
          name: 'Needs Discovery',
          description: 'Agent asks questions to understand customer needs',
          weight: 15,
        },
        {
          id: 'c2',
          name: 'Product Knowledge',
          description: 'Agent demonstrates strong product knowledge',
          weight: 15,
        },
        {
          id: 'c3',
          name: 'Value Proposition',
          description: 'Agent clearly articulates value and benefits',
          weight: 15,
        },
        {
          id: 'c4',
          name: 'Objection Handling',
          description: 'Agent effectively addresses customer objections',
          weight: 10,
        },
      ],
    },
    {
      id: 'sc-003',
      name: 'Billing & Account Support',
      description: 'QA rubric for billing and account-related inquiries',
      category: 'Billing',
      isActive: true,
      usageCount: 456,
      lastModified: '2025-10-20',
      criteria: [
        {
          id: 'c1',
          name: 'Account Verification',
          description: 'Agent properly verifies customer identity',
          weight: 20,
        },
        {
          id: 'c2',
          name: 'Clear Explanation',
          description: 'Agent explains charges and policies clearly',
          weight: 15,
        },
        {
          id: 'c3',
          name: 'Documentation',
          description: 'Agent properly documents account changes',
          weight: 15,
        },
      ],
    },
    {
      id: 'sc-004',
      name: 'Customer Service General',
      description: 'General purpose QA rubric for customer service',
      category: 'Customer Service',
      isActive: false,
      usageCount: 234,
      lastModified: '2025-09-15',
      criteria: [
        {
          id: 'c1',
          name: 'Courtesy & Professionalism',
          description: 'Agent maintains professional demeanor',
          weight: 10,
        },
        {
          id: 'c2',
          name: 'Issue Resolution',
          description: 'Agent resolves or escalates appropriately',
          weight: 20,
        },
      ],
    },
  ];

  const totalWeight = (criteria: Criterion[]) => {
    return criteria.reduce((sum, c) => sum + c.weight, 0);
  };

  return (
    <AppLayout>
      <Header
        title="QA Scorecards"
        subtitle="Manage your quality assurance rubrics and criteria"
        action={
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            + Create New Scorecard
          </button>
        }
      />

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {scorecards.map((scorecard) => (
            <div
              key={scorecard.id}
              className={`bg-white rounded-lg shadow-sm border-2 p-6 cursor-pointer transition-all ${
                selectedScorecard?.id === scorecard.id
                  ? 'border-blue-500 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedScorecard(scorecard)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    {scorecard.name}
                    {scorecard.isActive && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                        Active
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{scorecard.description}</p>
                </div>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                <div>
                  <p className="text-xs text-gray-500">Category</p>
                  <p className="text-sm font-medium text-gray-900 mt-0.5">
                    {scorecard.category}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Usage Count</p>
                  <p className="text-sm font-medium text-gray-900 mt-0.5">
                    {scorecard.usageCount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Last Modified</p>
                  <p className="text-sm font-medium text-gray-900 mt-0.5">
                    {scorecard.lastModified}
                  </p>
                </div>
              </div>

              {/* Criteria */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-900">
                    Criteria ({scorecard.criteria.length})
                  </h4>
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded font-medium">
                    Total: {totalWeight(scorecard.criteria)} points
                  </span>
                </div>
                <div className="space-y-2">
                  {scorecard.criteria.map((criterion) => (
                    <div
                      key={criterion.id}
                      className="flex items-start justify-between p-2 bg-gray-50 rounded border border-gray-200"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{criterion.name}</p>
                        <p className="text-xs text-gray-600 mt-0.5 truncate">
                          {criterion.description}
                        </p>
                      </div>
                      <span className="ml-3 text-xs bg-white border border-gray-300 px-2 py-1 rounded font-medium whitespace-nowrap">
                        {criterion.weight}pts
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                <button className="flex-1 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                  Edit
                </button>
                <button className="flex-1 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  Duplicate
                </button>
                <button
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    scorecard.isActive
                      ? 'text-red-600 border border-red-600 hover:bg-red-50'
                      : 'text-green-600 border border-green-600 hover:bg-green-50'
                  }`}
                >
                  {scorecard.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State for Create */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Create New Scorecard</h2>
              <p className="text-gray-600 mb-6">
                This would open a form to create a new scorecard with custom criteria.
              </p>
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <p className="text-4xl mb-3">📋</p>
                <p className="text-sm text-gray-600">
                  Scorecard creation form would be implemented here
                </p>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                  Create Scorecard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
