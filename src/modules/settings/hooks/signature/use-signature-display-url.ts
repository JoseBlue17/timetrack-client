import { useQuery } from '@tanstack/react-query';

import { Http } from '@/config/http';
import { SIGNATURE_URL_QUERY_KEY } from '@/query-keys';

interface IGetSignatureResponse {
  signatureUrl: string | null;
}

function useSignatureQuery(signatureUrl: string | null) {
  return useQuery<IGetSignatureResponse>({
    queryKey: [...SIGNATURE_URL_QUERY_KEY, signatureUrl],
    queryFn: () => Http.get<IGetSignatureResponse>('/users/me/signature').then(({ data }) => data),
    enabled: Boolean(signatureUrl),
    staleTime: 30 * 60 * 1000,
  });
}

export function useSignatureDisplayUrl(signatureUrl: string | null): string | null {
  const { data } = useSignatureQuery(signatureUrl);

  if (!signatureUrl) return null;

  return data?.signatureUrl ?? null;
}

export function useSignatureStatus(signatureUrl: string | null) {
  const { data, isPending, isError } = useSignatureQuery(signatureUrl);

  if (!signatureUrl || isError) return { hasSignature: false, isCheckingSignature: false };
  if (isPending) return { hasSignature: true, isCheckingSignature: true };

  return { hasSignature: Boolean(data?.signatureUrl), isCheckingSignature: false };
}
