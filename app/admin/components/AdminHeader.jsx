"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { LogOut, Home } from "lucide-react";
import Link from "next/link";

export default function AdminHeader() {
  return (
    <header className="border-b border-gray-700 bg-gray-800 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-100">Admin Panel</h1>
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-gray-300 hover:bg-gray-700">
              <Home className="h-4 w-4" />
              View Store
            </Button>
          </Link>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="border-gray-600 text-gray-300 hover:bg-gray-700"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}
