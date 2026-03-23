import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

function FlightCard({ flight, airlineName, theme }) {
  const navigate = useNavigate();
  const { setSelectedFlight } = useTheme();

  const handleBook = () => {
    setSelectedFlight(flight);
    navigate('/booking');
  };

  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-white shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/55">{airlineName}</p>
          <h3 className="mt-2 text-2xl font-semibold">{flight.route}</h3>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-white/70">
            <span>Flight: {flight.flightNumber}</span>
            <span>Departure: {flight.departure}</span>
            <span>Arrival: {flight.arrival}</span>
            <span>Duration: {flight.duration}</span>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <p className="text-3xl font-semibold">{flight.price}</p>
          <button
            type="button"
            onClick={handleBook}
            className="rounded-full px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            style={{ background: theme.gradient }}
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}

export default FlightCard;
