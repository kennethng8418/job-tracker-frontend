import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Layout } from '@/components/layout';
import { JobForm } from '@/components/jobs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';
import { useJobs } from '@/hooks';
import { JobFormData } from '@/types';

export default function NewJobPage() {
  const router = useRouter();
  const { createJob } = useJobs();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: JobFormData) => {
    setIsLoading(true);
    try {
      const job = await createJob(data);
      router.push(`/jobs/${job.id}`);
    } catch (error) {
      console.error('Error creating job:', error);
      alert('Failed to create job. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout title="Add New Job">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Add New Job</h1>
          <p className="mt-1 text-sm text-gray-500">
            Add a new job application to track your progress
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Job Information</CardTitle>
          </CardHeader>
          <CardContent>
            <JobForm onSubmit={handleSubmit} isLoading={isLoading} />
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
