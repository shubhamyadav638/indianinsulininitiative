"use client";

import React, { useState } from "react";
import NavLink from "../atoms/NavLink";
import ChevronDownIcon from "../atoms/ChevronDownIcon";
import Submenu, { SubmenuItem } from "./Submenu";

export interface MenuItemProps {
  label: string;
  href?: string;
  submenu?: SubmenuItem[];
}

const MenuItem: React.FC<MenuItemProps> = ({ label, href = "#", submenu }) => {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    if (submenu) setOpen((v) => !v);
  };

  return (
    <div className="relative">
      <button
        className="flex items-center gap-1 px-3 py-2 text-sm text-gray-700 hover:text-blue-600"
        onClick={toggle}
        aria-haspopup={submenu ? "menu" : undefined}
        aria-expanded={open}
      >
        {label}
        {submenu && <ChevronDownIcon />}
      </button>

      {submenu && <Submenu items={submenu} visible={open} />}
    </div>
  );
};

export default MenuItem;
