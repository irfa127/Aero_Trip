import AirlineTabs from '../components/AirlineTabs';
import DestinationCard from '../components/DestinationCard';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

function Home() {
  const { currentAirline } = useTheme();

  return (
    <div className="min-h-screen bg-slate-950 transition-colors duration-700">
      <Navbar />
      <Hero />
      <AirlineTabs />

      <main className="px-4 pb-20 pt-16 sm:px-6 lg:px-10">
        <section id="destinations" className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.45em] text-white/50">Popular destinations</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Explore signature routes with {currentAirline.name}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/60 sm:text-base">
              Each airline unlocks a curated travel mood board with matching colors, immersive video, and handpicked fares.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {currentAirline.destinations.map((destination) => (
              <DestinationCard
                key={destination.city}
                destination={destination}
                accentColor={currentAirline.theme.primary}
              />
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto mt-20 max-w-7xl">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-white backdrop-blur-xl">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.4em] text-white/50">Contact</p>
                <h3 className="text-3xl font-semibold">Plan your next trip with a premium booking experience.</h3>
                <p className="max-w-2xl text-white/65">
                  AeroTrip combines cinematic travel inspiration with quick airline switching, making it easy to compare themes and discover routes.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 p-6" style={{ background: currentAirline.theme.gradient }}>
                <p className="text-sm uppercase tracking-[0.35em] text-white/70">Support</p>
                <p className="mt-3 text-2xl font-semibold">hello@aerotrip.com</p>
                <p className="mt-2 text-white/75">+1 (800) 555-AERO</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
