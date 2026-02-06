import React from "react";
import Navbar from "../utility/Navbar";
import Hero from "../utility/Hero";
import About from "../utility/About";
import Skills from "../utility/Skills";
import Projects from "../utility/Projects";

const Clients = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar - sticky on all devices */}
      <Navbar />

      {/* Main Content Container */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}

        <About />

        {/* Skills Section */}

        <Skills />

        {/* Projects Section */}
        <Projects />
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Your Name. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Clients;
