"use client";

import React, { useEffect, useState } from "react";
import { Box } from "@chakra-ui/react";
import { ShortageListCard } from "@/components/ui/ShortageListCard";

export default function StickyShortagePanelPage() {
  const [stickyTopPx, setStickyTopPx] = useState<number>(128);

  useEffect(() => {
    const SPACING = 16;
    const headerEl = document.querySelector<HTMLElement>(".app-header");
    const update = () => {
      const height = headerEl?.getBoundingClientRect().height ?? 0;
      setStickyTopPx(Math.max(0, Math.round(height + SPACING)));
    };
    update();
    const ro = headerEl ? new ResizeObserver(update) : null;
    if (headerEl && ro) ro.observe(headerEl);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      ro?.disconnect();
    };
  }, []);

  return (
    <Box as='main' px={{ base: 4, md: 8 }} py={6}>
      <Box
        display={{ base: "block", md: "grid" }}
        gridTemplateColumns={{ md: "1fr 340px" }}
        gap={{ md: 8 }}
      >
        <Box />
        <Box
          position={{ md: "sticky" }}
          top={{ md: stickyTopPx }}
          alignSelf='start'
        >
          <ShortageListCard />
        </Box>
      </Box>
    </Box>
  );
}
