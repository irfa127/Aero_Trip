import { airlineOrder } from '../data/flightData';
import { useTheme } from '../context/ThemeContext';

function AirlineTabs() {
  const { selectedAirline, setSelectedAirline, airlines } = useTheme();

  return (
    <section id="airlines" className="mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:px-10">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/65 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
        <div className="flex flex-wrap gap-3">
          {airlineOrder.map((key) => {
            const airline = airlines[key];
            const active = selectedAirline === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedAirline(key)}
                className={`rounded-full border px-5 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 ${
                  active ? 'text-white shadow-lg' : 'border-white/10 bg-white/5 text-white/75 hover:bg-white/10'
                }`}
                style={
                  active
                    ? {
                        background: airline.theme.gradient,
                        borderColor: `${airline.theme.secondary}33`,
                      }
                    : undefined
                }
              >
                {airline.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AirlineTabs;
