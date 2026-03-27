import React, { useId } from 'react';
/* Input — a reusable text input field used across all forms in the app.*/
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}
export function Input({
  label,
  error,
  icon,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || useId();
  return (
    <div className="w-full">
      {label &&
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-slate-700 mb-1.5">

          {label}
        </label>
      }
      <div className="relative">
        {icon &&
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            {icon}
          </div>
        }
        <input
          id={inputId}
          className={`
            block w-full rounded-lg border border-slate-300 bg-white 
            ${icon ? 'pl-10' : 'pl-3'} pr-3 py-2 text-sm placeholder-slate-400
            focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
            disabled:bg-slate-50 disabled:text-slate-500
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
            transition-colors duration-200
            ${className}
          `}
          {...props} />

      </div>
      {error &&
      <p className="mt-1 text-sm text-red-600 animate-in slide-in-from-top-1 fade-in duration-200">
          {error}
        </p>
      }
    </div>);

}