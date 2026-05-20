"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle, Info, X } from "lucide-react";

type Variant = "success" | "error" | "info";

const config: Record<
  Variant,
  { alertClass: string; Icon: typeof CheckCircle }
> = {
  success: { alertClass: "alert-success", Icon: CheckCircle },
  error: { alertClass: "alert-error", Icon: AlertCircle },
  info: { alertClass: "alert-info", Icon: Info },
};

type FeedbackAlertProps = {
  variant: Variant;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
};

export default function FeedbackAlert({
  variant,
  message,
  dismissible = true,
  onDismiss,
}: FeedbackAlertProps) {
  const [visible, setVisible] = useState(true);
  const { alertClass, Icon } = config[variant];

  const handleDismiss = () => {
    setVisible(false);
    onDismiss?.();
  };

  if (!visible) return null;

  return (
    <div role="alert" className={`alert ${alertClass} shadow-sm animate-fade-in-up`}>
      <Icon className="size-5 shrink-0" aria-hidden />
      <span className="text-sm flex-1">{message}</span>
      {dismissible && (
        <button
          type="button"
          className="btn btn-ghost btn-xs btn-circle"
          onClick={handleDismiss}
          aria-label="Dismiss message"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
