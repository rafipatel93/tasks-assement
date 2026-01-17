import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Status and Gender constants (SQLite doesn't support enums)
const Status = {
  ALIVE: 'ALIVE',
  DEAD: 'DEAD',
  UNKNOWN: 'UNKNOWN',
} as const;

const Gender = {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
  UNKNOWN: 'UNKNOWN',
} as const;

const characters = [
  {
    name: 'Rick Sanchez',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    status: Status.ALIVE,
    gender: Gender.MALE,
    description:
      'A genius scientist and alcoholic grandfather who drags his grandson Morty on dangerous adventures across the multiverse.',
  },
  {
    name: 'Morty Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    status: Status.ALIVE,
    gender: Gender.MALE,
    description:
      'A nervous and easily influenced 14-year-old boy who is often dragged into dangerous adventures by his grandfather Rick.',
  },
  {
    name: 'Summer Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    status: Status.ALIVE,
    gender: Gender.FEMALE,
    description:
      'A typical teenage girl who is the older sister of Morty and granddaughter of Rick. She often feels left out of adventures.',
  },
  {
    name: 'Beth Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
    status: Status.ALIVE,
    gender: Gender.FEMALE,
    description:
      'A horse surgeon and the daughter of Rick Sanchez. She struggles with abandonment issues from her father.',
  },
  {
    name: 'Jerry Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
    status: Status.ALIVE,
    gender: Gender.MALE,
    description:
      'The insecure and often unemployed husband of Beth. He frequently clashes with Rick over his influence on the family.',
  },
  {
    name: 'Birdperson',
    image: 'https://rickandmortyapi.com/api/character/avatar/47.jpeg',
    status: Status.DEAD,
    gender: Gender.MALE,
    description:
      'A bird-like humanoid who is one of Rick\'s closest friends. He was killed at his wedding by Tammy.',
  },
  {
    name: 'Evil Morty',
    image: 'https://rickandmortyapi.com/api/character/avatar/118.jpeg',
    status: Status.UNKNOWN,
    gender: Gender.MALE,
    description:
      'A mysterious and cunning version of Morty who seeks to escape the Central Finite Curve and destroy the citadel.',
  },
  {
    name: 'Squanchy',
    image: 'https://rickandmortyapi.com/api/character/avatar/331.jpeg',
    status: Status.UNKNOWN,
    gender: Gender.MALE,
    description:
      'A cat-like creature and one of Rick\'s old friends. His fate after the wedding massacre remains unknown.',
  },
  {
    name: 'Unity',
    image: 'https://rickandmortyapi.com/api/character/avatar/366.jpeg',
    status: Status.ALIVE,
    gender: Gender.FEMALE,
    description:
      'A hive-mind entity that can possess and control entire populations. She was once in a relationship with Rick.',
  },
  {
    name: 'Mr. Meeseeks',
    image: 'https://rickandmortyapi.com/api/character/avatar/242.jpeg',
    status: Status.UNKNOWN,
    gender: Gender.MALE,
    description:
      'A blue humanoid creature created to serve a single purpose. They cease to exist after completing their task.',
  },
  {
    name: 'Tammy Gueterman',
    image: 'https://rickandmortyapi.com/api/character/avatar/347.jpeg',
    status: Status.DEAD,
    gender: Gender.FEMALE,
    description:
      'A deep cover agent for the Galactic Federation who infiltrated Earth and killed Birdperson at their wedding.',
  },
  {
    name: 'Pickle Rick',
    image: 'https://rickandmortyapi.com/api/character/avatar/265.jpeg',
    status: Status.ALIVE,
    gender: Gender.MALE,
    description:
      'Rick Sanchez after turning himself into a pickle to avoid family therapy. He built a suit from rat and cockroach parts.',
  },
  {
    name: 'Diane Sanchez',
    image: 'https://rickandmortyapi.com/api/character/avatar/672.jpeg',
    status: Status.DEAD,
    gender: Gender.FEMALE,
    description:
      'Rick\'s wife and Beth\'s mother who was killed by another Rick, leading to Rick\'s vendetta against the multiverse.',
  },
  {
    name: 'Space Beth',
    image: 'https://rickandmortyapi.com/api/character/avatar/731.jpeg',
    status: Status.ALIVE,
    gender: Gender.FEMALE,
    description:
      'A clone of Beth who chose to become a space adventurer. She later reunited with the original Beth.',
  },
  {
    name: 'Noob Noob',
    image: 'https://rickandmortyapi.com/api/character/avatar/253.jpeg',
    status: Status.ALIVE,
    gender: Gender.MALE,
    description:
      'A small green creature who works as a janitor for the Vindicators. Rick considers him the only good Vindicator.',
  },
  {
    name: 'Abradolf Lincler',
    image: 'https://rickandmortyapi.com/api/character/avatar/7.jpeg',
    status: Status.DEAD,
    gender: Gender.MALE,
    description:
      'A failed experiment combining Abraham Lincoln and Adolf Hitler. He struggled with his conflicting nature.',
  },
  {
    name: 'Planetina',
    image: 'https://rickandmortyapi.com/api/character/avatar/689.jpeg',
    status: Status.ALIVE,
    gender: Gender.FEMALE,
    description:
      'An elemental superhero who briefly dated Morty. She became an eco-terrorist to protect the environment.',
  },
  {
    name: 'Mr. Poopybutthole',
    image: 'https://rickandmortyapi.com/api/character/avatar/244.jpeg',
    status: Status.ALIVE,
    gender: Gender.MALE,
    description:
      'A long-time family friend who was shot by Beth when she suspected him of being a parasite. He recovered.',
  },
  {
    name: 'Snowball',
    image: 'https://rickandmortyapi.com/api/character/avatar/326.jpeg',
    status: Status.ALIVE,
    gender: Gender.MALE,
    description:
      'The Smith family dog who gained superintelligence from Rick\'s device and led a dog uprising before leaving Earth.',
  },
  {
    name: 'Jessica',
    image: 'https://rickandmortyapi.com/api/character/avatar/175.jpeg',
    status: Status.ALIVE,
    gender: Gender.FEMALE,
    description:
      'Morty\'s longtime crush and classmate. She eventually became aware of Morty\'s adventures and gained cosmic perspective.',
  },
];

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.character.deleteMany();
  console.log('🗑️  Cleared existing characters');

  // Seed characters
  for (const character of characters) {
    await prisma.character.create({
      data: character,
    });
    console.log(`✅ Created character: ${character.name}`);
  }

  console.log(`\n🎉 Seeded ${characters.length} characters successfully!`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
