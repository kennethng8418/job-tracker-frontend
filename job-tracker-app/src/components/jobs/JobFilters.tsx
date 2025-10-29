import React from 'react';
import { JobStatus, JobFilters as JobFiltersType } from '@/types';
import { Input, Select } from '@/components/ui';

export interface JobFiltersProps {
  filters: JobFiltersType;
  onFiltersChange: (filters: JobFiltersType) => void;
}

const statusOptions = [
  { value: '', label: 'All Statuses' },
  { value: JobStatus.APPLIED, label: 'Applied' },
  { value: JobStatus.INTERVIEWING, label: 'Interviewing' },
  { value: JobStatus.OFFER, label: 'Offer' },
  { value: JobStatus.REJECTED, label: 'Rejected' },
  { value: JobStatus.WITHDRAWN, label: 'Withdrawn' },
];

export const JobFilters: React.FC<JobFiltersProps> = ({ filters, onFiltersChange }) => {
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    onFiltersChange({
      ...filters,
      status: value ? [value as JobStatus] : undefined,
    });
  };

  const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({
      ...filters,
      company: e.target.value || undefined,
    });
  };

  const handleDateFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({
      ...filters,
      dateFrom: e.target.value || undefined,
    });
  };

  const handleDateToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({
      ...filters,
      dateTo: e.target.value || undefined,
    });
  };

  const handleClearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters =
    filters.status?.length ||
    filters.company ||
    filters.dateFrom ||
    filters.dateTo;

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-900">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Status"
          options={statusOptions}
          value={filters.status?.[0] || ''}
          onChange={handleStatusChange}
        />

        <Input
          label="Company"
          value={filters.company || ''}
          onChange={handleCompanyChange}
          placeholder="Search by company..."
        />

        <Input
          label="Date From"
          type="date"
          value={filters.dateFrom || ''}
          onChange={handleDateFromChange}
        />

        <Input
          label="Date To"
          type="date"
          value={filters.dateTo || ''}
          onChange={handleDateToChange}
        />
      </div>
    </div>
  );
};
