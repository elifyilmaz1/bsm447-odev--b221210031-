
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useAppContext } from '../context/AppContext';

export default function SavedScreen({ navigation }) {
  const { savedPlanets, isReady } = useAppContext();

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
          İklim: {item.climate || 'Bilinmiyor'}
        </Text>
      </TouchableOpacity>
    );
  }

  if (!isReady) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Kayıtlar yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KAYDEDİLEN GEZEGENLER</Text>

      <FlatList
        data={savedPlanets}
        keyExtractor={item => item.url}
        renderItem={renderPlanet}
        ListEmptyComponent={
          <Text style={styles.message}>
            Henüz kaydedilmiş gezegen yok.
          </Text>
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
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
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
    fontSize: 15,
    marginTop: 20,
  },
});
