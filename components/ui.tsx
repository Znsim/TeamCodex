import type { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes } from "react";

export function PrimaryButton({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-indigo px-5 py-3 font-bold text-white shadow-ambient transition hover:bg-brand-indigo2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    />
  );
}

export function ActionButton({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 font-black text-brand-navy shadow-ambient transition hover:brightness-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    />
  );
}

export function GhostButton({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 font-bold text-brand-navy transition hover:bg-surface-low active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    />
  );
}

export function TextInput({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`focus-ring h-14 w-full rounded-xl border border-transparent bg-surface-low px-4 text-base font-medium text-brand-navy shadow-sm transition placeholder:text-slate-400 focus:border-brand-indigo focus:bg-white ${className}`}
    />
  );
}

export function SelectInput({ className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`focus-ring h-14 w-full rounded-xl border border-transparent bg-surface-low px-4 text-base font-medium text-brand-navy shadow-sm transition focus:border-brand-indigo focus:bg-white ${className}`}
    />
  );
}

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-3 block text-xs font-black uppercase text-slate-500">
      {children}
    </label>
  );
}

export function Panel({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-panel border border-slate-200 bg-white p-6 shadow-ambient ${className}`}
    >
      {children}
    </section>
  );
}
