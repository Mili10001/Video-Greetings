"use client";

import { Logo } from "./Logo";
import React, { useState, useEffect } from "react";

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear ?? new Date().getFullYear()} Video Greeting. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
