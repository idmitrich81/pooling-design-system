type TabItem = {
  label: string;
  active?: boolean;
  disabled?: boolean;
};

type TabsProps = {
  items: TabItem[];
};

export function Tabs({ items }: TabsProps) {
  return (
    <div className="ds-tabs" role="tablist" aria-label="Tabs">
      {items.map((item) => (
        <button
          key={item.label}
          className={`ds-tab ${item.active ? "ds-tab--active" : ""}`.trim()}
          disabled={item.disabled}
          type="button"
          role="tab"
          aria-selected={item.active}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export type { TabItem };
