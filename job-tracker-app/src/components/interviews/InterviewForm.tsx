import React, { useState } from 'react';
import { InterviewFormData, InterviewType, InterviewStatus } from '@/types';
import { Button, Input, Select, Textarea } from '@/components/ui';

export interface InterviewFormProps {
  onSubmit: (data: InterviewFormData) => Promise<void>;
  onCancel?: () => void;
  initialData?: Partial<InterviewFormData>;
  isLoading?: boolean;
  nextRoundNumber?: number;
}

const interviewTypeOptions = [
  { value: InterviewType.PHONE_SCREEN, label: 'Phone Screen' },
  { value: InterviewType.TECHNICAL, label: 'Technical' },
  { value: InterviewType.BEHAVIORAL, label: 'Behavioral' },
  { value: InterviewType.SYSTEM_DESIGN, label: 'System Design' },
  { value: InterviewType.ONSITE, label: 'Onsite' },
  { value: InterviewType.FINAL_ROUND, label: 'Final Round' },
  { value: InterviewType.OTHER, label: 'Other' },
];

const statusOptions = [
  { value: InterviewStatus.PENDING, label: 'Pending' },
  { value: InterviewStatus.SCHEDULED, label: 'Scheduled' },
  { value: InterviewStatus.COMPLETED, label: 'Completed' },
  { value: InterviewStatus.CANCELLED, label: 'Cancelled' },
];

export const InterviewForm: React.FC<InterviewFormProps> = ({
  onSubmit,
  onCancel,
  initialData,
  isLoading = false,
  nextRoundNumber = 1,
}) => {
  const [formData, setFormData] = useState<InterviewFormData>({
    round_number: initialData?.round_number || nextRoundNumber,
    interview_type: initialData?.interview_type || InterviewType.PHONE_SCREEN,
    status: initialData?.status || InterviewStatus.PENDING,
    scheduled_date: initialData?.scheduled_date || '',
    duration_minutes: initialData?.duration_minutes || 60,
    interviewer_name: initialData?.interviewer_name || '',
    notes: initialData?.notes || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InterviewFormData, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'duration_minutes' || name === 'round_number'
        ? (value ? Number(value) : undefined)
        : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof InterviewFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof InterviewFormData, string>> = {};

    if (!formData.round_number || formData.round_number < 1) {
      newErrors.round_number = 'Round number must be at least 1';
    }

    if (!formData.interview_type) {
      newErrors.interview_type = 'Interview type is required';
    }

    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    if (formData.duration_minutes && formData.duration_minutes < 1) {
      newErrors.duration_minutes = 'Duration must be at least 1 minute';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Round Number"
          name="round_number"
          type="number"
          min="1"
          value={formData.round_number}
          onChange={handleChange}
          error={errors.round_number}
          required
        />

        <Select
          label="Interview Type"
          name="interview_type"
          options={interviewTypeOptions}
          value={formData.interview_type}
          onChange={handleChange}
          error={errors.interview_type}
          required
        />
      </div>

      <Select
        label="Status"
        name="status"
        options={statusOptions}
        value={formData.status}
        onChange={handleChange}
        error={errors.status}
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Scheduled Date & Time"
          name="scheduled_date"
          type="datetime-local"
          value={formData.scheduled_date}
          onChange={handleChange}
        />

        <Input
          label="Duration (minutes)"
          name="duration_minutes"
          type="number"
          min="1"
          value={formData.duration_minutes || ''}
          onChange={handleChange}
          error={errors.duration_minutes}
          placeholder="e.g., 60"
        />
      </div>

      <Input
        label="Interviewer Name"
        name="interviewer_name"
        value={formData.interviewer_name}
        onChange={handleChange}
        placeholder="e.g., John Doe"
      />

      <Textarea
        label="Notes"
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Add any notes about this interview..."
        rows={4}
      />

      <div className="flex gap-3 pt-4">
        <Button type="submit" isLoading={isLoading} fullWidth>
          {initialData ? 'Update Interview' : 'Add Interview'}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} fullWidth>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};
