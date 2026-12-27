import { CheckIcon } from './Icons';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  return (
    <div
      role="status"
      aria-atomic="true"
      className="fixed right-4 bottom-4 left-4 z-20 sm:right-6 sm:bottom-6 sm:left-auto pointer-events-none"
    >
      {message && (
        <div className="pointer-events-auto flex items-center justify-between gap-4 rounded-xl bg-plum p-3 pl-4 text-sm font-semibold text-white shadow-lg">
          <div className="flex items-center gap-2.5">
            <CheckIcon size={18} className="shrink-0 text-wash" />
            <span>{message}</span>
          </div>
          <a
            href="#/shop/bag"
            onClick={onDismiss}
            className="shrink-0 pr-1 underline underline-offset-4 hover:text-wash transition-colors"
          >
            View bag
          </a>
        </div>
      )}
    </div>
  );
}
