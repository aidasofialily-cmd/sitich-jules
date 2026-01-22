import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">Sitich</h3>
            <p className="text-gray-400 text-sm">
              Providing uncompromisingly fresh, quality food and a clean, energetic and fun environment coupled with excellent service.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/restaurants" className="hover:text-primary">All Restaurants</Link></li>
              <li><Link href="/deals" className="hover:text-primary">Special Deals</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/cookie" className="hover:text-primary">Cookie Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Join Us</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/driver" className="hover:text-primary">Become a Driver</Link></li>
              <li><Link href="/partner" className="hover:text-primary">Add Your Restaurant</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Sitich Delivery. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {/* Social Icons Placeholder */}
            <span className="hover:text-primary cursor-pointer">Facebook</span>
            <span className="hover:text-primary cursor-pointer">Twitter</span>
            <span className="hover:text-primary cursor-pointer">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
