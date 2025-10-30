import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Song } from '../api/songApi';
import Icon from 'react-native-vector-icons/Ionicons';

type Props = {
  song: Song;
  onPress: () => void;
};

export default function SongCard({ song, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: song.image }} style={styles.image} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{song.title}</Text>
        <Text style={styles.artist}>{song.artist}</Text>
        <Text style={styles.genre}>{song.genre}</Text>
        <Text style={styles.score}>Year: {song.year}</Text>
      </View>
      <Icon name="play-circle" size={30} color="#0A2647" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  title: { fontWeight: '700', fontSize: 14, color: '#111' },
  artist: { color: '#444' },
  genre: { color: '#777', fontSize: 12 },
  score: { color: 'green', fontSize: 12 },
});
