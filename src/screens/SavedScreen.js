
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useAppContext } from '../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SavedScreen({ navigation }) {
  const { savedPlanets, isReady, theme } = useAppContext();
  const isDark = theme === 'dark';

  const colors = {
    background: isDark ? '#101827' : '#F3F5F8',
    card: isDark ? '#1e293b' : '#FFFFFF',
    text: isDark ? '#ffffff' : '#172033',
    secondary: isDark ? '#cbd5e1' : '#667085',
    gold: '#e5b94c',
  };

  function renderPlanet({ item }) {
    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card }]}
        onPress={() =>
          navigation.navigate('PlanetDetail', { planet: item })
        }
      >
        <Text style={[styles.planetName, { color: colors.text }]}>
          {item.name}
        </Text>

        <Text style={[styles.climate, { color: colors.secondary }]}>
          İklim: {item.climate || 'Bilinmiyor'}
        </Text>
      </TouchableOpacity>
    );
  }

  if (!isReady) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={['top']}
      >
        <View style={styles.center}>
          <Text style={{ color: colors.secondary }}>
            Kayıtlar yükleniyor...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <Text style={[styles.title, { color: colors.gold }]}>
        KAYDEDİLEN GEZEGENLER
      </Text>

      <FlatList
        data={savedPlanets}
        keyExtractor={item => item.url}
        renderItem={renderPlanet}
        ListEmptyComponent={
          <Text style={[styles.message, { color: colors.secondary }]}>
            Henüz kaydedilmiş gezegen yok.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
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
    fontSize: 15,
    marginTop: 20,
  },
});
