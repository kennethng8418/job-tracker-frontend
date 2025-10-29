import React from 'react';
import { Interview } from '@/types';
import { InterviewCard } from './InterviewCard';
import { Spinner } from '@/components/ui';

export interface InterviewListProps {
  interviews: Interview[];
  isLoading?: boolean;
  onEditInterview?: (interview: Interview) => void;
  onDeleteInterview?: (interviewId: string) => void;
  emptyMessage?: string;
}

export const InterviewList: React.FC<InterviewListProps> = ({
  interviews,
  isLoading = false,
  onEditInterview,
  onDeleteInterview,
  emptyMessage = 'No interviews scheduled yet.',
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (interviews.length === 0) {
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
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No interviews</h3>
        <p className="mt-1 text-sm text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  // Sort interviews by round number
  const sortedInterviews = [...interviews].sort(
    (a, b) => a.round_number - b.round_number
  );

  return (
    <div className="space-y-4">
      {sortedInterviews.map((interview) => (
        <InterviewCard
          key={interview.id}
          interview={interview}
          onEdit={onEditInterview}
          onDelete={onDeleteInterview}
        />
      ))}
    </div>
  );
};
