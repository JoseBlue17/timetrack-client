import useLoggedUser from './use-logged-user';

export function useHourlyRate() {
  const { loggedUser } = useLoggedUser();
  const rate = loggedUser?.profile?.hourlyRate;
  const hourlyRate = typeof rate === 'number' && Number.isFinite(rate) && rate > 0 ? rate : 0;

  return { hourlyRate };
}
