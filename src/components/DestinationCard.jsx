import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

function DestinationCard({ destination }) {
  const navigate = useNavigate();
  const { currentAirline, selectedAirline, searchCriteria, setSearchCriteria } = useTheme();

  const handleExplore = () => {
    setSearchCriteria({
      ...searchCriteria,
      to: destination.city,
    });
    navigate('/flights', { state: { airline: selectedAirline, destination: destination.city } });
  };

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 shadow-xl backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-white/20">
      <button type="button" onClick={handleExplore} className="block w-full text-left">
        <div className="relative h-72 overflow-hidden">
          <img
            src={destination.image}
            alt={destination.city}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
          <div
            className="absolute left-5 top-5 rounded-full px-4 py-2 text-sm font-semibold text-white backdrop-blur-md"
            style={{ backgroundColor: `${currentAirline.theme.primary}cc` }}
          >
            From {destination.price}
          </div>
        </div>
        <div className="space-y-4 p-6 text-white">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-semibold">{destination.city}</h3>
              <p className="mt-1 text-sm text-white/50">{destination.airport}</p>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-white/55">
              Explore
            </span>
          </div>
          <p className="text-sm leading-6 text-white/70">{destination.description}</p>
        </div>
      </button>
    </article>
  );
}

export default DestinationCard;
