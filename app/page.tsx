'use client';

import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import { useState } from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: string;
}

function MetricCard({ title, value, change, trend, icon }: MetricCardProps) {
  const trendColor = trend === 'up' ? 'text-green-600' : 'text-red-600';
  const trendIcon = trend === 'up' ? '↑' : '↓';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
          <p className={`mt-2 text-sm font-medium ${trendColor} flex items-center gap-1`}>
            <span>{trendIcon}</span>
            {change}
          </p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}

interface ActivityItem {
  id: string;
  type: 'review' | 'coaching' | 'alert';
  message: string;
  timestamp: string;
  agent?: string;
}

interface TopIssue {
  issue: string;
  count: number;
  impact: 'high' | 'medium' | 'low';
}

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  const metrics = [
    {
      title: 'Total Interactions',
      value: '12,459',
      change: '+12% from last week',
      trend: 'up' as const,
      icon: '💬',
    },
    {
      title: 'Average QA Score',
      value: '87.5%',
      change: '+3.2% from last week',
      trend: 'up' as const,
      icon: '⭐',
    },
    {
      title: 'Auto-Review Rate',
      value: '94%',
      change: '+2% from last week',
      trend: 'up' as const,
      icon: '🤖',
    },
    {
      title: 'Active Coaching Plans',
      value: '23',
      change: '-5 from last week',
      trend: 'down' as const,
      icon: '🎯',
    },
  ];

  const recentActivity: ActivityItem[] = [
    {
      id: '1',
      type: 'review',
      message: 'AI completed review of 156 interactions',
      timestamp: '2 minutes ago',
    },
    {
      id: '2',
      type: 'coaching',
      message: 'New coaching plan created for Sarah Johnson',
      timestamp: '15 minutes ago',
      agent: 'Sarah Johnson',
    },
    {
      id: '3',
      type: 'alert',
      message: 'Quality dip detected in Technical Support team',
      timestamp: '1 hour ago',
    },
    {
      id: '4',
      type: 'review',
      message: 'Weekly scorecard updated: Customer Service',
      timestamp: '3 hours ago',
    },
  ];

  const topIssues: TopIssue[] = [
    { issue: 'Incomplete problem resolution', count: 47, impact: 'high' },
    { issue: 'Missing empathy statements', count: 34, impact: 'medium' },
    { issue: 'Excessive hold times', count: 28, impact: 'high' },
    { issue: 'Policy not mentioned', count: 19, impact: 'low' },
    { issue: 'Grammar/spelling errors', count: 12, impact: 'low' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'review':
        return '📝';
      case 'coaching':
        return '🎯';
      case 'alert':
        return '⚠️';
      default:
        return '📋';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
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

  return (
    <AppLayout>
      <Header
        title="Dashboard"
        subtitle="Overview of your QA automation metrics"
        action={
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        }
      />

      <div className="p-8 space-y-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <span className="text-2xl">{getActivityIcon(activity.type)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Issues */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Quality Issues</h2>
            <div className="space-y-3">
              {topIssues.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{item.issue}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.count} occurrences</p>
                  </div>
                  <span className={`ml-3 px-2.5 py-0.5 rounded-full text-xs font-medium ${getImpactColor(item.impact)}`}>
                    {item.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Score Distribution Chart Placeholder */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">QA Score Distribution</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <p className="text-4xl mb-2">📊</p>
              <p className="text-sm text-gray-500">Score distribution chart would render here</p>
              <p className="text-xs text-gray-400 mt-1">(Integration with charting library like Chart.js or Recharts)</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
