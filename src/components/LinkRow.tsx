import { theme } from '../lib/theme';
import type { Contact } from '../lib/types';

interface LinkRowProps {
  item: Contact
}

export function LinkRow({ item }: LinkRowProps) {
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer noopener"
      className="w-full group flex items-center gap-3 rounded-2xl px-5 py-4 font-medium border border-black/5 shadow-md focus:outline-none focus:ring-4 focus:ring-black/10"
      style={{ backgroundColor: theme.base }}
    >
      <span className="p-2 rounded-xl bg-white/40"><Icon className="h-5 w-5" /></span>
      <span className="flex-1 text-left">{item.label}</span>
      {/* <span className="opacity-70 group-hover:opacity-100 transition">↗</span> */}
    </a>
  );
}