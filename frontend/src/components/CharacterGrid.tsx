'use client';

import { useGetCharactersQuery, Status, Gender, FilterCharacterInput } from '@/generated/graphql';
import { CharacterCard } from './CharacterCard';
import { useQueryState, parseAsString } from 'nuqs';

export function CharacterGrid() {
  const [status] = useQueryState('status', parseAsString.withDefault(''));
  const [gender] = useQueryState('gender', parseAsString.withDefault(''));
  const [search] = useQueryState('search', parseAsString.withDefault(''));

  // Build filter object
  const filter: FilterCharacterInput = {};
  if (status) filter.status = status as Status;
  if (gender) filter.gender = gender as Gender;
  if (search) filter.search = search;

  const hasFilter = Object.keys(filter).length > 0;

  const { data, isLoading, isError, error } = useGetCharactersQuery(
    hasFilter ? { filter } : undefined,
    {
      staleTime: 30000,
    }
  );

  if (isLoading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading characters...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded p-4 text-center">
        <p className="text-red-600">
          Error: {error instanceof Error ? error.message : 'Failed to load characters'}
        </p>
      </div>
    );
  }

  const characters = data?.characters || [];

  if (characters.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded p-8 text-center">
        <p className="text-gray-500">No characters found</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">
        Showing {characters.length} character{characters.length !== 1 ? 's' : ''}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}
