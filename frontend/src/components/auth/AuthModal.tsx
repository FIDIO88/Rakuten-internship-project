"use client";

import React from "react";
import { useAuth } from "@/providers/AuthProvider";
import { AuthCard } from "@/components/ui/AuthCard";

export function AuthModal() {
  const { showAuthModal } = useAuth();

  if (!showAuthModal) return null;
  return (
    <div className='fixed inset-0 z-[1000] flex items-center justify-center bg-black/35'>
      <div className='max-h-[90vh] min-h-[460px] w-[420px] overflow-auto rounded-xl bg-[var(--chakra-colors-chakra-body-bg,_#fff)] p-4 text-[var(--chakra-colors-chakra-body-text,_#111)] shadow-2xl'>
        <AuthCard />
      </div>
    </div>
  );
}
