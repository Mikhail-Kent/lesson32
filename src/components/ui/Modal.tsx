import React, { useEffect } from "react";
import styled from "styled-components";

type ModalProps = {
  open: boolean;
  title: string;
  children?: React.ReactNode;
  onClose: () => void;
  footer?: React.ReactNode;
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(16, 24, 40, 0.48);
  z-index: 1000;
  padding: 20px;
`;

const Dialog = styled.div`
  position: relative;
  padding: 18px 20px;
  width: min(560px, 92vw);
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(16, 24, 40, 0.18);
  border: 1px solid #eaecf0;
`;

const Head = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 15px;

  h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #101828;
    line-height: 1.4;
    text-align: center;
    max-width: 80%;
  }
`;

const Close = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  border: 0;
  background: transparent;
  cursor: pointer;

  font-size: 20px;
  line-height: 1;
  padding: 4px 6px;
  color: #667085;
  &:hover { color: #101828; }
`;

const Body = styled.div`
  color: #344054;
  font-size: 14px;
  line-height: 1.4;
  margin-bottom: 16px;
`;

const Foot = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  width: 100%;
`;

export default function Modal({ open, title, children, onClose, footer }: ModalProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <Backdrop onMouseDown={onClose} role="presentation">
      <Dialog role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()}>
        <Head>
          <h3>{title}</h3>
        </Head>

        <Close aria-label="close" onClick={onClose}>&times;</Close>

        {children && <Body>{children}</Body>}

        {footer && <Foot>{footer}</Foot>}
      </Dialog>
    </Backdrop>
  );
}
