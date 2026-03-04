'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Brain, Settings, LayoutDashboard, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, description: 'Overview & recent activity' },
  { href: '/document-editor', label: 'Document Editor', icon: FileText, description: 'Upload & batch edit documents' },
  { href: '/resume-optimizer', label: 'Resume Optimizer', icon: Brain, description: 'ATS optimization & JD matching' },
  { href: '/starting-window', label: 'Preferences', icon: Settings, description: 'Formatting & style settings' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-gray-50 border-r border-gray-200 p-4">
      <nav className="space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group',
                isActive
                  ? 'bg-blue-50 text-blue-700 border border-blue-100'
                  : 'text-gray-700 hover:bg-white hover:shadow-sm border border-transparent'
              )}
            >
              <Icon className={cn('h-5 w-5 flex-shrink-0', isActive ? 'text-blue-600' : 'text-gray-400')} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.label}</p>
                <p className="text-xs text-gray-400 truncate">{item.description}</p>
              </div>
              <ChevronRight className={cn('h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity', isActive && 'opacity-100')} />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
