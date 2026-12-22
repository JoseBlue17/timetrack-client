import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Http } from '@/config/http';
import type { AxiosResponseError } from '@/config/http';
import { useShowError, useShowSuccess } from '@/hooks';
import type { IEmployeeRate } from '@/interfaces';
import { EMPLOYEES_QUERY_KEY } from '@/query-keys';

interface IUpdateEmployeeHourlyRatePayload {
  employeeId: string;
  hourlyRate: number;
}

export function useUpdateEmployeeHourlyRate() {
  const queryClient = useQueryClient();
  const { showError } = useShowError();
  const { showSuccess } = useShowSuccess();

  const { mutate, isPending, variables } = useMutation({
    mutationFn: ({ employeeId, hourlyRate }: IUpdateEmployeeHourlyRatePayload) =>
      Http.patch<{ id: string; hourlyRate: number }>(`/users/${employeeId}/hourly-rate`, {
        hourlyRate,
      }).then(({ data }) => data),
    onSuccess: ({ id, hourlyRate }) => {
      queryClient.setQueryData<IEmployeeRate[]>(EMPLOYEES_QUERY_KEY, (employees) =>
        employees?.map((employee) =>
          employee.id === id
            ? { ...employee, profile: { ...employee.profile, hourlyRate } }
            : employee,
        ),
      );
      showSuccess({
        title: 'Costo por hora actualizado',
        description: 'El nuevo valor se usará en los próximos reportes del empleado.',
      });
    },
    onError: (error: AxiosResponseError) => showError(error),
  });

  return {
    updateHourlyRate: mutate,
    savingEmployeeId: isPending ? variables?.employeeId : undefined,
  };
}
