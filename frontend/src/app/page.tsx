"use client";
import { Box } from "@chakra-ui/react";
import AuthCard from "@ui/AuthCard";

export default function Home() {
  return (
    <main>
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box>
          <AuthCard />
        </Box>
      </div>
    </main>
  );
}
