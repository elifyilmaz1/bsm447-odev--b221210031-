
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function PlanetDetailScreen({ route }) {

  // Liste ekranından gelen gezegen bilgisi
  const { planet } = route.params;

  // Bilinmeyen değerleri düzenle
  function formatValue(value) {
    if (
      value === undefined ||
      value === null ||
      value === '' ||
      value === 'unknown' ||
      value === 'n/a'
    ) {
      return 'Bilinmiyor';
    }

    return value;
  }

  // Detay alanları
  const details = [
    { label: 'İklim', value: planet.climate },
    { label: 'Nüfus', value: planet.population },
    { label: 'Arazi Yapısı', value: planet.terrain },
    { label: 'Çap', value: planet.diameter, unit: ' km' },
    { label: 'Yerçekimi', value: planet.gravity },
    { label: 'Dönüş Süresi', value: planet.rotation_period, unit: ' saat' },
    { label: 'Yörünge Süresi', value: planet.orbital_period, unit: ' gün' },
    { label: 'Yüzey Suyu', value: planet.surface_water, unit: '%' },
  ];

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.planetName}>
          {planet.name}
        </Text>

        <Text style={styles.subtitle}>
          STAR WARS PLANET DATABASE
        </Text>
      </View>

      <View style={styles.detailsContainer}>

        <Text style={styles.sectionTitle}>
          Gezegen Bilgileri
        </Text>

        {details.map((item, index) => (
          <View key={index} style={styles.detailCard}>

            <Text style={styles.detailLabel}>
              {item.label}
            </Text>

            <Text style={styles.detailValue}>
              {formatValue(item.value)}
              {formatValue(item.value) !== 'Bilinmiyor'
                ? item.unit || ''
                : ''}
            </Text>

          </View>
        ))}

      </View>

      <Text style={styles.footer}>
        Galaxy Explorer
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101827',
  },

  header: {
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#1b293e',
  },

  planetName: {
    color: '#e5b94c',
    fontSize: 32,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#aab5c5',
    fontSize: 12,
    marginTop: 10,
    letterSpacing: 2,
  },

  detailsContainer: {
    padding: 20,
  },

  sectionTitle: {
    color: '#ffffff',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  detailCard: {
    backgroundColor: '#263247',
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
  },

  detailLabel: {
    color: '#e5b94c',
    fontSize: 13,
    marginBottom: 7,
  },

  detailValue: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  footer: {
    color: '#78869b',
    textAlign: 'center',
    padding: 20,
  },

});
