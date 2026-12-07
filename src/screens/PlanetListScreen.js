
import React, { useState, useEffect } from 'react';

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

  useEffect(() => {
    loadInitialPlanets();
    loadHistory();
  }, []);

  async function loadHistory() {
    const history = await getSearchHistory();
    setSearchHistory(history);
  }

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

  async function handleSearchSubmit() {
    const value = search.trim();

    if (!value) return;

    const updatedHistory = await addSearchHistory(value);
    setSearchHistory(updatedHistory);
  }

  async function selectHistory(item) {
    setSearch(item);

    const updatedHistory = await addSearchHistory(item);
    setSearchHistory(updatedHistory);
  }

const filteredPlanets = planets
  .filter(planet =>
    planet.name.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a, b) => {
    return sortOrder === 'az'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });
  function renderPlanet({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate('PlanetDetail', { planet: item })
        }
      >
        <Text style={styles.planetName}>{item.name}</Text>

        <Text style={styles.climate}>
          İklim: {item.climate === 'unknown'
            ? 'Bilinmiyor'
            : item.climate}
        </Text>
      </TouchableOpacity>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e5b94c" />
        <Text style={styles.message}>Gezegenler yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GALAXY EXPLORER</Text>

      <Text style={styles.subtitle}>
        Star Wars Gezegen Ansiklopedisi
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Gezegen ara..."
        placeholderTextColor="#94a3b8"
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={handleSearchSubmit}
        returnKeyType="search"
      />

      {searchHistory.length > 0 && (
        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Son 5 Arama</Text>

          <View style={styles.historyList}>
            {searchHistory.map((item, index) => (
              <TouchableOpacity
                key={`${item}-${index}`}
                style={styles.historyChip}
                onPress={() => selectHistory(item)}
              >
                <Text style={styles.historyText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

  <View style={styles.toolbar}>
  <Text style={styles.count}>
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

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      <FlatList
        data={filteredPlanets}
        keyExtractor={item => item.url}
        renderItem={renderPlanet}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshPlanets}
            tintColor="#e5b94c"
          />
        }
        ListEmptyComponent={
          <Text style={styles.message}>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    padding: 16,
  },
  center: {
    flex: 1,
    backgroundColor: '#101827',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#e5b94c',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    color: '#cbd5e1',
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#1e293b',
    color: '#ffffff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  historyContainer: {
    marginBottom: 12,
  },
  historyTitle: {
    color: '#e5b94c',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  historyList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  historyChip: {
    backgroundColor: '#334155',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  historyText: {
    color: '#ffffff',
  },
  count: {
    color: '#cbd5e1',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#1e293b',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },
  planetName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  climate: {
    color: '#cbd5e1',
    marginTop: 8,
  },
  message: {
    color: '#cbd5e1',
    textAlign: 'center',
    marginTop: 20,
  },
  error: {
    color: '#f87171',
    marginBottom: 10,
  },
  moreButton: {
    backgroundColor: '#e5b94c',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 15,
  },
  moreButtonText: {
    color: '#101827',
    fontWeight: 'bold',
  },
  toolbar: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 12,
},

sortButton: {
  backgroundColor: '#e5b94c',
  paddingVertical: 8,
  paddingHorizontal: 14,
  borderRadius: 8,
},

sortText: {
  color: '#101827',
  fontWeight: 'bold',
},
});
