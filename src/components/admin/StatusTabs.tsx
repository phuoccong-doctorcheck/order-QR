import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OrderStatus } from "@/api/mockApi";

export type StatusFilter = "ALL" | OrderStatus;

interface StatusTabsProps {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
  counts: Record<StatusFilter, number>;
}

const tabs: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "Tất cả" },
  { value: "NEW", label: "Mới" },
  { value: "PREPARING", label: "Đang làm" },
  { value: "DONE", label: "Hoàn tất" },
];

export function StatusTabs({ value, onChange, counts }: StatusTabsProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as StatusFilter)}>
      <TabsList className="w-full grid grid-cols-4">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className="text-xs sm:text-sm">
            {tab.label}
            <span className="ml-1.5 text-xs opacity-70">({counts[tab.value]})</span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
