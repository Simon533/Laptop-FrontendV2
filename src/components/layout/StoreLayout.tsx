import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { CartDrawer } from "../cart/CartDrawer";

interface StoreLayoutProps {
  children: ReactNode;
  search?: string;
  onSearchChange?: (value: string) => void;
}

export function StoreLayout({
  children,
  search,
  onSearchChange,
}: StoreLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar search={search} onSearchChange={onSearchChange} />
      {children}
      <CartDrawer />
    </div>
  );
}