"use client";
import { useEffect, useRef } from "react";
import classes from "./info-modal.module.css";

export default function InfoModal({ isOpen, children }) {
  const dialog = useRef();

  useEffect(() => {
    if (isOpen) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [isOpen]);

  return (
    <dialog ref={dialog} className={classes.modal}>
      {children}
    </dialog>
  );
}
