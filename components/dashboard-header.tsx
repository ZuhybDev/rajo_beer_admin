"use client";

import Link from "next/link";
import { Droplets, Menu, TreePalm, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
import { MENU_BY_ROLE } from "./sidebar";
import { Role } from "@/lib/useRoleFromPath";
import { usePathname } from "next/navigation";

interface DashboardHeaderProps {
  title: string;
  backHref?: string;
}

export function DashboardHeader(
  { title, backHref = "/" }: DashboardHeaderProps,
  role?: { role: Role }
) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = MENU_BY_ROLE[role?.role || "government"];
  const pathname = usePathname();

  return (
    <header className="border-b border-border bg-white sticky top-0 z-50 ">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href={backHref} className="flex items-center gap-2">
            <div className="w-[90px] h-[20px] rounded-full  flex items-center justify-center">
              <Image
                src="/logo2.png"
                alt="Rejo beer logo"
                width={100}
                height={200}
              />
            </div>
            <span className="font-semibold hidden  text-lg sm:inline">
              RAJO BEER
            </span>
          </Link>
          <span className="text-muted-foreground hidden sm:inline">|</span>
          <h1 className="font-medium text-sm sm:text-base">{title}</h1>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </Button>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-2">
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
      )}
    </header>
  );
}
