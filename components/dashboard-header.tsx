"use client";

import Link from "next/link";
import { Droplets, Menu, TreePalm, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
interface DashboardHeaderProps {
  title: string;
  backHref?: string;
}

export function DashboardHeader({
  title,
  backHref = "/",
}: DashboardHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-border bg-white sticky top-0 z-50 ">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href={backHref} className="flex items-center gap-2">
            <div className="w-[90px] h-[20px] rounded-full  flex items-center justify-center">
             <Image src="/logo2.png" alt="Rejo beer logo" width={100} height={200} />

            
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

        {/* <nav className="hidden md:flex items-center gap-4 text-sm">
          <Link
            href="/urban"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Urban
          </Link>
           <Link
            href="/ngo"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            NGO
          </Link> 
           <Link
            href="/government"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Government
          </Link> 
        </nav> */}
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-2">
          <Link
            href="/urban"
            className="py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Urban Dashboard
          </Link>
          <Link
            href="/ngo"
            className="py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            NGO Dashboard
          </Link>
          <Link
            href="/government"
            className="py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Government Dashboard
          </Link>
        </nav>
      )}
    </header>
  );
}
