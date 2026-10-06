import { Button, Modal } from "@mantine/core";
import { IconCheck, IconX } from "@tabler/icons-react";
import type { ReactNode } from "react";

type ConfirmationDialogProps = {
  opened: boolean;
  title: string;
  confirmLabel: string;
  loading: boolean;
  children: ReactNode;
  onClose: () => void;
  onConfirm: () => void;
  confirmColor?: string;
  confirmIcon?: ReactNode;
};

export default function ConfirmationDialog({
  opened,
  title,
  confirmLabel,
  loading,
  children,
  onClose,
  onConfirm,
  confirmColor,
  confirmIcon,
}: ConfirmationDialogProps) {
  return (
    <Modal opened={opened} onClose={onClose} title={title} centered>
      <p>{children}</p>
      <div className="mt-6 flex justify-end gap-2">
        <Button
          variant="default"
          disabled={loading}
          leftIcon={<IconX size={16} aria-hidden="true" />}
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          color={confirmColor}
          loading={loading}
          leftIcon={confirmIcon ?? <IconCheck size={16} aria-hidden="true" />}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
