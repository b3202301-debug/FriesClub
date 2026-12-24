import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg flex items-center gap-2 whitespace-nowrap max-w-[90vw]"
    >
      <Icon name="check_circle" filled className="text-[18px] text-light-secondary-container" />
      <span className="text-label-md truncate">{toast.text}</span>
    </div>
  );
}
