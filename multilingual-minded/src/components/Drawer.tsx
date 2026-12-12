import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
export function Drawer({
  title,
  onClose,
  children,
  wide = false,
  fullscreen = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
  fullscreen?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const dialog = ref.current!;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    (dialog.querySelector("[data-drawer-close]") as HTMLElement)?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = old;
      if (previous?.isConnected && previous !== document.body) previous.focus();
      else document.getElementById("main")?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`drawer-dialog ${wide ? "wide" : ""} ${fullscreen ? "fullscreen" : ""}`}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close.current();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close.current();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close.current();
        }
        if (e.key === "Tab") {
          const list = Array.from(
            ref.current!.querySelectorAll<HTMLElement>(
              'button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]',
            ),
          ).filter((el) => !el.closest("[hidden]"));
          const first = list[0],
            last = list[list.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }}
    >
      <div className="drawer-surface">
        <span className="drag-handle" aria-hidden="true" />
        <div className="drawer-top">
          <span>{title}</span>
          <Button
            data-drawer-close
            size="icon"
            variant="ghost"
            aria-label={`Close ${title}`}
            onClick={onClose}
          >
            <X size={20} />
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
