import { useEffect, useState } from "react";
import { useLocation } from 'react-router-dom';
import { Link } from "react-router-dom";

const NAV_ITEMS = [
  {
    id: "/",
    label: "Dashboard",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" width={18} height={18}>
        <rect x="2" y="2" width="7" height="7" rx="1.5" />
        <rect x="11" y="2" width="7" height="7" rx="1.5" />
        <rect x="2" y="11" width="7" height="7" rx="1.5" />
        <rect x="11" y="11" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: "/Products",
    label: "Products",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" width={18} height={18}>
        <path d="M3 7l7-4 7 4v9l-7 4-7-4V7z" />
        <path d="M10 3v13M3 7l7 4 7-4" />
      </svg>
    ),
  },
  {
    id: "/Orders",
    label: "Orders",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" width={18} height={18}>
        <path d="M2 3h2.5l2.8 10h9L18 7H6" />
        <circle cx="8.5" cy="16.5" r="1.2" />
        <circle cx="14.5" cy="16.5" r="1.2" />
      </svg>
    ),
  },
];

export const NavBar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(location.pathname);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNav = (id: string) => {
    setActive(id);
    setTimeout(() => setIsOpen(false), 180);
  };

  if (isMobile) {
    return (
      <div>
        <div
          className={`fixed inset-0 z-10 bg-black pointer-events-none transition-all duration-300 ${
            isOpen ? 'bg-opacity-36 pointer-events-auto' : 'bg-opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />
        <nav
          className={`fixed top-0 left-0 bottom-0 w-56 bg-white border-r border-gray-100 z-20 flex flex-col transform transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between pl-3 py-5 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width={14} height={14}>
                  <rect x="1" y="1" width="6" height="6" rx="1.5" />
                  <rect x="9" y="1" width="6" height="6" rx="1.5" />
                  <rect x="1" y="9" width="6" height="6" rx="1.5" />
                  <rect x="9" y="9" width="6" height="6" rx="1.5" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-900">Menu</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="w-7 h-7 rounded-lg border border-gray-200 bg-transparent flex items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width={13} height={13}>
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </div>

          <div className="flex-1 p-2.5 flex flex-col gap-0.75">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-2.5 py-2 mb-1">
              Main
            </span>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer border-none w-full text-left transition-colors duration-150 ${
                  active === item.id
                    ? 'bg-gray-50 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
                onClick={() => handleNav(item.id)}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${
                    active === item.id
                      ? 'bg-white border border-gray-300'
                      : 'bg-gray-50 border border-gray-200'
                  }`}
                >
                  {item.icon}
                </span>
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
        <header className="h-13 mt-5 border-b border-gray-100 flex items-center px-4 gap-3 bg-white">
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            className="w-8.5 h-8.5 rounded-lg border border-gray-200 bg-transparent flex items-center justify-center text-gray-700 hover:bg-gray-50 cursor-pointer flex-shrink-0 p-0 transition-colors duration-150"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" width={15} height={15}>
              <path d="M2 4h12M2 8h12M2 12h12" />
            </svg>
          </button>
          <h1 className="text-sm font-semibold text-gray-900">Admin Dashboard</h1>
        </header>
      </div>
    );
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            Admin Dashboard
          </Link>
          <div className="flex gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
