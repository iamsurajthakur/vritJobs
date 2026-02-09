import { useEffect } from "react";

const Modal = ({ isOpen, onClose, children, maxWidth = "max-w-3xl" }) => {

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={`relative bg-white rounded-2xl shadow-xl w-full ${maxWidth} mx-4 animate-scaleIn max-h-[90vh] overflow-y-auto`}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
