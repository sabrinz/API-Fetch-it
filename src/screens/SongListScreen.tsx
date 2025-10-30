import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { getSongs, Song } from '../api/songApi';
import Sound from 'react-native-sound';
import Icon from 'react-native-vector-icons/Ionicons'; 

export default function SongListScreen({ navigation }: any) {
  const [songs, setSongs] = useState<Song[]>([]);
  const [currentSound, setCurrentSound] = useState<Sound | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const data = await getSongs();
      setSongs(data);
    })();
    return () => {
      if (currentSound) currentSound.release();
    };
  }, []);

  const togglePlay = (song: Song) => {
    if (currentSound) {
      currentSound.stop(() => {
        currentSound.release();
      });
      if (playingId === song.id) {
        setPlayingId(null);
        setCurrentSound(null);
        return;
      }
    }

    const newSound = new Sound(song.audio, undefined, (error) => {
      if (error) {
        console.log('Error loading audio:', error);
        return;
      }
      newSound.play((success) => {
        if (!success) console.log('Playback failed');
        setPlayingId(null);
        newSound.release();
      });
      setPlayingId(song.id || null);
      setCurrentSound(newSound);
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id || Math.random().toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('SongDetail', { song: item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.artist}>{item.artist}</Text>
            </View>
            <TouchableOpacity onPress={() => togglePlay(item)} style={styles.playButton}>
              <Icon
                name={playingId === item.id ? 'pause' : 'play'}
                size={26}
                color="#1DB954"
              />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    padding: 10,
    elevation: 2,
  },
  image: {
    width: 65,
    height: 65,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  artist: {
    fontSize: 14,
    color: '#666',
  },
  playButton: {
    padding: 10,
  },
});
