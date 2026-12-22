import { DollarOutlined } from '@ant-design/icons';
import { useHourlyRate } from '@/hooks';

export function HourlyRateSection() {
  const { hourlyRate } = useHourlyRate();

  return (
    <section className="mb-4 mt-4 bg-white p-6 rounded-2xl border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-1">
        <DollarOutlined className="text-green-500! mr-2" />
        Costo por hora ($)
      </h3>

      <p className="text-sm text-gray-500 mb-3">
        El administrador define este valor y se usa al generar tus reportes mensuales.
      </p>
      <div className="border-b border-gray-200 mb-3"></div>

      {hourlyRate > 0 ? (
        <p className="text-2xl font-semibold text-gray-800 tabular-nums">
          ${hourlyRate.toFixed(2)} <span className="text-sm font-normal text-gray-500">/ hora</span>
        </p>
      ) : (
        <p className="text-sm text-amber-600">
          Aún no tienes un costo por hora asignado. Pide al administrador que lo configure.
        </p>
      )}
    </section>
  );
}
