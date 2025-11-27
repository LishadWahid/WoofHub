import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-yellow-100 text-amber-900 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Section 1 — About / Logo */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-2xl font-bold">WoofHub 🐾</h3>
          <p className="text-gray-700 text-sm">
            The best place for dog lovers. Premium products, joyful deals, and trusted sellers.
          </p>
        </div>

        {/* Section 2 — Quick Links */}
        <div className="flex flex-col space-y-2">
          <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
          <Link href="/" className="hover:text-amber-800 transition-colors">Home</Link>
          <Link href="/products" className="hover:text-amber-800 transition-colors">Products</Link>
          <Link href="/about" className="hover:text-amber-800 transition-colors">About Us</Link>
          <Link href="/contact" className="hover:text-amber-800 transition-colors">Contact</Link>
        </div>

        {/* Section 3 — Social & Newsletter */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-semibold text-lg mb-2">Follow Us</h4>
          <div className="flex space-x-4 text-amber-900">
            <a href="#" className="hover:text-amber-800 transition-colors"><FaFacebookF /></a>
            <a href="#" className="hover:text-amber-800 transition-colors"><FaTwitter /></a>
            <a href="#" className="hover:text-amber-800 transition-colors"><FaInstagram /></a>
          </div>
          <p className="text-gray-700 text-sm mt-4">
            &copy; {new Date().getFullYear()} WoofHub. All rights reserved.
          </p>
        </div>

      </div>

      {/* Optional bottom bar */}
      <div className="border-t border-amber-200 mt-4 py-4 text-center text-sm text-gray-600">
        Made with ❤️ for dog lovers
      </div>
    </footer>
  );
}
