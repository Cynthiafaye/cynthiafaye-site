import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Admin | Cynthia Faye', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
