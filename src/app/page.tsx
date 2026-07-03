"use client";

import dynamic from "next/dynamic";

const MikeWorld = dynamic(() => import("@/components/layout/MikeWorld"), {
  ssr: false,
});

export default function Home() {
  return <MikeWorld />;
}
