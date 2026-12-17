import type { ExplorerItem } from "@/constants/services";
import { servicesCopy } from "@/constants/services";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./Services.module.css";

interface ServiceListItemProps {
  item: ExplorerItem;
  optionId: string;
  active: boolean;
  onSelect: (item: ExplorerItem) => void;
}

export function ServiceListItem({
  item,
  optionId,
  active,
  onSelect,
}: ServiceListItemProps) {
  return (
    <button
      type="button"
      id={optionId}
      role="option"
      aria-selected={active}
      tabIndex={-1}
      className={styles.listItem}
      onClick={() => onSelect(item)}
    >
      <ServiceIcon icon={item.icon} accent={item.accent} />
      <span className={styles.itemTitle}>{item.title}</span>
      <span className={styles.itemKind}>{servicesCopy.kinds[item.kind]}</span>
    </button>
  );
}
