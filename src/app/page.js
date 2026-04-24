"use client"

import { useSession } from "@/lib/auth-client";
import { Spinner } from "@heroui/react";

export default function Home() {
  const { data, isPending } = useSession();

  if (isPending) {
    return <div className="h-screen flex items-center justify-center">
      <Spinner />
    </div>
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="font-bold text-3xl">Better AUTH</h1>
      {
        data?.user?.name && <h1 className="font-bold">Welcome back {data?.user?.name}!</h1>
      }
    </div>
  );
}
