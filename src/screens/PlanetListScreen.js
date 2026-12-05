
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

export default function PlanetListScreen({ navigation }) {

  const [planets, setPlanets] = useState([]);
  const [search, setSearch] = useState('');

  const [nextUrl, setNextUrl] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState('');

  // İlk sayfayı yükle
  useEffect(() => {
    loadInitialPlanets();
  }, []);

  async function loadInitialPlanets() {
    try {
      setError('');
      setLoading(true);

      const data = await getPlanets();

      setPlanets(data.planets);
      setNextUrl(data.next);

    } catch (err) {
      setError('Gezegenler yüklenemedi. İnternet bağlantını kontrol et.');
    } finally {
      setLoading(false);
    }
  }

  // Sonraki 10 gezegeni yükle
  async function loadMorePlanets() {
    if (!nextUrl || loadingMore) return;

    try {
      setLoadingMore(true);

      const data = await getPlanets(nextUrl);

      setPlanets(previous => [
        ...previous,
        ...data.planets,
      ]);

      setNextUrl(data.next);

    } catch (err) {
      setError('Sonraki gezegenler yüklenemedi.');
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
      setNextUrl(data.next);

    } catch (err) {
      setError('Yenileme başarısız oldu.');
    } finally {
      setRefreshing(false);
    }
  }

  // Arama işlemi
  const filteredPlanets = planets.filter(planet =>
    planet.name.toLowerCase().includes(search.toLowerCase())
  );

  // Her gezegen kartı
  function renderPlanet({ item }) {
    return (
      <TouchableOpacity
        style={styles.planetCard}
        onPress={() =>
          navigation.navigate('PlanetDetail', {
            planet: item,
          })
        }
      >
        <View>
          <Text style={styles.planetName}>
            {item.name}
          </Text>

          <Text style={styles.planetInfo}>
            İklim: {item.climate}
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    );
  }

  // İlk yükleme
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e5b94c" />
        <Text style={styles.message}>
          Gezegenler yükleniyor...
        </Text>
      </View>
    );
  }

  // Hata ekranı
  if (error && planets.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>{error}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={loadInitialPlanets}
        >
          <Text style={styles.buttonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        GALAXY EXPLORER
      </Text>

      <Text style={styles.subtitle}>
        Star Wars Gezegen Ansiklopedisi
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Gezegen ara..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.recordCount}>
        {filteredPlanets.length} kayıt
      </Text>

      <FlatList
        data={filteredPlanets}
        renderItem={renderPlanet}
        keyExtractor={item => item.url}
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
          <View style={styles.footer}>

            {loadingMore && (
              <ActivityIndicator
                size="large"
                color="#e5b94c"
              />
            )}

            {error !== '' && (
              <Text style={styles.message}>{error}</Text>
            )}

            {nextUrl && (
              <TouchableOpacity
                style={styles.button}
                onPress={loadMorePlanets}
                disabled={loadingMore}
              >
                <Text style={styles.buttonText}>
                  {loadingMore ? 'Yükleniyor...' : 'Daha fazla'}
                </Text>
              </TouchableOpacity>
            )}

          </View>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101827',
    padding: 20,
  },

  center: {
    flex: 1,
    backgroundColor: '#101827',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    color: '#e5b94c',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },

  subtitle: {
    color: '#ffffff',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: '#263247',
    color: '#ffffff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  recordCount: {
    color: '#e5b94c',
    fontSize: 14,
    marginBottom: 12,
  },

  planetCard: {
    backgroundColor: '#263247',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  planetName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  planetInfo: {
    color: '#b8c2d1',
    fontSize: 13,
    marginTop: 6,
  },

  arrow: {
    color: '#e5b94c',
    fontSize: 28,
  },

  message: {
    color: '#ffffff',
    textAlign: 'center',
    margin: 15,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },

  button: {
    backgroundColor: '#e5b94c',
    paddingVertical: 13,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: '#101827',
    fontWeight: 'bold',
    fontSize: 15,
  },

});
