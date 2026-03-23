import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { defaultSearch } from '../data/flightData';

function Hero() {
  const navigate = useNavigate();
  const { currentAirline, selectedAirline, setSearchCriteria } = useTheme();
  const [formData, setFormData] = useState(defaultSearch);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSearchCriteria(formData);
    navigate('/flights', { state: { airline: selectedAirline, source: 'hero-search' } });
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 text-white sm:px-6 lg:px-10">
      <video
        key={currentAirline.video}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        src={currentAirline.video}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/30 to-slate-950/95" />
      <div className="absolute inset-0 opacity-80 transition-all duration-700" style={{ background: currentAirline.theme.gradient }} />

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
            Airline-driven booking design · immersive video hero
          </div>
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.45em] text-white/70">Premium flight booking UI</p>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">Fly Anywhere</h1>
            <p className="max-w-2xl text-base text-white/75 sm:text-lg">{currentAirline.subtitle}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Airlines', value: '4 curated themes' },
              { label: 'Routes', value: 'Dynamic signature trips' },
              { label: 'Navigation', value: 'Search → Book → Ticket' },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.35em] text-white/55">{item.label}</p>
                <p className="mt-2 text-lg font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-glow backdrop-blur-2xl sm:p-6">
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Search flights</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              { label: 'From', name: 'from', type: 'text' },
              { label: 'To', name: 'to', type: 'text' },
              { label: 'Date', name: 'date', type: 'date' },
              { label: 'Passengers', name: 'passengers', type: 'text' },
            ].map((field) => (
              <label key={field.name} className="space-y-2">
                <span className="text-sm font-medium text-white/80">{field.label}</span>
                <input
                  className="w-full rounded-2xl border border-white/15 bg-slate-950/35 px-4 py-3 text-white outline-none transition placeholder:text-white/45 focus:border-white/40"
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                />
              </label>
            ))}
          </div>
          <button
            type="submit"
            className="mt-5 w-full rounded-2xl px-6 py-4 text-base font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-0.5"
            style={{ background: currentAirline.theme.gradient }}
          >
            Search Flights
          </button>
        </form>
      </div>
    </section>
  );
}

export default Hero;
