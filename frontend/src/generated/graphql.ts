import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { fetcher } from './fetcher';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type Character = {
  __typename?: 'Character';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  gender: Gender;
  id: Scalars['Int']['output'];
  image: Scalars['String']['output'];
  name: Scalars['String']['output'];
  status: Status;
  updatedAt: Scalars['DateTime']['output'];
};

export type FilterCharacterInput = {
  gender?: InputMaybe<Gender>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Status>;
};

/** Character gender */
export enum Gender {
  Female = 'FEMALE',
  Male = 'MALE',
  Unknown = 'UNKNOWN'
}

export type Query = {
  __typename?: 'Query';
  character?: Maybe<Character>;
  characters: Array<Character>;
};


export type QueryCharacterArgs = {
  id: Scalars['Int']['input'];
};


export type QueryCharactersArgs = {
  filter?: InputMaybe<FilterCharacterInput>;
};

/** Character status */
export enum Status {
  Alive = 'ALIVE',
  Dead = 'DEAD',
  Unknown = 'UNKNOWN'
}

export type GetCharactersQueryVariables = Exact<{
  filter?: InputMaybe<FilterCharacterInput>;
}>;


export type GetCharactersQuery = { __typename?: 'Query', characters: Array<{ __typename?: 'Character', id: number, image: string, name: string, status: Status, gender: Gender, description: string, createdAt: any, updatedAt: any }> };

export type GetCharacterQueryVariables = Exact<{
  id: Scalars['Int']['input'];
}>;


export type GetCharacterQuery = { __typename?: 'Query', character?: { __typename?: 'Character', id: number, image: string, name: string, status: Status, gender: Gender, description: string, createdAt: any, updatedAt: any } | null };



export const GetCharactersDocument = `
    query GetCharacters($filter: FilterCharacterInput) {
  characters(filter: $filter) {
    id
    image
    name
    status
    gender
    description
    createdAt
    updatedAt
  }
}
    `;

export const useGetCharactersQuery = <
      TData = GetCharactersQuery,
      TError = unknown
    >(
      variables?: GetCharactersQueryVariables,
      options?: Omit<UseQueryOptions<GetCharactersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetCharactersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetCharactersQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetCharacters'] : ['GetCharacters', variables],
    queryFn: fetcher<GetCharactersQuery, GetCharactersQueryVariables>(GetCharactersDocument, variables),
    ...options
  }
    )};

useGetCharactersQuery.getKey = (variables?: GetCharactersQueryVariables) => variables === undefined ? ['GetCharacters'] : ['GetCharacters', variables];


useGetCharactersQuery.fetcher = (variables?: GetCharactersQueryVariables, options?: RequestInit['headers']) => fetcher<GetCharactersQuery, GetCharactersQueryVariables>(GetCharactersDocument, variables, options);

export const GetCharacterDocument = `
    query GetCharacter($id: Int!) {
  character(id: $id) {
    id
    image
    name
    status
    gender
    description
    createdAt
    updatedAt
  }
}
    `;

export const useGetCharacterQuery = <
      TData = GetCharacterQuery,
      TError = unknown
    >(
      variables: GetCharacterQueryVariables,
      options?: Omit<UseQueryOptions<GetCharacterQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetCharacterQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetCharacterQuery, TError, TData>(
      {
    queryKey: ['GetCharacter', variables],
    queryFn: fetcher<GetCharacterQuery, GetCharacterQueryVariables>(GetCharacterDocument, variables),
    ...options
  }
    )};

useGetCharacterQuery.getKey = (variables: GetCharacterQueryVariables) => ['GetCharacter', variables];


useGetCharacterQuery.fetcher = (variables: GetCharacterQueryVariables, options?: RequestInit['headers']) => fetcher<GetCharacterQuery, GetCharacterQueryVariables>(GetCharacterDocument, variables, options);
