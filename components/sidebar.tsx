"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Menu,
  Home,
  BarChart,
  LogOut,
  UserIcon,
  TreePalmIcon,
  Contact2Icon,
  HeartHandshake,
  AlertCircleIcon,
  File,
} from "lucide-react";
import { usePathname } from "next/navigation";

import { useRouter } from "next/navigation";
type Role = "government" | "ngo";

export const MENU_BY_ROLE: Record<Role, any[]> = {
  government: [
    { icon: Home, label: "Dashboard", href: "/government" },
    { icon: TreePalmIcon, label: "Plants", href: "/trees-gov" },
    { icon: UserIcon, label: "Stakeholders", href: "/stakeholders" },
    { icon: BarChart, label: "Reports", href: "/reports-gov" },
    { icon: AlertCircleIcon, label: "Alter", href: "/alter " },
    { icon: HeartHandshake, label: "Donators", href: "/donate" },
    { icon: File, label: "Projects", href: "/projects-gov" },
    { icon: Contact2Icon, label: "Contact", href: "/contact" },
  ],
  ngo: [
    { icon: Home, label: "Dashboard", href: "/ngo" },
    { icon: TreePalmIcon, label: "Plants", href: "/trees" },
    { icon: File, label: "Projects", href: "/projects" },
    { icon: BarChart, label: "Reports", href: "/reports" },
  ],
};

export function Sidebar({ role }: { role: Role }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = MENU_BY_ROLE[role];
  const handleLogout = () => {
    router.push("/");
  };
  const SidebarContent = () => (
    <div className="flex h-full flex-col ">
      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 mt-12">
        <nav className="grid px-4 text-sm font-medium">
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href;

            return (
              <Button
                key={index}
                variant="ghost"
                className={`justify-start gap-3 px-3 py-6 mb-1 
        hover:bg-[#2B7C3A] hover:text-white
        ${isActive ? "bg-[#2B7C3A] text-white" : ""}`}
                asChild
              >
                <a href={item.href}>
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </a>
              </Button>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="border-t p-4">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 hover:bg-[#2B7C3A] hover:text-white"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden fixed top-4 left-4 z-40"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64 ">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Desktop */}
      <aside className="hidden md:flex h-screen w-64 flex-col border-r bg-background fixed left-0 top-0 z-30">
        <SidebarContent />
      </aside>
    </>
  );
}
