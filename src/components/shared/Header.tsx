"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserNav } from "./UserNav";
import { Logo } from "./Logo";
import { useUser } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";

export function Header({ isAdmin = false }: { isAdmin?: boolean }) {
  const { user, loading } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          {loading ? (
            <Skeleton className="h-9 w-9 rounded-full" />
          ) : user ? (
            <UserNav isAdmin={isAdmin} />
          ) : (
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
