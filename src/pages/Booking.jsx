import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';
import { defaultPassenger } from '../data/flightData';

function Booking() {
  const navigate = useNavigate();
  const {
    currentAirline,
    selectedFlight,
    setSelectedFlight,
    passengerInfo,
    setPassengerInfo,
    searchCriteria,
  } = useTheme();

  const fallbackFlight = useMemo(() => currentAirline.flights[0], [currentAirline.flights]);
  const activeFlight = selectedFlight || fallbackFlight;

  useEffect(() => {
    if (!selectedFlight) {
      setSelectedFlight(fallbackFlight);
    }
  }, [fallbackFlight, selectedFlight, setSelectedFlight]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPassengerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirm = (event) => {
    event.preventDefault();
    navigate('/ticket');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <div className="px-4 pb-12 pt-28 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <aside className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.4em] text-white/45">Selected flight</p>
            <h1 className="mt-4 text-3xl font-semibold">{activeFlight.route}</h1>
            <div className="mt-5 space-y-3 text-sm text-white/70">
              <p>{currentAirline.name} · {activeFlight.flightNumber}</p>
              <p>{searchCriteria.date} · {searchCriteria.passengers}</p>
              <p>Departure {activeFlight.departure} · Arrival {activeFlight.arrival}</p>
              <p>Duration {activeFlight.duration}</p>
            </div>
            <div className="mt-8 rounded-[1.5rem] p-5" style={{ background: currentAirline.theme.gradient }}>
              <p className="text-sm uppercase tracking-[0.35em] text-white/65">Fare</p>
              <p className="mt-3 text-4xl font-semibold">{activeFlight.price}</p>
            </div>
            <Link to="/flights" className="mt-6 inline-flex text-sm text-white/70 hover:text-white">
              ← Change flight
            </Link>
          </aside>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.4em] text-white/45">Passenger details</p>
            <h2 className="mt-4 text-3xl font-semibold">Complete your booking</h2>
            <form onSubmit={handleConfirm} className="mt-8 grid gap-5">
              {[
                { label: 'Full Name', name: 'name', type: 'text' },
                { label: 'Email Address', name: 'email', type: 'email' },
                { label: 'Phone Number', name: 'phone', type: 'tel' },
              ].map((field) => (
                <label key={field.name} className="space-y-2">
                  <span className="text-sm font-medium text-white/80">{field.label}</span>
                  <input
                    required
                    className="w-full rounded-2xl border border-white/15 bg-slate-950/35 px-4 py-3 text-white outline-none transition focus:border-white/35"
                    name={field.name}
                    type={field.type}
                    value={passengerInfo[field.name] || defaultPassenger[field.name]}
                    onChange={handleChange}
                  />
                </label>
              ))}

              <button
                type="submit"
                className="mt-3 rounded-2xl px-6 py-4 text-base font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-0.5"
                style={{ background: currentAirline.theme.gradient }}
              >
                Confirm Booking
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Booking;
