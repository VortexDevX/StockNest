import { CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;

  const type = toast.type || 'success';
  const Icon =
    type === 'error'
      ? AlertCircle
      : type === 'warning'
      ? AlertTriangle
      : type === 'info'
      ? Info
      : CheckCircle2;

  return (
    <div className={`toast ${type}`} role="status" aria-live="polite">
      <Icon className="toast-icon" size={18} strokeWidth={2.2} />
      <span className="toast-message">{toast.message}</span>
    </div>
  );
}
