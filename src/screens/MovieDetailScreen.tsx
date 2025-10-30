import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getFilmById, Film } from '../api/data';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'MovieDetail'>;

export default function MovieDetailScreen({ route }: Props) {
  const { id } = route.params;
  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setError(null);
        const data = await getFilmById(id);
        setFilm(data);
      } catch (e: any) {
        setError(e.message || 'Failed to load detail');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Loading detail…</Text>
      </View>
    );
  }

  if (error || !film) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error ?? 'Not found'}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: film.movie_banner || film.image }}
        style={styles.banner}
      />

      <View style={styles.section}>
        <Text style={styles.title}>{film.title}</Text>
        <Text style={styles.subtitle}>{film.original_title}</Text>
        <Text style={styles.meta}>
          🎬 Directed by {film.director} • 🧑‍💼 Produced by {film.producer}
        </Text>
        <Text style={styles.meta}>
          📅 {film.release_date} • ⏱️ {film.running_time} min • ⭐ Score: {film.rt_score}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>Synopsis</Text>
        <Text style={styles.body}>{film.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  muted: { color: '#6B7280', marginTop: 8 },
  error: { color: '#ef4444', fontWeight: '600' },
  container: { paddingBottom: 24 },
  banner: { width: '100%', height: 220, backgroundColor: '#111827' },
  section: { paddingHorizontal: 16, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '800', marginBottom: 4 },
  subtitle: { fontSize: 16, fontStyle: 'italic', color: '#6B7280' },
  meta: { fontSize: 13, color: '#4B5563', marginTop: 4 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 6, marginTop: 12 },
  body: { lineHeight: 20, color: '#111827' },
});