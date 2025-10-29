import { useState, useEffect, useCallback } from 'react';
import { Job, JobFormData, JobFilters, ApiResponse } from '@/types';
import { apiClient } from '@/utils/apiClient';

export const useJobs = (filters?: JobFilters) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<ApiResponse<Job[]>>('/jobs', {
        params: filters as any,
      });
      setJobs(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch jobs');
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const createJob = async (data: JobFormData): Promise<Job> => {
    const response = await apiClient.post<ApiResponse<Job>>('/jobs', data);
    if (response.data) {
      setJobs((prev) => [response.data!, ...prev]);
      return response.data;
    }
    throw new Error('Failed to create job');
  };

  const deleteJob = async (jobId: string): Promise<void> => {
    await apiClient.delete(`/jobs/${jobId}`);
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
  };

  return {
    jobs,
    isLoading,
    error,
    refetch: fetchJobs,
    createJob,
    deleteJob,
  };
};

export const useJob = (jobId: string) => {
  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJob = useCallback(async () => {
    if (!jobId) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<ApiResponse<Job>>(`/jobs/${jobId}`);
      setJob(response.data || null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch job');
      setJob(null);
    } finally {
      setIsLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    fetchJob();
  }, [fetchJob]);

  const updateJob = async (data: Partial<JobFormData>): Promise<Job> => {
    const response = await apiClient.patch<ApiResponse<Job>>(
      `/jobs/${jobId}`,
      data
    );
    if (response.data) {
      setJob(response.data);
      return response.data;
    }
    throw new Error('Failed to update job');
  };

  const generateBehavioralQuestions = async (): Promise<Job> => {
    const response = await apiClient.post<ApiResponse<Job>>(
      `/jobs/${jobId}/generate-questions`
    );
    if (response.data) {
      setJob(response.data);
      return response.data;
    }
    throw new Error('Failed to generate questions');
  };

  return {
    job,
    isLoading,
    error,
    refetch: fetchJob,
    updateJob,
    generateBehavioralQuestions,
  };
};
