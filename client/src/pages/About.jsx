import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 lg:px-20 py-20 transition-colors">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500 dark:from-indigo-300 dark:to-blue-200">
            About Aro Platform
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl leading-relaxed text-gray-700 dark:text-gray-300">
          Aro Platform is a simple practice project created to understand modern
          design concepts like smooth Dark/Light themes, gradients, animations,
          and responsive UI.
          <br />
          <br />
          The goal is to learn how colors, spacing, and components adapt across
          themes — and how you can build beautiful interfaces with Tailwind CSS
          and React.
        </p>

        <div className="mt-10">
          <Link
            to="/"
            className="px-8 py-3 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>

      {/* Background Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 dark:opacity-30 dark:bg-purple-600"></div>

        <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 dark:opacity-30 dark:bg-blue-600"></div>

        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 dark:opacity-30 dark:bg-blue-600"></div>
      </div>
    </section>
  );
};

export default About;
