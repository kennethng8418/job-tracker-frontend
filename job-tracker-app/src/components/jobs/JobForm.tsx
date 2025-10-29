import React, { useState } from 'react';
import { JobFormData } from '@/types';
import { Button, Input, Textarea } from '@/components/ui';

export interface JobFormProps {
  onSubmit: (data: JobFormData) => Promise<void>;
  initialData?: Partial<JobFormData>;
  isLoading?: boolean;
}

export const JobForm: React.FC<JobFormProps> = ({
  onSubmit,
  initialData,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<JobFormData>({
    job_url: initialData?.job_url || '',
    company_name: initialData?.company_name || '',
    job_title: initialData?.job_title || '',
    job_description: initialData?.job_description || '',
    location: initialData?.location || '',
    salary_range: initialData?.salary_range || '',
    applied_date: initialData?.applied_date || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof JobFormData, string>>>({});
  const [isScraping, setIsScraping] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof JobFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleScrapeJobUrl = async () => {
    if (!formData.job_url) {
      setErrors({ job_url: 'Please enter a job URL first' });
      return;
    }

    setIsScraping(true);
    try {
      const response = await fetch('/api/jobs/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: formData.job_url }),
      });

      if (!response.ok) {
        throw new Error('Failed to scrape job URL');
      }

      const data = await response.json();
      setFormData((prev) => ({
        ...prev,
        company_name: data.company_name || prev.company_name,
        job_title: data.job_title || prev.job_title,
        job_description: data.job_description || prev.job_description,
        location: data.location || prev.location,
        salary_range: data.salary_range || prev.salary_range,
      }));
    } catch (error) {
      console.error('Error scraping job URL:', error);
      setErrors({ job_url: 'Failed to scrape job information from URL' });
    } finally {
      setIsScraping(false);
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof JobFormData, string>> = {};

    if (!formData.job_url.trim()) {
      newErrors.job_url = 'Job URL is required';
    } else if (!isValidUrl(formData.job_url)) {
      newErrors.job_url = 'Please enter a valid URL';
    }

    if (!formData.company_name?.trim()) {
      newErrors.company_name = 'Company name is required';
    }

    if (!formData.job_title?.trim()) {
      newErrors.job_title = 'Job title is required';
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

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex gap-2">
        <Input
          label="Job URL"
          name="job_url"
          type="url"
          value={formData.job_url}
          onChange={handleChange}
          error={errors.job_url}
          placeholder="https://company.com/jobs/position"
          required
        />
        <div className="flex items-end">
          <Button
            type="button"
            onClick={handleScrapeJobUrl}
            isLoading={isScraping}
            variant="secondary"
          >
            Auto-fill
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Company Name"
          name="company_name"
          value={formData.company_name}
          onChange={handleChange}
          error={errors.company_name}
          placeholder="e.g., Google"
          required
        />

        <Input
          label="Job Title"
          name="job_title"
          value={formData.job_title}
          onChange={handleChange}
          error={errors.job_title}
          placeholder="e.g., Software Engineer"
          required
        />
      </div>

      <Textarea
        label="Job Description"
        name="job_description"
        value={formData.job_description}
        onChange={handleChange}
        error={errors.job_description}
        placeholder="Paste the job description here..."
        rows={8}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g., San Francisco, CA"
        />

        <Input
          label="Salary Range"
          name="salary_range"
          value={formData.salary_range}
          onChange={handleChange}
          placeholder="e.g., $120k - $180k"
        />
      </div>

      <Input
        label="Applied Date"
        name="applied_date"
        type="date"
        value={formData.applied_date}
        onChange={handleChange}
      />

      <div className="flex gap-3">
        <Button type="submit" isLoading={isLoading} fullWidth>
          {initialData ? 'Update Job' : 'Add Job'}
        </Button>
      </div>
    </form>
  );
};
