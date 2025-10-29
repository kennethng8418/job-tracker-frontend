import React, { useState } from 'react';
import { BehavioralQuestion } from '@/types';
import { Card, CardContent, Badge } from '@/components/ui';

export interface BehavioralQuestionCardProps {
  question: BehavioralQuestion;
  showAnswer?: boolean;
}

export const BehavioralQuestionCard: React.FC<BehavioralQuestionCardProps> = ({
  question,
  showAnswer = false,
}) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [isAnswering, setIsAnswering] = useState(false);

  const difficultyVariant = {
    easy: 'success' as const,
    medium: 'warning' as const,
    hard: 'error' as const,
  };

  return (
    <Card>
      <CardContent>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <p className="text-base text-gray-900 font-medium mb-2">
              {question.question}
            </p>
          </div>
          {question.difficulty && (
            <Badge variant={difficultyVariant[question.difficulty]} size="sm">
              {question.difficulty}
            </Badge>
          )}
        </div>

        {question.category && (
          <div className="flex items-center mb-3">
            <Badge variant="default" size="sm">
              {question.category}
            </Badge>
          </div>
        )}

        {showAnswer && (
          <div className="mt-4">
            {!isAnswering ? (
              <button
                onClick={() => setIsAnswering(true)}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Practice Answer
              </button>
            ) : (
              <div>
                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Write your answer using the STAR method (Situation, Task, Action, Result)..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-vertical"
                  rows={6}
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => {
                      setIsAnswering(false);
                      setUserAnswer('');
                    }}
                    className="text-sm text-gray-600 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      // Save answer logic here
                      console.log('Saving answer:', userAnswer);
                      setIsAnswering(false);
                    }}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Save Answer
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
