import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Panel Kelola Data | P3MI",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UpdateDataLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
