import React from "react";
import ReactDOM from "react-dom";
import "../styles/Modal.css";

type ModalProps = {
  children: React.ReactNode;
};

function Modal({ children }: ModalProps) {
  return ReactDOM.createPortal(
    <div className="ModalBackground">{children}</div>,
    document.getElementById("modal")!,
  );
}

export { Modal };
