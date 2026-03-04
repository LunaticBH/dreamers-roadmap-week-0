"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Button from "@/app/components/Button";
import NavBar from "@/app/components/NavBar";
import { useAuth } from "@/app/hooks/useAuth";

export default function Home() {
  const router = useRouter();
  const { isLoggedIn, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, isLoading, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isLoggedIn) {
    return null;
  }

  const scholarships = [
    { id: 1, name: "DREAM Excellence Scholarship" },
    { id: 2, name: "Tech for Social Good Fellowship" },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <NavBar />
      {/* Header */}
      <header>
        <div className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center">
            <h1 className="text-4xl font-semibold mb-1">
              Welcome to the <span className="text-(--primary)">DREAMers Roadmap</span>
            </h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-8">
        {/* Section Header with Add Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Scholarships</h2>
          <Button variant="primary">
            + Add Scholarship
          </Button>
        </div>

        {/* Scholarships Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Scholarship Name
                </th>
              </tr>
            </thead>
            <tbody>
              {scholarships.map((scholarship, index) => (
                <tr
                  key={scholarship.id}
                  className={`border-b border-gray-200 hover:bg-gray-50 transition ${
                    index === scholarships.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td className="px-6 py-4 text-gray-800">
                    {scholarship.name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">
              Total Scholarships
            </p>
            <p className="text-3xl font-bold text-primary">
              {scholarships.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">
              Active Programs
            </p>
            <p className="text-3xl font-bold text-secondary">2</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">
              Total Recipients
            </p>
            <p className="text-3xl font-bold text-gray-800">0</p>
          </div>
        </div>
      </div>
    </main>
  );
}
