import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
};

const EmptyState = ({ icon: Icon, title, description, action }: EmptyStateProps) => (
  <div className="soft-card flex flex-col items-center justify-center gap-5 px-6 py-14 text-center sm:px-10">
    <div className="flex h-18 w-18 items-center justify-center rounded-[28px] bg-[rgba(176,108,93,0.12)] text-[var(--brand-deep)]">
      <Icon className="h-8 w-8" />
    </div>
    <div className="space-y-2">
      <h2 className="font-display text-3xl text-stone-900">{title}</h2>
      <p className="mx-auto max-w-xl text-sm leading-7 text-stone-600 sm:text-base">{description}</p>
    </div>
    {action ? <div>{action}</div> : null}
  </div>
);

export default EmptyState;
