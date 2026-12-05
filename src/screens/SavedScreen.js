
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kaydedilen Gezegenler</Text>
      <Text style={styles.text}>Henüz kayıtlı gezegen yok.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#e5b94c',
    fontSize: 24,
    fontWeight: 'bold',
  },
  text: {
    color: 'white',
    marginTop: 15,
  },
});
