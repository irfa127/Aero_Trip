import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import FlightCard from '../components/FlightCard';
import { useTheme } from '../context/ThemeContext';
import { airlineContent } from '../data/flightData';

function Flights() {
  const location = useLocation();
  const { selectedAirline, setSelectedAirline, currentAirline } = useTheme();
  const [loading, setLoading] = useState(true);

  const incomingAirline = location.state?.airline;

  useEffect(() => {
    if (incomingAirline && airlineContent[incomingAirline] && incomingAirline !== selectedAirline) {
      setSelectedAirline(incomingAirline);
    }
  }, [incomingAirline, selectedAirline, setSelectedAirline]);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(timer);
  }, [selectedAirline]);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-10">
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
                  {location.state?.from || 'Bangalore'} to {location.state?.to || currentAirline.destinations[0].city} · {location.state?.date || 'Flexible date'} · {location.state?.passengers || '1 Passenger'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-8">
            {loading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="animate-pulse rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
                  >
                    <div className="h-4 w-28 rounded bg-white/10" />
                    <div className="mt-4 h-8 w-56 rounded bg-white/10" />
                    <div className="mt-5 flex gap-3">
                      <div className="h-4 w-24 rounded bg-white/10" />
                      <div className="h-4 w-24 rounded bg-white/10" />
                      <div className="h-4 w-24 rounded bg-white/10" />
                    </div>
                  </div>
                ))
              : currentAirline.flights.map((flight) => (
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
  );
}

export default Flights;
