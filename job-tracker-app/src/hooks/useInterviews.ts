import { useState, useEffect, useCallback } from 'react';
import { Interview, InterviewFormData, ApiResponse } from '@/types';
import { apiClient } from '@/utils/apiClient';

export const useInterviews = (jobId: string) => {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInterviews = useCallback(async () => {
    if (!jobId) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<ApiResponse<Interview[]>>(
        `/jobs/${jobId}/interviews`
      );
      setInterviews(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch interviews');
      setInterviews([]);
    } finally {
      setIsLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    fetchInterviews();
  }, [fetchInterviews]);

  const createInterview = async (
    data: InterviewFormData
  ): Promise<Interview> => {
    const response = await apiClient.post<ApiResponse<Interview>>(
      `/jobs/${jobId}/interviews`,
      data
    );
    if (response.data) {
      setInterviews((prev) => [...prev, response.data!]);
      return response.data;
    }
    throw new Error('Failed to create interview');
  };

  const updateInterview = async (
    interviewId: string,
    data: Partial<InterviewFormData>
  ): Promise<Interview> => {
    const response = await apiClient.patch<ApiResponse<Interview>>(
      `/interviews/${interviewId}`,
      data
    );
    if (response.data) {
      setInterviews((prev) =>
        prev.map((interview) =>
          interview.id === interviewId ? response.data! : interview
        )
      );
      return response.data;
    }
    throw new Error('Failed to update interview');
  };

  const deleteInterview = async (interviewId: string): Promise<void> => {
    await apiClient.delete(`/interviews/${interviewId}`);
    setInterviews((prev) =>
      prev.filter((interview) => interview.id !== interviewId)
    );
  };

  return {
    interviews,
    isLoading,
    error,
    refetch: fetchInterviews,
    createInterview,
    updateInterview,
    deleteInterview,
  };
};
