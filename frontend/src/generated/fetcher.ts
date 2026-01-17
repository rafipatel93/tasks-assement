import { graphqlClient } from '@/lib/graphql-client';

export const fetcher = <TData, TVariables>(
  query: string,
  variables?: TVariables,
  _options?: RequestInit['headers']
): (() => Promise<TData>) => {
  return async () => {
    const data = await graphqlClient.request<TData>(query, variables as Record<string, unknown>);
    return data;
  };
};
