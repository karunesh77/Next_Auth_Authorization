"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BlinkBlur } from "react-loading-indicators";
import { toast } from "react-toastify";

export default function RegisterComponent() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loader, setLoader] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    setLoader(true);
    console.log("Form submitted:", formData);
    // Add your registration logic here
    try {
      const data = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await data.json();
      console.log("Registration response from backend:", result);

      if (result?.status === 200) {
        alert("Registration successful!");
        router.push("/");
        setLoader(false);
        toast.success("Registration successful!");
      } else {
        setError(result.message);
        toast.error("User already exists!");
        setLoader(false);
        router.push("/register");
      }
    } catch (error) {
      setError(
        "An error occurred during registration. Please try again later."
      );

      console.log("Registration error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Create Account
        </h2>
        <p className="text-gray-600 text-center mb-8">Sign up to get started</p>

        {error && <p className="text-red-600 text-center mb-4 ">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              placeholder="Enter your password"
            />
          </div>

          {loader ? (
            <div className="">
              <BlinkBlur
                color="#32cd32"
                speedPlus={3}
                size="small"
                text=""
                textColor="blue"
              />
            </div>
          ) : (
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition duration-200"
            >
              signUp
            </button>
          )}
        </form>

        <p className="text-center text-gray-600 mt-6 text-sm">
          Already have an account?{" "}
          <a
            href="/"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
