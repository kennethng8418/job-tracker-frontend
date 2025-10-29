import React from 'react';
import { Interview, InterviewStatus, InterviewType } from '@/types';
import { Card, CardContent, Badge } from '@/components/ui';
import { formatDate, formatDateTime } from '@/utils/dateUtils';

export interface InterviewCardProps {
  interview: Interview;
  onEdit?: (interview: Interview) => void;
  onDelete?: (interviewId: string) => void;
}

const statusVariantMap: Record<InterviewStatus, 'default' | 'success' | 'warning' | 'error' | 'info'> = {
  [InterviewStatus.SCHEDULED]: 'info',
  [InterviewStatus.COMPLETED]: 'success',
  [InterviewStatus.CANCELLED]: 'error',
  [InterviewStatus.PENDING]: 'warning',
};

const interviewTypeLabels: Record<InterviewType, string> = {
  [InterviewType.PHONE_SCREEN]: 'Phone Screen',
  [InterviewType.TECHNICAL]: 'Technical',
  [InterviewType.BEHAVIORAL]: 'Behavioral',
  [InterviewType.SYSTEM_DESIGN]: 'System Design',
  [InterviewType.ONSITE]: 'Onsite',
  [InterviewType.FINAL_ROUND]: 'Final Round',
  [InterviewType.OTHER]: 'Other',
};

export const InterviewCard: React.FC<InterviewCardProps> = ({
  interview,
  onEdit,
  onDelete,
}) => {
  const handleDelete = () => {
    if (onDelete && window.confirm('Are you sure you want to delete this interview?')) {
      onDelete(interview.id);
    }
  };

  return (
    <Card>
      <CardContent>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold text-gray-500">
                Round {interview.round_number}
              </span>
              <Badge variant="default">
                {interviewTypeLabels[interview.interview_type]}
              </Badge>
              <Badge variant={statusVariantMap[interview.status]}>
                {interview.status}
              </Badge>
            </div>
          </div>
        </div>

        {interview.scheduled_date && (
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {formatDateTime(interview.scheduled_date)}
          </div>
        )}

        {interview.duration_minutes && (
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {interview.duration_minutes} minutes
          </div>
        )}

        {interview.interviewer_name && (
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            {interview.interviewer_name}
          </div>
        )}

        {interview.notes && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700 font-medium mb-1">Notes:</p>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">
              {interview.notes}
            </p>
          </div>
        )}

        {interview.feedback && (
          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900 font-medium mb-1">Feedback:</p>
            <p className="text-sm text-blue-800 whitespace-pre-wrap">
              {interview.feedback}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <span className="text-xs text-gray-400">
            Created: {formatDate(interview.createdAt)}
          </span>

          <div className="flex gap-2">
            {onEdit && (
              <button
                onClick={() => onEdit(interview)}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={handleDelete}
                className="text-error-500 hover:text-error-600 text-sm font-medium"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
