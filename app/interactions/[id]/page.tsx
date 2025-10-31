'use client';

import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import Link from 'next/link';
import { useState } from 'react';

interface Message {
  speaker: 'agent' | 'customer';
  text: string;
  timestamp: string;
}

interface ScorecardItem {
  id: string;
  criterion: string;
  description: string;
  aiScore: 'pass' | 'fail' | 'n/a';
  manualScore?: 'pass' | 'fail' | 'n/a';
  aiReasoning: string;
  evidenceQuote: string;
  evidenceTimestamp?: string;
  weight: number;
}

export default function InteractionDetailPage({ params }: { params: { id: string } }) {
  const [showAIReasoning, setShowAIReasoning] = useState<Record<string, boolean>>({});
  const [manualOverrides, setManualOverrides] = useState<Record<string, 'pass' | 'fail' | 'n/a'>>({});

  // Sample conversation data
  const conversation: Message[] = [
    {
      speaker: 'agent',
      text: 'Hello! Thank you for contacting Tech Support. My name is Sarah. How can I help you today?',
      timestamp: '00:00',
    },
    {
      speaker: 'customer',
      text: 'Hi Sarah, I\'m having trouble connecting to the internet. My WiFi keeps dropping every few minutes.',
      timestamp: '00:08',
    },
    {
      speaker: 'agent',
      text: 'I understand how frustrating that must be. Let me help you get this resolved. Can you tell me what type of router you\'re using?',
      timestamp: '00:15',
    },
    {
      speaker: 'customer',
      text: 'It\'s the XR-500 model that came with my service.',
      timestamp: '00:22',
    },
    {
      speaker: 'agent',
      text: 'Perfect, I\'m familiar with that model. Let\'s try a few troubleshooting steps. First, could you check if the power light on your router is solid green or blinking?',
      timestamp: '00:28',
    },
    {
      speaker: 'customer',
      text: 'It\'s blinking orange actually.',
      timestamp: '00:35',
    },
    {
      speaker: 'agent',
      text: 'That indicates a connection issue. Let\'s do a power cycle. Please unplug the router, wait 30 seconds, then plug it back in. I\'ll stay on the line with you.',
      timestamp: '00:40',
    },
    {
      speaker: 'customer',
      text: 'Okay, done. The light is now solid green!',
      timestamp: '01:15',
    },
    {
      speaker: 'agent',
      text: 'Excellent! Now try connecting to your WiFi. Let me know if it\'s stable.',
      timestamp: '01:20',
    },
    {
      speaker: 'customer',
      text: 'Yes! It\'s working now. Thank you so much!',
      timestamp: '01:30',
    },
    {
      speaker: 'agent',
      text: 'You\'re very welcome! I\'m glad we got that resolved. Is there anything else I can help you with today?',
      timestamp: '01:35',
    },
    {
      speaker: 'customer',
      text: 'No, that\'s all. Thanks again!',
      timestamp: '01:42',
    },
    {
      speaker: 'agent',
      text: 'My pleasure! Have a great day, and don\'t hesitate to reach out if you need anything else.',
      timestamp: '01:45',
    },
  ];

  // Sample scorecard data
  const scorecardItems: ScorecardItem[] = [
    {
      id: 'sc1',
      criterion: 'Professional Greeting',
      description: 'Agent provides a warm, professional greeting and introduces themselves',
      aiScore: 'pass',
      aiReasoning: 'The agent provided a complete professional greeting including thanking the customer, introducing themselves by name ("My name is Sarah"), and asking how they can help.',
      evidenceQuote: 'Hello! Thank you for contacting Tech Support. My name is Sarah. How can I help you today?',
      evidenceTimestamp: '00:00',
      weight: 5,
    },
    {
      id: 'sc2',
      criterion: 'Empathy & Active Listening',
      description: 'Agent demonstrates empathy and acknowledges customer concerns',
      aiScore: 'pass',
      aiReasoning: 'Agent explicitly acknowledged the customer\'s frustration and showed empathy before proceeding with troubleshooting.',
      evidenceQuote: 'I understand how frustrating that must be. Let me help you get this resolved.',
      evidenceTimestamp: '00:15',
      weight: 10,
    },
    {
      id: 'sc3',
      criterion: 'Clear Communication',
      description: 'Agent provides clear, jargon-free explanations',
      aiScore: 'pass',
      aiReasoning: 'Throughout the conversation, the agent used clear language and explained technical steps in an accessible way.',
      evidenceQuote: 'Let\'s do a power cycle. Please unplug the router, wait 30 seconds, then plug it back in.',
      evidenceTimestamp: '00:40',
      weight: 10,
    },
    {
      id: 'sc4',
      criterion: 'Problem Resolution',
      description: 'Agent successfully resolves the customer\'s issue',
      aiScore: 'pass',
      aiReasoning: 'The customer confirmed that the issue was resolved and explicitly thanked the agent.',
      evidenceQuote: 'Yes! It\'s working now. Thank you so much!',
      evidenceTimestamp: '01:30',
      weight: 20,
    },
    {
      id: 'sc5',
      criterion: 'Proper Closing',
      description: 'Agent offers additional help and closes professionally',
      aiScore: 'pass',
      aiReasoning: 'Agent asked if there was anything else they could help with and provided a warm closing.',
      evidenceQuote: 'Is there anything else I can help you with today? ... My pleasure! Have a great day, and don\'t hesitate to reach out if you need anything else.',
      evidenceTimestamp: '01:35',
      weight: 5,
    },
    {
      id: 'sc6',
      criterion: 'Documented Solution',
      description: 'Agent documents the troubleshooting steps in the ticket',
      aiScore: 'n/a',
      aiReasoning: 'This criterion cannot be evaluated from the conversation transcript alone as it requires access to the ticketing system.',
      evidenceQuote: 'N/A - Requires ticket system verification',
      weight: 10,
    },
  ];

  const toggleAIReasoning = (itemId: string) => {
    setShowAIReasoning((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const handleManualOverride = (itemId: string, score: 'pass' | 'fail' | 'n/a') => {
    setManualOverrides((prev) => ({
      ...prev,
      [itemId]: score,
    }));
  };

  const getScoreIcon = (score: 'pass' | 'fail' | 'n/a') => {
    switch (score) {
      case 'pass':
        return '✅';
      case 'fail':
        return '❌';
      case 'n/a':
        return '➖';
    }
  };

  const getScoreColor = (score: 'pass' | 'fail' | 'n/a') => {
    switch (score) {
      case 'pass':
        return 'bg-green-50 border-green-200';
      case 'fail':
        return 'bg-red-50 border-red-200';
      case 'n/a':
        return 'bg-gray-50 border-gray-200';
    }
  };

  const calculateScore = () => {
    let totalWeight = 0;
    let earnedWeight = 0;

    scorecardItems.forEach((item) => {
      if (item.aiScore !== 'n/a') {
        totalWeight += item.weight;
        const finalScore = manualOverrides[item.id] || item.aiScore;
        if (finalScore === 'pass') {
          earnedWeight += item.weight;
        }
      }
    });

    return totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
  };

  const overallScore = calculateScore();

  return (
    <AppLayout>
      <Header
        title={`Interaction ${params.id}`}
        subtitle="AI-powered quality review with transparent scoring"
        action={
          <div className="flex gap-2">
            <Link
              href="/interactions"
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Back to List
            </Link>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Save Review
            </button>
          </div>
        }
      />

      <div className="p-8">
        {/* Overall Score Card */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Overall QA Score</h2>
              <p className="text-blue-100 mt-1">Based on {scorecardItems.filter(i => i.aiScore !== 'n/a').length} evaluated criteria</p>
            </div>
            <div className="text-6xl font-bold">{overallScore}%</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Conversation Transcript */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span>💬</span>
              Conversation Transcript
            </h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto scrollbar-hide">
              {conversation.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.speaker === 'agent' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.speaker === 'agent'
                        ? 'bg-blue-50 text-gray-900'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-gray-600">
                        {message.speaker === 'agent' ? '👤 Agent' : '👥 Customer'}
                      </span>
                      <span className="text-xs text-gray-500">{message.timestamp}</span>
                    </div>
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* QA Scorecard */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span>📋</span>
              QA Scorecard
            </h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto scrollbar-hide">
              {scorecardItems.map((item) => {
                const finalScore = manualOverrides[item.id] || item.aiScore;
                const isOverridden = !!manualOverrides[item.id];

                return (
                  <div
                    key={item.id}
                    className={`border-2 rounded-lg p-4 ${getScoreColor(finalScore)}`}
                  >
                    {/* Criterion Header */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                          <span className="text-xl">{getScoreIcon(finalScore)}</span>
                          {item.criterion}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      </div>
                      <span className="text-xs bg-white px-2 py-1 rounded border border-gray-200 font-medium">
                        {item.weight}pts
                      </span>
                    </div>

                    {/* AI Score */}
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">
                          AI Assessment: <span className="font-bold">{item.aiScore.toUpperCase()}</span>
                          {isOverridden && (
                            <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                              Manually Overridden
                            </span>
                          )}
                        </span>
                        <button
                          onClick={() => toggleAIReasoning(item.id)}
                          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                        >
                          {showAIReasoning[item.id] ? 'Hide Details' : 'Show AI Reasoning'}
                        </button>
                      </div>

                      {/* AI Reasoning (Expandable) */}
                      {showAIReasoning[item.id] && (
                        <div className="mt-3 bg-white rounded-lg p-3 border border-gray-200">
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">
                            AI Reasoning:
                          </h4>
                          <p className="text-sm text-gray-700 mb-3">{item.aiReasoning}</p>

                          <h4 className="text-sm font-semibold text-gray-900 mb-2">
                            Evidence from Transcript:
                          </h4>
                          <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
                            <p className="text-sm italic text-gray-800">
                              &quot;{item.evidenceQuote}&quot;
                            </p>
                            {item.evidenceTimestamp && (
                              <p className="text-xs text-gray-500 mt-1">
                                Timestamp: {item.evidenceTimestamp}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Manual Override Controls */}
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-xs font-medium text-gray-700 mb-2">
                          Manual Override:
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleManualOverride(item.id, 'pass')}
                            className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
                              finalScore === 'pass'
                                ? 'bg-green-600 text-white border-green-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            ✅ Pass
                          </button>
                          <button
                            onClick={() => handleManualOverride(item.id, 'fail')}
                            className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
                              finalScore === 'fail'
                                ? 'bg-red-600 text-white border-red-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            ❌ Fail
                          </button>
                          <button
                            onClick={() => handleManualOverride(item.id, 'n/a')}
                            className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
                              finalScore === 'n/a'
                                ? 'bg-gray-600 text-white border-gray-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            ➖ N/A
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-end gap-3">
          <button className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Flag for Review
          </button>
          <button className="px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
            Create Coaching Plan
          </button>
          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Finalize & Save
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
