"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/app/components/Button";
import { useAuth } from "@/app/hooks/useAuth";

export default function Navbar() {
  const router = useRouter();
  const { isLoggedIn, logout } = useAuth();

  const handleAuthClick = () => {
    if (isLoggedIn) {
      logout();
      router.push("/login");
    } else {
      router.push("/login");
    }
  };

  return (
    <nav className="bg-primary mb-4 text-(--primary) p-4 shadow-lg">
      <div className="max-w-8xl mx-auto flex justify-between items-center">
        <Link href={isLoggedIn ? "/home" : "/"} className="text-2xl font-bold text-(--primary)">
          DREAMers Roadmap
        </Link>
        <div className="flex gap-4">
          <Button variant="primary" onClick={handleAuthClick}>
            {isLoggedIn ? "Logout" : "Login"}
          </Button>
        </div>
      </div>
    </nav>
  );
}
