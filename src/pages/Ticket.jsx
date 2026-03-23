import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

function Ticket() {
  const { currentAirline, passengerInfo, selectedFlight, searchCriteria } = useTheme();
  const flight = selectedFlight || currentAirline.flights[0];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <div className="px-4 pb-12 pt-28 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
          <div className="rounded-[1.75rem] p-8" style={{ background: currentAirline.theme.gradient }}>
            <p className="text-sm uppercase tracking-[0.4em] text-white/65">Confirmed e-ticket</p>
            <h1 className="mt-3 text-4xl font-semibold">{currentAirline.name} · {flight.flightNumber}</h1>
            <p className="mt-3 text-white/80">{flight.route} · {searchCriteria.date}</p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/30 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-white/45">Passenger</p>
              <h2 className="mt-4 text-2xl font-semibold">{passengerInfo.name}</h2>
              <p className="mt-2 text-white/65">{passengerInfo.email}</p>
              <p className="mt-1 text-white/65">{passengerInfo.phone}</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/30 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-white/45">Flight details</p>
              <div className="mt-4 space-y-2 text-white/70">
                <p>{flight.from} → {flight.to}</p>
                <p>Departure {flight.departure}</p>
                <p>Arrival {flight.arrival}</p>
                <p>Duration {flight.duration}</p>
                <p>Passengers {searchCriteria.passengers}</p>
                <p>Total {flight.price}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/"
              className="rounded-full px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              style={{ background: currentAirline.theme.gradient }}
            >
              Back Home
            </Link>
            <Link to="/flights" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/5 hover:text-white">
              Browse More Flights
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ticket;
