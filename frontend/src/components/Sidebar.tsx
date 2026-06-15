import {
  HashtagIcon,
  LinkIcon,
  DocumentTextIcon,
  PlayCircleIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

import { SidebarItem } from "./Sidebaritem";

export function Sidebar() {
  return (
    <div className="fixed left-0 top-0 h-screen w-64 border-r bg-white">
      {/* Logo Section */}
      <div className="flex items-center gap-2 p-4">
        <div className="text-indigo-600 text-3xl font-bold">
          🧠
        </div>

        <h1 className="text-2xl font-bold text-gray-800">
          Second Brain
        </h1>
      </div>

      {/* Menu Items */}
      <div className="mt-8 px-2">
        <SidebarItem
          icon={<ChatBubbleLeftRightIcon className="size-5" />}
          text="Tweets"
        />

        <SidebarItem
          icon={<PlayCircleIcon className="size-5" />}
          text="Videos"
        />

        <SidebarItem
          icon={<DocumentTextIcon className="size-5" />}
          text="Documents"
        />

        <SidebarItem
          icon={<LinkIcon className="size-5" />}
          text="Links"
        />

        <SidebarItem
          icon={<HashtagIcon className="size-5" />}
          text="Tags"
        />
      </div>
    </div>
  );
}