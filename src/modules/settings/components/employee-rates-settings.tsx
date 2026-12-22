import { useState } from 'react';
import { Button, InputNumber, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { SaveOutlined } from '@ant-design/icons';
import { EmptyState } from '@/components/empty-state';
import { LoadingBox } from '@/components/loading-box';
import type { IEmployeeRate } from '@/interfaces';
import { useGetEmployees } from '../hooks/use-get-employees';
import { useUpdateEmployeeHourlyRate } from '../hooks/use-update-employee-hourly-rate';

export function EmployeeRatesSettings() {
  const { data: employees = [], isLoading } = useGetEmployees();
  const { updateHourlyRate, savingEmployeeId } = useUpdateEmployeeHourlyRate();
  const [drafts, setDrafts] = useState<Record<string, number | null>>({});

  const getDraft = (employee: IEmployeeRate) =>
    employee.id in drafts ? drafts[employee.id] : employee.profile.hourlyRate;

  const handleSave = (employee: IEmployeeRate) => {
    const hourlyRate = getDraft(employee);
    if (!hourlyRate || hourlyRate <= 0) return;
    updateHourlyRate(
      { employeeId: employee.id, hourlyRate },
      {
        onSuccess: () =>
          setDrafts((current) => {
            const next = { ...current };
            delete next[employee.id];
            return next;
          }),
      },
    );
  };

  const columns: ColumnsType<IEmployeeRate> = [
    {
      title: 'Empleado',
      key: 'name',
      render: (_, employee) => (
        <div>
          <p className="font-semibold text-gray-800">
            {employee.profile.firstName} {employee.profile.lastName}
          </p>
          <p className="text-xs text-gray-500">{employee.email}</p>
        </div>
      ),
    },
    {
      title: 'Cargo',
      key: 'position',
      render: (_, employee) => employee.profile.position || '—',
    },
    {
      title: 'Costo por hora ($)',
      key: 'hourlyRate',
      width: 320,
      render: (_, employee) => {
        const draft = getDraft(employee);
        const hasChanges = draft !== employee.profile.hourlyRate;
        return (
          <div className="flex items-center gap-2">
            <InputNumber
              aria-label={`Costo por hora de ${employee.profile.firstName} ${employee.profile.lastName}`}
              className="w-40"
              placeholder="Sin asignar"
              min={0.01}
              max={10000}
              precision={2}
              prefix="$"
              value={draft}
              onChange={(value) => setDrafts((current) => ({ ...current, [employee.id]: value }))}
            />
            <Button
              type="primary"
              icon={<SaveOutlined />}
              disabled={!hasChanges || !draft || draft <= 0}
              loading={savingEmployeeId === employee.id}
              onClick={() => handleSave(employee)}
            >
              Guardar
            </Button>
          </div>
        );
      },
    },
  ];

  if (isLoading) return <LoadingBox />;

  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-1">Costo por hora de los empleados</h3>
      <p className="text-sm text-gray-500 mb-4">
        Este valor se usa al generar el reporte mensual de cada empleado. Los empleados solo pueden
        verlo.
      </p>
      {employees.length === 0 ? (
        <EmptyState title="No hay empleados registrados" />
      ) : (
        <Table rowKey="id" columns={columns} dataSource={employees} pagination={false} />
      )}
    </section>
  );
}
