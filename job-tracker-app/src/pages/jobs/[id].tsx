import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Layout } from '@/components/layout';
import { InterviewList, InterviewForm } from '@/components/interviews';
import { BehavioralQuestionList } from '@/components/behavioral-questions';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Modal,
  Badge,
  Spinner,
} from '@/components/ui';
import { useJob, useInterviews } from '@/hooks';
import { InterviewFormData, JobStatus } from '@/types';
import { formatDate } from '@/utils/dateUtils';

export default function JobDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const jobId = typeof id === 'string' ? id : '';

  const { job, isLoading: isLoadingJob, generateBehavioralQuestions } = useJob(jobId);
  const {
    interviews,
    isLoading: isLoadingInterviews,
    createInterview,
    updateInterview,
    deleteInterview,
  } = useInterviews(jobId);

  const [isAddInterviewModalOpen, setIsAddInterviewModalOpen] = useState(false);
  const [isEditInterviewModalOpen, setIsEditInterviewModalOpen] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState<any>(null);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);

  if (isLoadingJob) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <Spinner size="lg" />
        </div>
      </Layout>
    );
  }

  if (!job) {
    return (
      <Layout title="Job Not Found">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Job Not Found</h2>
          <p className="mt-2 text-gray-600">
            The job you're looking for doesn't exist.
          </p>
          <Button onClick={() => router.push('/')} className="mt-4">
            Back to Dashboard
          </Button>
        </div>
      </Layout>
    );
  }

  const statusVariantMap: Record<JobStatus, 'default' | 'success' | 'warning' | 'error' | 'info'> = {
    [JobStatus.APPLIED]: 'info',
    [JobStatus.INTERVIEWING]: 'warning',
    [JobStatus.OFFER]: 'success',
    [JobStatus.REJECTED]: 'error',
    [JobStatus.WITHDRAWN]: 'default',
  };

  const handleAddInterview = async (data: InterviewFormData) => {
    try {
      await createInterview(data);
      setIsAddInterviewModalOpen(false);
    } catch (error) {
      console.error('Error creating interview:', error);
      alert('Failed to create interview');
    }
  };

  const handleEditInterview = async (data: InterviewFormData) => {
    if (!selectedInterview) return;
    try {
      await updateInterview(selectedInterview.id, data);
      setIsEditInterviewModalOpen(false);
      setSelectedInterview(null);
    } catch (error) {
      console.error('Error updating interview:', error);
      alert('Failed to update interview');
    }
  };

  const handleDeleteInterview = async (interviewId: string) => {
    try {
      await deleteInterview(interviewId);
    } catch (error) {
      console.error('Error deleting interview:', error);
      alert('Failed to delete interview');
    }
  };

  const handleGenerateQuestions = async () => {
    setIsGeneratingQuestions(true);
    try {
      await generateBehavioralQuestions();
    } catch (error) {
      console.error('Error generating questions:', error);
      alert('Failed to generate questions');
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const nextRoundNumber = interviews.length > 0
    ? Math.max(...interviews.map((i) => i.round_number)) + 1
    : 1;

  return (
    <Layout title={job.job_title}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{job.job_title}</h1>
              <Badge variant={statusVariantMap[job.status]}>
                {job.status.replace('_', ' ')}
              </Badge>
            </div>
            <p className="text-xl text-gray-600">{job.company_name}</p>
            {job.location && (
              <p className="text-sm text-gray-500 mt-1">{job.location}</p>
            )}
          </div>
          <Button variant="secondary" onClick={() => router.push('/')}>
            Back to Dashboard
          </Button>
        </div>

        {/* Job Details */}
        <Card>
          <CardHeader>
            <CardTitle>Job Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {job.job_url && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Job URL</label>
                  <a
                    href={job.job_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 block mt-1 text-sm"
                  >
                    {job.job_url}
                  </a>
                </div>
              )}

              {job.salary_range && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Salary Range</label>
                  <p className="text-sm text-gray-900 mt-1">{job.salary_range}</p>
                </div>
              )}

              {job.applied_date && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Applied Date</label>
                  <p className="text-sm text-gray-900 mt-1">{formatDate(job.applied_date)}</p>
                </div>
              )}

              {job.job_description && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Job Description</label>
                  <p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">
                    {job.job_description.slice(0, 500)}
                    {job.job_description.length > 500 && '...'}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Interviews Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Interview Rounds</CardTitle>
              <Button size="sm" onClick={() => setIsAddInterviewModalOpen(true)}>
                Add Interview
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <InterviewList
              interviews={interviews}
              isLoading={isLoadingInterviews}
              onEditInterview={(interview) => {
                setSelectedInterview(interview);
                setIsEditInterviewModalOpen(true);
              }}
              onDeleteInterview={handleDeleteInterview}
            />
          </CardContent>
        </Card>

        {/* Behavioral Questions Section */}
        <Card>
          <CardHeader>
            <CardTitle>Behavioral Interview Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <BehavioralQuestionList
              questions={job.behavioral_questions}
              onGenerateQuestions={handleGenerateQuestions}
              isGenerating={isGeneratingQuestions}
            />
          </CardContent>
        </Card>

        {/* Add Interview Modal */}
        <Modal
          isOpen={isAddInterviewModalOpen}
          onClose={() => setIsAddInterviewModalOpen(false)}
          title="Add Interview Round"
          size="lg"
        >
          <InterviewForm
            onSubmit={handleAddInterview}
            onCancel={() => setIsAddInterviewModalOpen(false)}
            nextRoundNumber={nextRoundNumber}
          />
        </Modal>

        {/* Edit Interview Modal */}
        <Modal
          isOpen={isEditInterviewModalOpen}
          onClose={() => {
            setIsEditInterviewModalOpen(false);
            setSelectedInterview(null);
          }}
          title="Edit Interview Round"
          size="lg"
        >
          {selectedInterview && (
            <InterviewForm
              onSubmit={handleEditInterview}
              onCancel={() => {
                setIsEditInterviewModalOpen(false);
                setSelectedInterview(null);
              }}
              initialData={selectedInterview}
            />
          )}
        </Modal>
      </div>
    </Layout>
  );
}
