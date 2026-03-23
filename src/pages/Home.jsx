import { useNavigate } from 'react-router-dom';
import AirlineTabs from '../components/AirlineTabs';
import DestinationCard from '../components/DestinationCard';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

function Home() {
  const navigate = useNavigate();
  const { currentAirline, selectedAirline, searchCriteria, setSearchCriteria } = useTheme();

  const handleRouteExplore = (route) => {
    setSearchCriteria({
      ...searchCriteria,
      from: route.from,
      to: route.to,
    });
    navigate('/flights', { state: { airline: selectedAirline, routeId: route.id } });
  };

  return (
    <div className="min-h-screen bg-slate-950 transition-colors duration-700">
      <Navbar />
      <Hero />
      <AirlineTabs />

      <main className="space-y-20 px-4 pb-20 pt-16 sm:px-6 lg:px-10">
        <section id="destinations" className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.45em] text-white/50">Popular destinations</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">Discover standout arrivals with {currentAirline.name}</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/60 sm:text-base">
              Click any destination card to jump straight into the flights page with the active airline already applied.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {currentAirline.destinations.map((destination) => (
              <DestinationCard key={destination.city} destination={destination} />
            ))}
          </div>
        </section>

        <section id="routes" className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.45em] text-white/50">Explore Signature Routes</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">Swipe through curated journeys and explore instantly</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/60 sm:text-base">
              Each route card is fully clickable and routes to the flights page with matching itinerary context.
            </p>
          </div>

          <div className="flex snap-x gap-5 overflow-x-auto pb-4">
            {currentAirline.signatureRoutes.map((route) => (
              <button
                key={route.id}
                type="button"
                onClick={() => handleRouteExplore(route)}
                className="min-w-[290px] snap-start rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-left text-white shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-white/45">Signature route</p>
                <h3 className="mt-4 text-2xl font-semibold">{route.from} → {route.to}</h3>
                <div className="mt-4 flex items-center justify-between text-sm text-white/65">
                  <span>{route.duration}</span>
                  <span>{route.fare}</span>
                </div>
                <span className="mt-6 inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: currentAirline.theme.gradient }}>
                  Explore
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="deals" className="mx-auto max-w-7xl space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.45em] text-white/50">Flight deals</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Offers designed for faster booking decisions</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {currentAirline.deals.map((deal) => (
              <article key={deal.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-white shadow-xl backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.35em] text-white/45">Special offer</p>
                <h3 className="mt-4 text-2xl font-semibold">{deal.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{deal.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="reviews" className="mx-auto max-w-7xl space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.45em] text-white/50">Testimonials</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">What travelers say about the AeroTrip experience</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {currentAirline.testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-white shadow-xl backdrop-blur-md">
                <p className="text-lg leading-8 text-white/75">“{testimonial.quote}”</p>
                <div className="mt-6">
                  <h3 className="text-xl font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-white/50">{testimonial.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="footer" className="border-t border-white/10 bg-slate-950 px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 text-white/75 lg:grid-cols-[1fr_auto_auto] lg:items-end">
          <div>
            <h3 className="text-2xl font-semibold text-white">AeroTrip</h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
              A modern React flight booking UI with full routing, theme switching, scrollable discovery sections, and a complete booking-to-ticket flow.
            </p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-white/45">Contact</p>
            <p className="mt-3 text-sm">hello@aerotrip.com</p>
            <p className="mt-1 text-sm">+1 (800) 555-AERO</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-white/45">Social</p>
            <div className="mt-3 flex gap-3 text-sm">
              <a href="https://instagram.com" className="hover:text-white">Instagram</a>
              <a href="https://twitter.com" className="hover:text-white">X</a>
              <a href="https://linkedin.com" className="hover:text-white">LinkedIn</a>
            </div>
            <p className="mt-4 text-xs text-white/40">© 2026 AeroTrip. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
