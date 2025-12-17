"use client"

import { usePathname } from "next/navigation"

export type Role = "government" | "ngo"

// Map each path to a role
const ROLE_BY_PATH: Record<string, Role> = {
  "/trees": "ngo",
  "/reports": "ngo",
  "/projects": "ngo",
  "/trees-gov": "government",
  "/reports-gov": "government",
  "/stakeholders": "government",
  "/contact": "government",
  "/project-gov": "government",
  "/donate": "government",
  "/alter": "government",
  "/government": "government",
  "/ngo": "ngo",
  
}

// Hook to get role based on current path
export function useRoleFromPath(): Role {
  const pathname = usePathname() // gets current URL path
  return ROLE_BY_PATH[pathname] || "government" // default to government
}
