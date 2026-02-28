import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  prefix?: string;
  suffix?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ prefix, suffix, className = "", ...props }, ref) => {
    if (prefix || suffix) {
      return (
        <div className="flex rounded-lg border border-slate-300 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
          {prefix && (
            <span className="px-3 py-2.5 bg-slate-50 border-r border-slate-300 text-sm text-slate-500 flex items-center font-medium">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            className={`flex-1 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none bg-white ${className}`}
            {...props}
          />
          {suffix && (
            <span className="px-3 py-2.5 bg-slate-50 border-l border-slate-300 text-sm text-slate-500 flex items-center font-medium">
              {suffix}
            </span>
          )}
        </div>
      );
    }

    return (
      <input
        ref={ref}
        className={`w-full px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 bg-white border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${className}`}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
