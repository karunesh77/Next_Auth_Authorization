"use client";

import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";
export default function DashBoardComponent() {
  const session = useSession();
  const handleLogout = () => {
    // Add logout logic here
    alert("Logged out successfully!");
    signOut({
      callbackUrl: "/",
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {session.data?.user?.username}
          </h2>
          <p className="text-gray-600">Here's your account information</p>
        </div>

        {/* User Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center mb-8">
            <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {/* Display the first letter of the username within the circle */}
              {session?.data?.user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="ml-6">
              <h3 className="text-2xl font-bold text-gray-800">User Profile</h3>
              <p className="text-gray-600">View your account details</p>
            </div>
          </div>

          {/* User Information */}
          <div className="space-y-6">
            {/* Username */}
            <div className="border-b border-gray-200 pb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <p className="text-lg text-gray-800">
                {session?.data?.user?.username}
              </p>
            </div>

            {/* Email */}
            <div className="border-b border-gray-200 pb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <p className="text-lg text-gray-800">
                {session?.data?.user?.email}
              </p>
            </div>

            
          </div>
        </div>
      </main>
    </div>
  );
}
