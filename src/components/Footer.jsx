import React from "react";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-6 mt-10 text-center">
      <p>© {new Date().getFullYear()} JobBoard. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
