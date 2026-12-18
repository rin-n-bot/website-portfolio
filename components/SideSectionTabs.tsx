"use client";

export type SideTabId = "services" | "journey" | "skills";

const SIDE_TABS: { id: SideTabId; label: string }[] = [
  { id: "services", label: "Services" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
];

export default function SideSectionTabs({
  activeTab,
  onSelect,
}: {
  activeTab: SideTabId | null;
  onSelect: (tab: SideTabId | null) => void;
}) {
  return (
    <nav
      aria-label="Section switcher"
      className="flex flex-col items-start gap-2.5 tracking-[-0.015em]"
    >
      {SIDE_TABS.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelect(isActive ? null : tab.id)}
            className={`group inline-flex cursor-pointer items-center gap-2.5 text-left text-sm font-bold transition-colors duration-200 focus:outline-none ${
              isActive ? "text-ink" : "text-faint hover:text-mute"
            }`}
          >
            <span>{tab.label}</span>
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full bg-ink transition-all duration-200 ${
                isActive
                  ? "scale-100 opacity-100"
                  : "scale-50 opacity-0 group-hover:opacity-40"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}