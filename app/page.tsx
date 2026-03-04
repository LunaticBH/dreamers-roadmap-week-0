"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/app/hooks/useAuth";
import Button from "@/app/components/Button";
import NavBar from "@/app/components/NavBar";

export default function Home() {
  const router = useRouter();
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const handlePlatformClick = () => {
    if (isLoggedIn) {
      router.push("/home");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-gray-100">
      <NavBar />
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl font-bold text-primary mb-4">
            Welcome to DREAMers Roadmap
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover scholarships and build your path to success with the DREAMers initiative.
          </p>
          <Button 
            variant="primary" 
            onClick={handlePlatformClick}
            // className="px-8 py-3 text-lg"
          >
            {isLoggedIn ? "Go to Dashboard" : "Enter Platform"}
          </Button>
        </div>
      </main>
    </div>
  );
}