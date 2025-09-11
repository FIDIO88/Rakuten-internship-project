"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/providers/AuthProvider";
import { AuthCard } from "@/components/ui/AuthCard";
import { Toaster } from "@/components/ui/toaster";

export function AuthModal() {
  const { showAuthModal } = useAuth();

  // 枠外クリック時は何もしない
  const handleBackgroundClick = () => {
    // モーダルを閉じない
  };

  return (
    <>
      <AnimatePresence>
        {showAuthModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className='fixed inset-0 z-[1000] flex items-center justify-center'
            style={{
              background: "rgba(0, 0, 0, 0.4)",
              backdropFilter: "blur(8px)",
            }}
            onClick={handleBackgroundClick}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className='max-h-[90vh] min-h-[600px] w-[600px] overflow-hidden rounded-2xl bg-white shadow-2xl'
              onClick={(e) => e.stopPropagation()}
              style={{
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              }}
            >
              <AuthCard />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster />
    </>
  );
}
