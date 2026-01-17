import { InputType, Field } from '@nestjs/graphql';
import { Status, Gender } from '../character.entity';

@InputType()
export class FilterCharacterInput {
  @Field(() => Status, { nullable: true })
  status?: Status;

  @Field(() => Gender, { nullable: true })
  gender?: Gender;

  @Field({ nullable: true })
  search?: string;
}

