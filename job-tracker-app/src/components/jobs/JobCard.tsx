import React from 'react';
import Link from 'next/link';
import { Job, JobStatus } from '@/types';
import { Card, CardContent, Badge } from '@/components/ui';
import { formatDate } from '@/utils/dateUtils';

export interface JobCardProps {
  job: Job;
  onDelete?: (jobId: string) => void;
}

const statusVariantMap: Record<JobStatus, 'default' | 'success' | 'warning' | 'error' | 'info'> = {
  [JobStatus.APPLIED]: 'info',
  [JobStatus.INTERVIEWING]: 'warning',
  [JobStatus.OFFER]: 'success',
  [JobStatus.REJECTED]: 'error',
  [JobStatus.WITHDRAWN]: 'default',
};

export const JobCard: React.FC<JobCardProps> = ({ job, onDelete }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDelete && window.confirm('Are you sure you want to delete this job?')) {
      onDelete(job.id);
    }
  };

  return (
    <Link href={`/jobs/${job.id}`}>
      <Card hover className="h-full">
        <CardContent>
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {job.job_title}
              </h3>
              <p className="text-gray-600 font-medium">{job.company_name}</p>
            </div>
            <Badge variant={statusVariantMap[job.status]}>
              {job.status.replace('_', ' ')}
            </Badge>
          </div>

          {job.location && (
            <div className="flex items-center text-sm text-gray-500 mb-2">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {job.location}
            </div>
          )}

          {job.salary_range && (
            <div className="flex items-center text-sm text-gray-500 mb-2">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {job.salary_range}
            </div>
          )}

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                {job.interview_ids.length} interviews
              </span>
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {job.behavioral_questions.length} questions
              </span>
            </div>

            {onDelete && (
              <button
                onClick={handleDelete}
                className="text-error-500 hover:text-error-600 text-sm font-medium"
              >
                Delete
              </button>
            )}
          </div>

          {job.applied_date && (
            <div className="mt-2 text-xs text-gray-400">
              Applied: {formatDate(job.applied_date)}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};
