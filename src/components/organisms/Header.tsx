"use client";
import React from "react";
import Logo from "../atoms/Logo";
import NavLink from "../atoms/NavLink";

const Header = () => {
  return (
    <header className="max-w-7xl px-6 py-3 flex items-center justify-between mx-auto">
      <Logo src="/indianinsulininitiative-logo.png" alt="My Company Logo" width={131} height={60} />

      <nav className="flex items-center gap-6 relative">
        <NavLink href="/" label="Myth & Facts" />
        <NavLink href="/" label="Managing Diabetes" />
        <NavLink href="/" label="Expert Advice" />
        <NavLink href="/" label="Healthy Living" />

        {/* <MenuItem
          label="Services"
          submenu={[
            { label: "Consulting", href: "/consulting" },
            { label: "Development", href: "/development" },
            { label: "Training", href: "/training" },
          ]}
        />

        <MenuItem
          label="Products"
          submenu={[
            { label: "Product A", href: "/product-a" },
            { label: "Product B", href: "/product-b" },
          ]}
        />

        <NavLink href="/contact" label="Contact" /> */}
      </nav>
    </header>
  );
};

export default Header;
