import { ObjectType, Field, Int, registerEnumType } from '@nestjs/graphql';

// Status Enum for GraphQL
export enum Status {
  ALIVE = 'ALIVE',
  DEAD = 'DEAD',
  UNKNOWN = 'UNKNOWN',
}

// Gender Enum for GraphQL
export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  UNKNOWN = 'UNKNOWN',
}

// Register enums with GraphQL
registerEnumType(Status, {
  name: 'Status',
  description: 'Character status',
});

registerEnumType(Gender, {
  name: 'Gender',
  description: 'Character gender',
});

@ObjectType()
export class Character {
  @Field(() => Int)
  id: number;

  @Field()
  image: string;

  @Field()
  name: string;

  @Field(() => Status)
  status: string;

  @Field(() => Gender)
  gender: string;

  @Field()
  description: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
