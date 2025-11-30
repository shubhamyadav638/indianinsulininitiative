import React from "react";
import Link from "next/link";

export interface SubmenuItem {
  label: string;
  href: string;
}

export interface SubmenuProps {
  items: SubmenuItem[];
  visible: boolean;
}

const Submenu: React.FC<SubmenuProps> = ({ items, visible }) => {
  if (!visible) return null;

  return (
    <div
      className="absolute bg-white shadow-lg border mt-2 py-2 rounded w-48 z-50"
      role="menu"
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          role="menuitem"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
};

export default Submenu;
