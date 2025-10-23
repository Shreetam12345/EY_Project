import React from "react";
import { Link } from "react-router-dom";

const Header = () => (
  <header className="flex justify-between items-center p-4 bg-gray-900 text-white">
    <h1 className="text-xl font-bold">AI Data Verification Portal</h1>
    <nav>
      <Link to="/" className="px-3 hover:text-gray-300">Home</Link>
      <Link to="/agent" className="px-3 hover:text-gray-300">AI Agent</Link>
      <Link to="/result" className="px-3 hover:text-gray-300">Results</Link>
    </nav>
  </header>
);

export default Header;
