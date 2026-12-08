import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_KEY = '@galaxy_explorer_saved_planets';
const THEME_KEY = '@galaxy_explorer_theme';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [savedPlanets, setSavedPlanets] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [theme, setTheme] = useState('dark');
  // Uygulama açıldığında kayıtlı gezegenleri yükle
  useEffect(() => {
    async function loadSavedPlanets() {
      try {
        const storedData = await AsyncStorage.getItem(SAVED_KEY);

        if (storedData !== null) {
          setSavedPlanets(JSON.parse(storedData));
        }
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);

if (savedTheme !== null) {
  setTheme(savedTheme);
}
      } catch (error) {
        console.log('Kayıtlı gezegenler yüklenemedi:', error);
      } finally {
        setIsReady(true);
      }
    }

    loadSavedPlanets();
  }, []);

  // Yeni gezegen kaydet
  async function savePlanet(planet) {
    const alreadySaved = savedPlanets.some(
      item => item.url === planet.url
    );

    if (alreadySaved) return;

    const updatedPlanets = [...savedPlanets, planet];

    setSavedPlanets(updatedPlanets);

    try {
      await AsyncStorage.setItem(
        SAVED_KEY,
        JSON.stringify(updatedPlanets)
      );
    } catch (error) {
      console.log('Gezegen kaydedilemedi:', error);
      setSavedPlanets(savedPlanets);
    }
  }

  // Kayıtlı gezegeni sil
  async function removePlanet(url) {
    const updatedPlanets = savedPlanets.filter(
      item => item.url !== url
    );

    setSavedPlanets(updatedPlanets);

    try {
      await AsyncStorage.setItem(
        SAVED_KEY,
        JSON.stringify(updatedPlanets)
      );
    } catch (error) {
      console.log('Gezegen silinemedi:', error);
      setSavedPlanets(savedPlanets);
    }
  }
  // Temayı değiştir ve kaydet
  async function toggleTheme() {
    const newTheme = theme === 'dark' ? 'light' : 'dark';

    setTheme(newTheme);

    try {
      await AsyncStorage.setItem(THEME_KEY, newTheme);
    } catch (error) {
      console.log('Tema kaydedilemedi:', error);
    }
  }
  return (
    <AppContext.Provider
      value={{
        savedPlanets,
        savePlanet,
        removePlanet,
        isReady,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
