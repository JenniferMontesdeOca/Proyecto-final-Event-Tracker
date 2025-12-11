import React from "react";

interface GenericListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

export function GenericList<T>({ items, renderItem }: GenericListProps<T>) {
  return (
    <ul style={{ padding: 0, listStyle: "none" }}>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
