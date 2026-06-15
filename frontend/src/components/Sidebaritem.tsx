import type { ReactNode } from "react";

interface SidebarItemProps {
  icon: ReactNode;
  text: string;
}

export function SidebarItem({
  icon,
  text,
}: SidebarItemProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-gray-100">
      {icon}
      <span>{text}</span>
    </div>
  );
}