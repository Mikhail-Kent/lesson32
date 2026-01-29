import React from "react";
import styled from "styled-components";
import Modal from "../ui/Modal";

type ConfirmModalProps = {
  open: boolean;
  text: string;

  confirmLabel?: string;
  cancelLabel?: string;

  onConfirm: () => void;
  onClose: () => void;
};

const Actions = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
`;

const Btn = styled.button<{ tone?: "primary" | "ghost" }>`
  width: 50%;
  appearance: none;
  cursor: pointer;
  border-radius: 10px;
  font-size: 14px;
  padding: 12px 36px;
  border: 1px solid #eaecf0;

  background: ${({ tone }) => (tone === "primary" ? "#0e73f6" : "#fff")};
  color: ${({ tone }) => (tone === "primary" ? "#fff" : "#101828")};

  &:hover {
    background: ${({ tone }) => (tone === "primary" ? "#0b61cf" : "#f9fafb")};
  }
`;

export default function ConfirmModal({
  open,
  text,
  confirmLabel = "Подтвердить",
  cancelLabel = "Отмена",
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      title={text}
      onClose={onClose}
      footer={
        <Actions>
          <Btn onClick={onClose}>{cancelLabel}</Btn>
          <Btn tone="primary" onClick={onConfirm}>
            {confirmLabel}
          </Btn>
        </Actions>
      }
    />
  );
}
