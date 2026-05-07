import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { quote } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: quote.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.name}>{quote.character}</Text>
      <View style={styles.quoteBox}>
        <Text style={styles.quoteText}>"{quote.quote}"</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9E6',
    padding: 24,
  },
  image: { width: 220, height: 220, marginBottom: 16 },
  name: { fontSize: 26, fontWeight: 'bold', color: '#222', marginBottom: 20 },
  quoteBox: {
    backgroundColor: '#FFC52B',
    borderRadius: 12,
    padding: 20,
    width: '100%',
  },
  quoteText: { fontSize: 16, color: '#111', fontStyle: 'italic', textAlign: 'center', lineHeight: 24 },
});
