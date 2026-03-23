import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const menuItems = [
  { label: 'Home', href: '#home' },
  { label: 'Airlines', href: '#airlines' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Routes', href: '#routes' },
  { label: 'Deals', href: '#deals' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#footer' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { currentAirline } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-10">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 py-3 text-white backdrop-blur-xl transition-all duration-500 ${
          scrolled ? 'border-white/20 bg-slate-950/80 shadow-2xl' : 'border-white/10 bg-white/10 shadow-lg'
        }`}
      >
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold tracking-[0.25em] uppercase">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold"
            style={{
              backgroundColor: `${currentAirline.theme.primary}33`,
              borderColor: `${currentAirline.theme.secondary}33`,
            }}
          >
            AT
          </span>
          AeroTrip
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          {location.pathname === '/'
            ? menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))
            : [
                { label: 'Flights', to: '/flights' },
                { label: 'Booking', to: '/booking' },
                { label: 'Ticket', to: '/ticket' },
              ].map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  {item.label}
                </NavLink>
              ))}

          <NavLink
            to="/flights"
            className="rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            style={{ background: currentAirline.theme.gradient }}
          >
            Explore Flights
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
