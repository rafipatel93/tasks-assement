import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FilterCharacterInput } from './dto/filter-character.input';
import { Prisma } from '@prisma/client';

@Injectable()
export class CharacterService {
  constructor(private prisma: PrismaService) {}

  async findAll(filter?: FilterCharacterInput) {
    const where: Prisma.CharacterWhereInput = {};

    // Filter by status
    if (filter?.status) {
      where.status = filter.status;
    }

    // Filter by gender
    if (filter?.gender) {
      where.gender = filter.gender;
    }

    // Search by name or description (case-insensitive)
    if (filter?.search) {
      where.OR = [
        { name: { contains: filter.search } },
        { description: { contains: filter.search } },
      ];
    }

    return this.prisma.character.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.character.findUnique({
      where: { id },
    });
  }
}
