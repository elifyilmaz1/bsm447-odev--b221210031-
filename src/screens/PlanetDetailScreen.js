
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useAppContext } from '../context/AppContext';

export default function PlanetDetailScreen({ route }) {
  const { planet } = route.params;

  const { savedPlanets, savePlanet, removePlanet } = useAppContext();

  const isSaved = savedPlanets.some(
    item => item.url === planet.url
  );

  function formatValue(value) {
    if (
      !value ||
      value === 'unknown' ||
      value === 'n/a'
    ) {
      return 'Bilinmiyor';
    }

    return value;
  }

  function handleRemove() {
    Alert.alert(
      'Kaydı Sil',
      `${planet.name} kayıtlı gezegenlerden çıkarılsın mı?`,
      [
        {
          text: 'Vazgeç',
          style: 'cancel',
        },
        {
          text: 'Evet, Sil',
          style: 'destructive',
          onPress: () => removePlanet(planet.url),
        },
      ]
    );
  }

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
      <Text style={styles.title}>{planet.name}</Text>

      <TouchableOpacity
        style={[
          styles.saveButton,
          isSaved && styles.removeButton,
        ]}
        onPress={() => {
          if (isSaved) {
            handleRemove();
          } else {
            savePlanet(planet);
          }
        }}
      >
        <Text style={styles.buttonText}>
          {isSaved ? '★ Kaydedilenlerden Çıkar' : '☆ Gezegeni Kaydet'}
        </Text>
      </TouchableOpacity>

      {details.map((detail, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.label}>{detail.label}</Text>

          <Text style={styles.value}>
            {formatValue(detail.value)}
            {formatValue(detail.value) !== 'Bilinmiyor'
              ? detail.unit || ''
              : ''}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    padding: 16,
  },
  title: {
    color: '#e5b94c',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  saveButton: {
    backgroundColor: '#e5b94c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  removeButton: {
    backgroundColor: '#7f2935',
  },
  buttonText: {
    color: '#101827',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  label: {
    color: '#e5b94c',
    fontSize: 14,
    marginBottom: 6,
  },
  value: {
    color: '#ffffff',
    fontSize: 17,
  },
});
