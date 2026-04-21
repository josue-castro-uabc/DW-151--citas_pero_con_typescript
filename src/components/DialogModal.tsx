import { type MouseEvent, useEffect, useRef } from "react";


const isClickInsideRectangle = (e: MouseEvent, element: HTMLElement) => {
  const r = element.getBoundingClientRect();

  return (
    e.clientX > r.left &&
    e.clientX < r.right &&
    e.clientY > r.top &&
    e.clientY < r.bottom
  );
};

type Props = {
  title: string;
  isOpened: boolean;
  onProceed: () => void;
  onClose: () => void;
  children: React.ReactNode;
};

const DialogModal = ({
  title,
  isOpened,
  onProceed,
  onClose,
  children,
}: Props) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isOpened) {
      ref.current?.showModal();
    //   document.body.classList.add("modal-open"); // prevent bg scroll
      document.body.style.overflow = "hidden"; // Forma más limpia que classList si no tienes el CSS
    } else {
      ref.current?.close();
    //   document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
    }

    return () => {
        document.body.style.overflow = "";
    };

  }, [isOpened]);

  const proceedAndClose = () => {
    onProceed();
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={(e) => 
        ref.current && !isClickInsideRectangle(e, ref.current) && onClose()
      }
      // Clases de Tailwind para reemplazar Styled Components
      // backdrop:bg-black/30 es el equivalente a tu ::backdrop
      className="w-[400px] rounded-lg border border-gray-400 p-6 backdrop:bg-black/30 backdrop:backdrop-blur-sm"
    >
      <h3 className="text-xl font-bold mb-4">{title}</h3>

      <div className="mb-6">
        {children}
      </div>

      <div className="flex gap-5 justify-end">
        <button 
          onClick={onClose}
          className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition-colors"
        >
          {/* Close */}
          Cerrar
        </button>
        <button 
          onClick={proceedAndClose}
          // className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition-colors"
        >
          {/* Proceed */}
          Eliminar
        </button>
      </div>
    </dialog>
  );
};

export default DialogModal;