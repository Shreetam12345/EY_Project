import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const WelcomePage = () => (
  <>
    <Header />
    <main className="text-center p-10">
      <h2 className="text-3xl font-bold mb-4">Welcome to AI Data Verifier</h2>
      <p className="text-lg mb-6">
        Upload your business data, and our AI agents will validate, enrich, and assess its quality.
      </p>
      <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg">
        Get Started
      </Link>
    </main>
    <Footer />
  </>
);

export default WelcomePage;
