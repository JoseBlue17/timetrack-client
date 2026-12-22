import { useCallback } from 'react';
import { Modal } from 'antd';
import { useAdminSignature } from '@/hooks';
import { useSignatureStatus } from '@/modules/settings/hooks/signature/use-signature-display-url';
import { APPROVE_REPORT_SIGNATURE_REQUIRED } from '../components/validations';
import { useApproveReport } from './use-approve-report';

export function useApproveReportAction() {
  const { approveReport, isApprovingReport } = useApproveReport();
  const { adminSignatureDataUrl } = useAdminSignature();
  const { hasSignature } = useSignatureStatus(adminSignatureDataUrl);

  const handleApprove = useCallback(
    (reportId: string) => {
      if (!adminSignatureDataUrl?.trim() || !hasSignature) {
        Modal.warning({
          title: 'Firma de aprobación requerida',
          content: APPROVE_REPORT_SIGNATURE_REQUIRED,
        });
        return;
      }

      approveReport({ reportId });
    },
    [adminSignatureDataUrl, approveReport, hasSignature],
  );

  return { handleApprove, isApprovingReport };
}
