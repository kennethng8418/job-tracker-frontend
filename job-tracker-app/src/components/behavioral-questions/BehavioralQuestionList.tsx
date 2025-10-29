import React from 'react';
import { BehavioralQuestion } from '@/types';
import { BehavioralQuestionCard } from './BehavioralQuestionCard';
import { Spinner, Button } from '@/components/ui';

export interface BehavioralQuestionListProps {
  questions: BehavioralQuestion[];
  isLoading?: boolean;
  onGenerateQuestions?: () => void;
  isGenerating?: boolean;
  emptyMessage?: string;
  showAnswerInput?: boolean;
}

export const BehavioralQuestionList: React.FC<BehavioralQuestionListProps> = ({
  questions,
  isLoading = false,
  onGenerateQuestions,
  isGenerating = false,
  emptyMessage = 'No behavioral questions generated yet.',
  showAnswerInput = true,
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          No behavioral questions
        </h3>
        <p className="mt-1 text-sm text-gray-500 mb-4">{emptyMessage}</p>
        {onGenerateQuestions && (
          <Button
            onClick={onGenerateQuestions}
            isLoading={isGenerating}
            variant="primary"
          >
            Generate Questions with AI
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {onGenerateQuestions && (
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-600">
            {questions.length} question{questions.length !== 1 ? 's' : ''} generated
          </p>
          <Button
            onClick={onGenerateQuestions}
            isLoading={isGenerating}
            variant="secondary"
            size="sm"
          >
            Regenerate Questions
          </Button>
        </div>
      )}

      {questions.map((question) => (
        <BehavioralQuestionCard
          key={question.id}
          question={question}
          showAnswer={showAnswerInput}
        />
      ))}
    </div>
  );
};
