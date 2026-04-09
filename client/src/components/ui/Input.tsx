import {
  forwardRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-surface-300"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            "w-full rounded-xl border bg-surface-900/50 px-4 py-3 text-white placeholder-surface-700 outline-none transition-all duration-200",
            "focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
            error ? "border-red-500" : "border-surface-700",
            className,
          )}
          {...props}
        />
        {error && <p className="text-sm text-red-400 mt-1">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-surface-300"
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          className={clsx(
            "w-full rounded-xl border bg-surface-900/50 px-4 py-3 text-white placeholder-surface-700 outline-none transition-all duration-200 resize-none",
            "focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
            error ? "border-red-500" : "border-surface-700",
            className,
          )}
          rows={4}
          {...props}
        />
        {error && <p className="text-sm text-red-400 mt-1">{error}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

interface SelectProps extends InputHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className, id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-surface-300"
        >
          {label}
        </label>
        <select
          ref={ref}
          id={inputId}
          className={clsx(
            "w-full rounded-xl border bg-surface-900/50 px-4 py-3 text-white outline-none transition-all duration-200 appearance-none",
            "focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
            error ? "border-red-500" : "border-surface-700",
            className,
          )}
          {...props}
        >
          <option value="">Select an option</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-sm text-red-400 mt-1">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";
