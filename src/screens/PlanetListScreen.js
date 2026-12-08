import React, { useState, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';

import { getPlanets } from '../services/planetService';

import {
  getSearchHistory,
  addSearchHistory,
} from '../storage/searchHistory';

export default function PlanetListScreen({ navigation }) {
  const [planets, setPlanets] = useState([]);
  const [search, setSearch] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);

  const [nextUrl, setNextUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const [totalCount, setTotalCount] = useState(0);
  const [sortOrder, setSortOrder] = useState('az');

  // Tema bilgisi
  const { theme, toggleTheme } = useAppContext();

  const isDark = theme === 'dark';
  const insets = useSafeAreaInsets();

  const colors = {
    background: isDark ? '#101827' : '#F3F5F8',
    card: isDark ? '#1B293B' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#172033',
    secondary: isDark ? '#AAB4C3' : '#667085',
    border: isDark ? '#263247' : '#DDE2EA',
    gold: '#E5B94C',
    input: isDark ? '#1E293B' : '#FFFFFF',
    chip: isDark ? '#334155' : '#E2E8F0',
  };

  useEffect(() => {
    loadInitialPlanets();
    loadHistory();
  }, []);

  // Arama geçmişini yükle
  async function loadHistory() {
    const history = await getSearchHistory();
    setSearchHistory(history);
  }

  // İlk gezegenleri yükle
  async function loadInitialPlanets() {
    try {
      setError('');

      const data = await getPlanets();

      setPlanets(data.planets);
      setTotalCount(data.count);
      setNextUrl(data.next);
    } catch (err) {
      setError('Gezegenler yüklenemedi.');
    } finally {
      setLoading(false);
    }
  }

  // Sonraki sayfayı yükle
  async function loadMorePlanets() {
    if (!nextUrl || loadingMore) return;

    try {
      setLoadingMore(true);

      const data = await getPlanets(nextUrl);

      setPlanets(previous => [...previous, ...data.planets]);
      setNextUrl(data.next);
    } catch (err) {
      setError('Diğer gezegenler yüklenemedi.');
    } finally {
      setLoadingMore(false);
    }
  }

  // Listeyi yenile
  async function refreshPlanets() {
    try {
      setRefreshing(true);
      setError('');

      const data = await getPlanets();

      setPlanets(data.planets);
      setTotalCount(data.count);
      setNextUrl(data.next);
    } catch (err) {
      setError('Gezegenler yenilenemedi.');
    } finally {
      setRefreshing(false);
    }
  }

  // Arama geçmişine ekle
  async function handleSearchSubmit() {
    const value = search.trim();

    if (!value) return;

    const updatedHistory = await addSearchHistory(value);
    setSearchHistory(updatedHistory);
  }

  // Geçmişteki aramayı tekrar yap
  async function selectHistory(item) {
    setSearch(item);

    const updatedHistory = await addSearchHistory(item);
    setSearchHistory(updatedHistory);
  }

  // Arama ve sıralama
  const filteredPlanets = planets
    .filter(planet =>
      planet.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      return sortOrder === 'az'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    });

  // Gezegen kartı
  function renderPlanet({ item }) {
    return (
      <TouchableOpacity
        style={[
          styles.card,
          { backgroundColor: colors.card },
        ]}
        onPress={() =>
          navigation.navigate('PlanetDetail', { planet: item })
        }
      >
        <Text style={[styles.planetName, { color: colors.text }]}>
          {item.name}
        </Text>

        <Text style={[styles.climate, { color: colors.secondary }]}>
          İklim: {item.climate === 'unknown'
            ? 'Bilinmiyor'
            : item.climate}
        </Text>
      </TouchableOpacity>
    );
  }

  // Yükleme ekranı
if (loading) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + 20,
        },
      ]}
    >
      <ActivityIndicator size="large" color={colors.gold} />
      <Text style={[styles.message, { color: colors.secondary }]}>
        Gezegenler yükleniyor...
      </Text>
    </View>
  );
}
return (
  <View
    style={[
      styles.container,
      {
        backgroundColor: colors.background,
        paddingTop: insets.top + 20,
      },
    ]}
  >

      {/* Başlık ve tema butonu */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.gold }]}>
            GALAXY EXPLORER
          </Text>

          <Text style={[styles.subtitle, { color: colors.secondary }]}>
            Star Wars Gezegen Ansiklopedisi
          </Text>
        </View>

        <TouchableOpacity
          onPress={toggleTheme}
          style={[
            styles.themeButton,
            { backgroundColor: colors.card },
          ]}
        >
          <Ionicons
            name={isDark ? 'sunny' : 'moon'}
            size={24}
            color={colors.gold}
          />
        </TouchableOpacity>
      </View>

      {/* Arama alanı */}
      <TextInput
        style={[
          styles.searchInput,
          {
            backgroundColor: colors.input,
            color: colors.text,
            borderColor: colors.border,
          },
        ]}
        placeholder="Gezegen ara..."
        placeholderTextColor={colors.secondary}
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={handleSearchSubmit}
        returnKeyType="search"
      />

      {/* Son 5 arama */}
      {searchHistory.length > 0 && (
        <View style={styles.historyContainer}>
          <Text style={[styles.historyTitle, { color: colors.gold }]}>
            Son 5 Arama
          </Text>

          <View style={styles.historyList}>
            {searchHistory.map((item, index) => (
              <TouchableOpacity
                key={`${item}-${index}`}
                style={[
                  styles.historyChip,
                  { backgroundColor: colors.chip },
                ]}
                onPress={() => selectHistory(item)}
              >
                <Text style={[styles.historyText, { color: colors.text }]}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Sayı ve sıralama */}
      <View style={styles.toolbar}>
        <Text style={[styles.count, { color: colors.secondary }]}>
          Gösterilen: {filteredPlanets.length} / Toplam: {totalCount}
        </Text>

        <TouchableOpacity
          style={styles.sortButton}
          onPress={() =>
            setSortOrder(previous => previous === 'az' ? 'za' : 'az')
          }
        >
          <Text style={styles.sortText}>
            {sortOrder === 'az' ? 'A-Z ↑' : 'Z-A ↓'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Hata mesajı */}
      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      {/* Gezegen listesi */}
      <FlatList
        data={filteredPlanets}
        keyExtractor={item => item.url}
        renderItem={renderPlanet}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshPlanets}
            tintColor={colors.gold}
          />
        }
        ListEmptyComponent={
          <Text style={[styles.message, { color: colors.secondary }]}>
            Sonuç bulunamadı.
          </Text>
        }
        ListFooterComponent={
          nextUrl ? (
            <TouchableOpacity
              style={styles.moreButton}
              onPress={loadMorePlanets}
              disabled={loadingMore}
            >
              {loadingMore ? (
                <ActivityIndicator color="#101827" />
              ) : (
                <Text style={styles.moreButtonText}>
                  Daha fazla
                </Text>
              )}
            </TouchableOpacity>
          ) : null
        }
      />
    </View>
  );
}

// Stiller
const styles = StyleSheet.create({
container: {
  flex: 1,
  paddingHorizontal: 16,
  paddingTop: 8,
},

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },

  subtitle: {
    marginTop: 5,
  },

  themeButton: {
    padding: 10,
    borderRadius: 20,
  },

  searchInput: {
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
  },

  historyContainer: {
    marginBottom: 12,
  },

  historyTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },

  historyList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  historyChip: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  historyText: {},

  count: {
    marginBottom: 12,
  },

  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  sortButton: {
    backgroundColor: '#E5B94C',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  sortText: {
    color: '#101827',
    fontWeight: 'bold',
  },

  card: {
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },

  planetName: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  climate: {
    marginTop: 8,
  },

  message: {
    textAlign: 'center',
    marginTop: 20,
  },

  error: {
    color: '#F87171',
    marginBottom: 10,
  },

  moreButton: {
    backgroundColor: '#E5B94C',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 15,
  },

  moreButtonText: {
    color: '#101827',
    fontWeight: 'bold',
  },
});
