'use client';

import { Character, Status, Gender } from '@/generated/graphql';
import Image from 'next/image';

interface CharacterCardProps {
  character: Character;
}

const statusColors: Record<Status, string> = {
  [Status.Alive]: 'bg-green-100 text-green-800',
  [Status.Dead]: 'bg-red-100 text-red-800',
  [Status.Unknown]: 'bg-yellow-100 text-yellow-800',
};

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      {/* Image */}
      <div className="relative h-48">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{character.name}</h3>
        
        <div className="flex gap-2 mt-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[character.status]}`}>
            {character.status}
          </span>
          <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
            {character.gender}
          </span>
        </div>

        <p className="text-sm text-gray-600 mt-3 line-clamp-2">
          {character.description}
        </p>
      </div>
    </div>
  );
}
