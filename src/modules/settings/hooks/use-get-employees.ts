import { useQuery } from '@tanstack/react-query';
import { Http } from '@/config/http';
import type { AxiosResponseError } from '@/config/http';
import type { IEmployeeRate } from '@/interfaces';
import { EMPLOYEES_QUERY_KEY } from '@/query-keys';

export function useGetEmployees() {
  return useQuery<IEmployeeRate[], AxiosResponseError>({
    queryKey: EMPLOYEES_QUERY_KEY,
    queryFn: () => Http.get<IEmployeeRate[]>('/users/employees').then(({ data }) => data),
  });
}
