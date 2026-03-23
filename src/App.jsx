import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Flights from './pages/Flights';
import Booking from './pages/Booking';
import Ticket from './pages/Ticket';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/flights" element={<Flights />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/ticket" element={<Ticket />} />
    </Routes>
  );
}

export default App;
