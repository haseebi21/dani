"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-800">
          Visa & Immigration Services
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          We make your visa process simple, fast, and reliable.  
          Whether you need a student visa, work visa, or travel visa — we’ve got you covered.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-700 text-white rounded-lg shadow hover:bg-blue-800 transition">
          Apply Now
        </button>
      </section>

      {/* Services Section */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-blue-800">Student Visa</h3>
          <p className="mt-2 text-gray-600">
            Guidance for students to study abroad with proper visa documentation and support.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-blue-800">Work Visa</h3>
          <p className="mt-2 text-gray-600">
            Hassle-free processing for professionals seeking international job opportunities.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-blue-800">Travel Visa</h3>
          <p className="mt-2 text-gray-600">
            Easy and fast approvals for tourism and business travel across the globe.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Visa World. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;