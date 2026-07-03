"use client";

import { cn } from "@/lib/utils";
import { FileText } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-8 px-4 text-center",
        className
      )}
    >
      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center mb-3">
        {icon || <FileText className="w-5 h-5 text-gray-300" />}
      </div>
      <p className="text-sm font-medium text-gray-400 mb-1">{title}</p>
      {description && (
        <p className="text-xs text-gray-300 max-w-[200px]">{description}</p>
      )}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
