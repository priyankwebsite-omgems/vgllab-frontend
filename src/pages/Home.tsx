import React, { useState } from 'react';
import axios from 'axios';
import { Search, Gem, Shield, Award, Clock } from 'lucide-react';
import { Button } from '../components/Button';

interface HomeProps {
  onAdminClick: () => void;
  onCertificateFound: (certificateNumber: string) => void;
}

const API_BASE_URL = import.meta.env.VITE_BASE_URL || "${API_BASE_URL}";


export const Home: React.FC<HomeProps> = ({ onAdminClick, onCertificateFound }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);

  // const handleSearch = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setSearching(true);
  //   setNotFound(false);

  //   try {
  //     const res = await axios.get('http://localhost:8000/api/certificates');
  //     const found = res.data.find((cert: any) => cert.certificate_number === searchQuery.trim());
  //     if (found) {
  //       onCertificateFound(searchQuery.trim());
  //     } else {
  //       setNotFound(true);
  //     }
  //   } catch {
  //     setNotFound(true);
  //   }
  //   setSearching(false);
  // };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setNotFound(false);

    const query = searchQuery.trim().toLowerCase();

    // 🟡 1️⃣ Check if user typed "admin login"
    if (query === import.meta.env.VITE_ADMIN_ACCESS_KEY.toLowerCase()) {
      // redirect to admin login page
      onAdminClick(); // ✅ This already triggers your admin login page
      setSearching(false);
      return;
    }

    // 🟡 2️⃣ Otherwise, continue normal certificate search
    try {
      const res = await axios.get(`${API_BASE_URL}/api/certificates`);
      const found = res.data.find((cert: any) => cert.certificate_number === searchQuery.trim());
      if (found) {
        onCertificateFound(searchQuery.trim());
      } else {
        setNotFound(true);
      }
    } catch {
      setNotFound(true);
    }
    setSearching(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-100 to-amber-200 text-gray-900 font-serif">
      <nav className="sticky top-0 z-20 bg-transperent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center h-auto sm:h-20 gap-4 py-4">
          <div className="flex items-center space-x-4"
            role="button"
            tabIndex={0}
            onClick={() => (window.location.href = '/')}
            onKeyDown={(e) => { if (e.key === 'Enter') (window.location.href = '/'); }}>
            <img
              src={`${API_BASE_URL}/images/VGL-LOGO.jpg`}
              alt="Logo"
              className="w-14 h-14 rounded-full shadow-xl object-cover"
            />
          </div>
          <span className=" text-2xl font-bold tracking-wide">VGL</span>
          <span className="flex-1 text-center text-2xl font-bold tracking-wide" style={{ marginRight: 142 }}>VERITAS GEM LABORATORY</span>
          {/* <button
            onClick={onAdminClick}
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-lg hover:from-yellow-500 hover:to-amber-400 transition-all duration-300 border-2 border-amber-300"
          >
            Login
          </button> */}
        </div>
      </nav >



      <div className="relative min-h-screen flex items-center justify-center px-4 pb-16">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-200/30 to-transparent pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl w-full text-center">
          <div className="mb-12 mt-12">
            <h1 className="text-6xl md:text-8xl font-extrabold mb-6 bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-300 bg-clip-text text-transparent tracking-tight drop-shadow-xl">Luxury Jewelry Certificates</h1>
            <p className="text-2xl md:text-3xl text-gray-700 mb-10 font-light tracking-wide">Authenticate your precious gems with confidence and elegance</p>
          </div>

          <form onSubmit={handleSearch} className="mb-16">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setNotFound(false);
                }}
                placeholder="Enter Certificate Number (e.g., 123)"
                className="w-full px-8 py-6 pr-40 rounded-full text-xl text-gray-900 bg-white shadow-2xl border-2 border-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-400 transition-all duration-300 font-medium"
              />
              <Button
                type="submit"
                disabled={searching || !searchQuery.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full flex items-center space-x-2 px-8 py-4 text-lg font-bold bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-lg border-2 border-amber-300"
              >
                <Search className="w-6 h-6" />
                <span>{searching ? 'Searching...' : 'Search'}</span>
              </Button>
            </div>
            {notFound && (
              <div className="mt-8 p-8 bg-red-100 border-2 border-red-300 rounded-2xl shadow-xl max-w-2xl mx-auto">
                <p className="text-2xl font-semibold text-red-700">Certificate Not Found</p>
                <p className="text-red-500 mt-2 text-lg">
                  No certificate found with number "{searchQuery}". Please check the number and try again.
                </p>
              </div>
            )}
          </form>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <div className="bg-gradient-to-br from-amber-100 to-yellow-200 rounded-2xl p-8 border-2 border-amber-300 shadow-xl hover:border-amber-500 transition-all duration-300">
              <Shield className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-2 text-amber-700">Verified Authenticity</h3>
              <p className="text-lg text-gray-700">Certified by leading gemological institutes</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-100 to-amber-200 rounded-2xl p-8 border-2 border-amber-300 shadow-xl hover:border-amber-500 transition-all duration-300">
              <Award className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-2 text-amber-700">Premium Quality</h3>
              <p className="text-lg text-gray-700">Only the finest jewelry pieces</p>
            </div>
            <div className="bg-gradient-to-br from-amber-100 to-yellow-200 rounded-2xl p-8 border-2 border-amber-300 shadow-xl hover:border-amber-500 transition-all duration-300">
              <Clock className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-2 text-amber-700">Instant Access</h3>
              <p className="text-lg text-gray-700">View and download certificates anytime</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-100 to-amber-200 rounded-2xl p-8 border-2 border-amber-300 shadow-xl hover:border-amber-500 transition-all duration-300">
              <Gem className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-2 text-amber-700">Physical Copies</h3>
              <p className="text-lg text-gray-700">Order premium printed certificates</p>
            </div>
          </div>
          <div className="text-lg text-gray-500 font-light mb-4">
            <p>Trusted by luxury jewelry boutiques worldwide</p>
          </div>
        </div>
      </div>
    </div >
  );
};