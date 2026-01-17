import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { CharacterService } from './character.service';
import { Character } from './character.entity';
import { FilterCharacterInput } from './dto/filter-character.input';

@Resolver(() => Character)
export class CharacterResolver {
  constructor(private readonly characterService: CharacterService) {}

  @Query(() => [Character], { name: 'characters' })
  async findAll(
    @Args('filter', { nullable: true }) filter?: FilterCharacterInput,
  ): Promise<Character[]> {
    const characters = await this.characterService.findAll(filter);
    return characters as Character[];
  }

  @Query(() => Character, { name: 'character', nullable: true })
  async findOne(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<Character | null> {
    const character = await this.characterService.findOne(id);
    return character as Character | null;
  }
}
