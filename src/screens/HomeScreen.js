import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import api from '../services/api';

export default function HomeScreen({ navigation }) {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('quotes?count=20')
      .then(res => {
        setQuotes(res.data);
        setLoading(false);
      })
      .catch(() => alert('Erro ao carregar personagens'));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FFC52B" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={quotes}
        keyExtractor={(item, index) => `${item.character}-${index}`}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { quote: item })}
          >
            <Image source={{ uri: item.image }} style={styles.avatar} />
            <View style={styles.info}>
              <Text style={styles.character}>{item.character}</Text>
              <Text style={styles.quote} numberOfLines={2}>"{item.quote}"</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9E6', padding: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#FFC52B',
  },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  info: { flex: 1 },
  character: { fontSize: 16, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  quote: { fontSize: 13, color: '#555', fontStyle: 'italic' },
});
