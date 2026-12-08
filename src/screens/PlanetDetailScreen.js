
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

  const { savedPlanets, savePlanet, removePlanet, theme } = useAppContext();
  const isDark = theme === 'dark';

  const colors = {
    background: isDark ? '#101827' : '#F3F5F8',
    card: isDark ? '#1e293b' : '#FFFFFF',
    text: isDark ? '#ffffff' : '#172033',
    secondary: isDark ? '#cbd5e1' : '#667085',
    gold: '#e5b94c',
    remove: '#7f2935',
    buttonText: '#101827',
  };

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
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: colors.gold }]}>
        {planet.name}
      </Text>

      <TouchableOpacity
        style={[
          styles.saveButton,
          { backgroundColor: isSaved ? colors.remove : colors.gold },
        ]}
        onPress={() => {
          if (isSaved) {
            handleRemove();
          } else {
            savePlanet(planet);
          }
        }}
      >
        <Text style={[styles.buttonText, { color: colors.buttonText }]}>
          {isSaved ? '★ Kaydedilenlerden Çıkar' : '☆ Gezegeni Kaydet'}
        </Text>
      </TouchableOpacity>

      {details.map((detail, index) => (
        <View
          key={index}
          style={[styles.card, { backgroundColor: colors.card }]}
        >
          <Text style={[styles.label, { color: colors.gold }]}>
            {detail.label}
          </Text>

          <Text style={[styles.value, { color: colors.text }]}>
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
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  saveButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
  },
  value: {
    fontSize: 17,
  },
});
