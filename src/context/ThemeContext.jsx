import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { airlineContent, defaultPassenger, defaultSearch } from '../data/flightData';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [selectedAirline, setSelectedAirline] = useState('indigo');
  const [searchCriteria, setSearchCriteria] = useState(defaultSearch);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [passengerInfo, setPassengerInfo] = useState(defaultPassenger);

  const currentAirline = airlineContent[selectedAirline];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', currentAirline.theme.primary);
    root.style.setProperty('--theme-secondary', currentAirline.theme.secondary);
    root.style.setProperty('--theme-accent', currentAirline.theme.accent);
    root.style.setProperty('--theme-surface', currentAirline.theme.surface);
    root.style.setProperty('--theme-gradient', currentAirline.theme.gradient);
  }, [currentAirline]);

  const value = useMemo(
    () => ({
      selectedAirline,
      setSelectedAirline,
      currentAirline,
      airlines: airlineContent,
      searchCriteria,
      setSearchCriteria,
      selectedFlight,
      setSelectedFlight,
      passengerInfo,
      setPassengerInfo,
    }),
    [selectedAirline, currentAirline, searchCriteria, selectedFlight, passengerInfo],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }

  return context;
}
