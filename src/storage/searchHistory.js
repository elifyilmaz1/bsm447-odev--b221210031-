
import AsyncStorage from '@react-native-async-storage/async-storage';

const SEARCH_KEY = '@galaxy_explorer_search_history';

export async function getSearchHistory() {
  try {
    const data = await AsyncStorage.getItem(SEARCH_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Arama geçmişi yüklenemedi:', error);
    return [];
  }
}

export async function addSearchHistory(searchText) {
  const search = searchText.trim();

  if (!search) return [];

  try {
    const history = await getSearchHistory();

    const updatedHistory = [
      search,
      ...history.filter(
        item => item.toLowerCase() !== search.toLowerCase()
      ),
    ].slice(0, 5);

    await AsyncStorage.setItem(
      SEARCH_KEY,
      JSON.stringify(updatedHistory)
    );

    return updatedHistory;
  } catch (error) {
    console.log('Arama geçmişi kaydedilemedi:', error);
    return [];
  }
}
