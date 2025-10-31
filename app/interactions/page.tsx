'use client';

import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import Link from 'next/link';
import { useState } from 'react';

interface Interaction {
  id: string;
  type: 'call' | 'chat';
  agent: string;
  customer: string;
  date: string;
  duration: string;
  score: number;
  status: 'reviewed' | 'pending' | 'flagged';
  category: string;
}

export default function InteractionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const interactions: Interaction[] = [
    {
      id: 'INT-1001',
      type: 'call',
      agent: 'Sarah Johnson',
      customer: 'John Smith',
      date: '2025-10-31 14:23',
      duration: '8m 34s',
      score: 92,
      status: 'reviewed',
      category: 'Technical Support',
    },
    {
      id: 'INT-1002',
      type: 'chat',
      agent: 'Mike Chen',
      customer: 'Emily Davis',
      date: '2025-10-31 14:15',
      duration: '12m 10s',
      score: 78,
      status: 'flagged',
      category: 'Billing',
    },
    {
      id: 'INT-1003',
      type: 'call',
      agent: 'Jessica Brown',
      customer: 'Robert Wilson',
      date: '2025-10-31 13:45',
      duration: '5m 22s',
      score: 95,
      status: 'reviewed',
      category: 'Customer Service',
    },
    {
      id: 'INT-1004',
      type: 'chat',
      agent: 'Tom Anderson',
      customer: 'Lisa Martinez',
      date: '2025-10-31 13:30',
      duration: '15m 45s',
      score: 85,
      status: 'reviewed',
      category: 'Technical Support',
    },
    {
      id: 'INT-1005',
      type: 'call',
      agent: 'Sarah Johnson',
      customer: 'David Lee',
      date: '2025-10-31 13:12',
      duration: '6m 18s',
      score: 88,
      status: 'reviewed',
      category: 'Sales',
    },
    {
      id: 'INT-1006',
      type: 'chat',
      agent: 'Mike Chen',
      customer: 'Anna Taylor',
      date: '2025-10-31 12:55',
      duration: '9m 33s',
      score: 0,
      status: 'pending',
      category: 'Customer Service',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reviewed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'flagged':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const filteredInteractions = interactions.filter((interaction) => {
    const matchesSearch =
      interaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      interaction.agent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      interaction.customer.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === 'all' || interaction.type === filterType;
    const matchesStatus = filterStatus === 'all' || interaction.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <AppLayout>
      <Header
        title="Interactions"
        subtitle={`${filteredInteractions.length} interactions found`}
        action={
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            Export Report
          </button>
        }
      />

      <div className="p-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>
              <input
                type="text"
                placeholder="Search by ID, agent, or customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Types</option>
                <option value="call">Calls</option>
                <option value="chat">Chats</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Statuses</option>
                <option value="reviewed">Reviewed</option>
                <option value="pending">Pending</option>
                <option value="flagged">Flagged</option>
              </select>
            </div>
          </div>
        </div>

        {/* Interactions Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Agent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredInteractions.map((interaction) => (
                  <tr key={interaction.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{interaction.id}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">
                        {interaction.type === 'call' ? '📞' : '💬'} {interaction.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{interaction.agent}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{interaction.customer}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-500">{interaction.date}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-500">{interaction.duration}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {interaction.status === 'pending' ? (
                        <span className="text-sm text-gray-400">Pending</span>
                      ) : (
                        <span className={`inline-flex items-center justify-center w-12 h-12 rounded-lg font-bold ${getScoreColor(interaction.score)}`}>
                          {interaction.score}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(interaction.status)}`}>
                        {interaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <Link
                        href={`/interactions/${interaction.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
