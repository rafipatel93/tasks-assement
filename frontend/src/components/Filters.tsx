'use client';

import { Status, Gender } from '@/generated/graphql';
import { useQueryState, parseAsString } from 'nuqs';
import { useCallback } from 'react';

export function Filters() {
  const [status, setStatus] = useQueryState('status', parseAsString.withDefault(''));
  const [gender, setGender] = useQueryState('gender', parseAsString.withDefault(''));
  const [search, setSearch] = useQueryState('search', parseAsString.withDefault(''));

  const handleClearFilters = useCallback(() => {
    setStatus(null);
    setGender(null);
    setSearch(null);
  }, [setStatus, setGender, setSearch]);

  const hasFilters = status || gender || search;

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex flex-wrap gap-4 items-end">
        {/* Search */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value || null)}
            placeholder="Search by name or description..."
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Status */}
        <div className="w-40">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value || null)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All</option>
            <option value={Status.Alive}>Alive</option>
            <option value={Status.Dead}>Dead</option>
            <option value={Status.Unknown}>Unknown</option>
          </select>
        </div>

        {/* Gender */}
        <div className="w-40">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value || null)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All</option>
            <option value={Gender.Male}>Male</option>
            <option value={Gender.Female}>Female</option>
            <option value={Gender.Unknown}>Unknown</option>
          </select>
        </div>

        {/* Clear Button */}
        {hasFilters && (
          <button
            onClick={handleClearFilters}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded hover:bg-gray-50"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
