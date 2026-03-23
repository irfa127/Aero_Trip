import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import FlightCard from '../components/FlightCard';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';
import { airlineContent } from '../data/flightData';

function Flights() {
  const location = useLocation();
  const { selectedAirline, setSelectedAirline, currentAirline, searchCriteria, setSearchCriteria } = useTheme();
  const [loading, setLoading] = useState(true);

  const incomingAirline = location.state?.airline;

  useEffect(() => {
    if (incomingAirline && airlineContent[incomingAirline] && incomingAirline !== selectedAirline) {
      setSelectedAirline(incomingAirline);
    }
  }, [incomingAirline, selectedAirline, setSelectedAirline]);

  useEffect(() => {
    if (location.state?.destination) {
      setSearchCriteria((prev) => ({ ...prev, to: location.state.destination }));
    }
  }, [location.state, setSearchCriteria]);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, [selectedAirline]);

  const flights = useMemo(() => {
    const fromText = searchCriteria.from.toLowerCase();
    const toText = searchCriteria.to.toLowerCase();
    const filtered = currentAirline.flights.filter(
      (flight) =>
        flight.from.toLowerCase().includes(fromText) ||
        flight.to.toLowerCase().includes(toText) ||
        flight.route.toLowerCase().includes(`${fromText} → ${toText}`),
    );

    return filtered.length > 0 ? filtered : currentAirline.flights;
  }, [currentAirline.flights, searchCriteria.from, searchCriteria.to]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <div className="px-4 pb-12 pt-28 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
            <div className="p-8" style={{ background: currentAirline.theme.gradient }}>
              <Link to="/" className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10">
                ← Back to home
              </Link>
              <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.4em] text-white/65">Flight results</p>
                  <h1 className="mt-2 text-4xl font-semibold">Available flights with {currentAirline.name}</h1>
                  <p className="mt-4 max-w-2xl text-white/75">
                    {searchCriteria.from} to {searchCriteria.to} · {searchCriteria.date} · {searchCriteria.passengers}
                  </p>
                </div>
                <Link
                  to="/booking"
                  className="inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Continue to booking
                </Link>
              </div>
            </div>

            <div className="space-y-5 p-8">
              {loading
                ? Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="animate-pulse rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                      <div className="h-4 w-28 rounded bg-white/10" />
                      <div className="mt-4 h-8 w-56 rounded bg-white/10" />
                      <div className="mt-5 flex gap-3">
                        <div className="h-4 w-24 rounded bg-white/10" />
                        <div className="h-4 w-24 rounded bg-white/10" />
                        <div className="h-4 w-24 rounded bg-white/10" />
                      </div>
                    </div>
                  ))
                : flights.map((flight) => (
                    <FlightCard
                      key={flight.id}
                      flight={flight}
                      airlineName={currentAirline.name}
                      theme={currentAirline.theme}
                    />
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Flights;
