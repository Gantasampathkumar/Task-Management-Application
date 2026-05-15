import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  ...props
}) => {
  const base = 'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-60';
  const variants = {
    primary: 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm hover:shadow-lg',
    secondary: 'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
    danger: 'bg-rose-600 text-white hover:bg-rose-700',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700',
    outline: 'border border-slate-300 bg-transparent text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
  };
  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-5 text-base',
    icon: 'h-10 w-10 p-0',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </motion.button>
  );
};

export const Input = React.forwardRef(({ label, error, helperText, ...props }, ref) => (
  <label className="block w-full">
    {label && <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>}
    <input ref={ref} className={`input-field ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''}`} {...props} />
    {error && <span className="mt-1 block text-sm text-rose-600">{error}</span>}
    {helperText && <span className="mt-1 block text-sm text-slate-500">{helperText}</span>}
  </label>
));

Input.displayName = 'Input';

export const Select = React.forwardRef(({ label, error, options = [], ...props }, ref) => (
  <label className="block w-full">
    {label && <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>}
    <select ref={ref} className={`input-field ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''}`} {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
    {error && <span className="mt-1 block text-sm text-rose-600">{error}</span>}
  </label>
));

Select.displayName = 'Select';

export const Textarea = React.forwardRef(({ label, error, helperText, ...props }, ref) => (
  <label className="block w-full">
    {label && <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>}
    <textarea ref={ref} className={`input-field min-h-28 resize-y ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''}`} {...props} />
    {error && <span className="mt-1 block text-sm text-rose-600">{error}</span>}
    {helperText && <span className="mt-1 block text-sm text-slate-500">{helperText}</span>}
  </label>
));

Textarea.displayName = 'Textarea';

export const Badge = ({ children, variant = 'default', className = '', ...props }) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    primary: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200',
    success: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
    danger: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200',
    warning: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200',
  };
  return <span className={`badge ${variants[variant]} ${className}`} {...props}>{children}</span>;
};

export const Card = ({ children, className = '', ...props }) => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={`card ${className}`} {...props}>
    {children}
  </motion.div>
);

export const Skeleton = ({ className = '' }) => <div className={`animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800 ${className}`} />;

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'h-4 w-4', md: 'h-8 w-8', lg: 'h-12 w-12' };
  return <span className={`loading-spinner ${sizes[size]} ${className}`} />;
};

export const Modal = ({ isOpen, onClose, title, children, footer }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        {title && (
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <h2 className="text-lg font-bold">{title}</h2>
            <button aria-label="Close modal" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
              <X size={18} />
            </button>
          </div>
        )}
        <div className="px-5 py-4">{children}</div>
        {footer && <div className="border-t border-slate-200 px-5 py-4 dark:border-slate-800">{footer}</div>}
      </motion.div>
    </div>
  );
};

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, loading }) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    footer={(
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="danger" loading={loading} onClick={onConfirm}>Delete</Button>
      </div>
    )}
  >
    <p className="text-sm text-slate-600 dark:text-slate-300">{message}</p>
  </Modal>
);
