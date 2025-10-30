import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Sound from 'react-native-sound';
import YoutubePlayer, { YoutubeIframeRef } from 'react-native-youtube-iframe';
import { Song } from '../api/songApi';

export default function SongDetailScreen({ route }: any) {
  const { song }: { song: Song } = route.params;
  const [sound, setSound] = useState<Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playYoutube, setPlayYoutube] = useState(false);

  useEffect(() => {
    Sound.setCategory('Playback');
    return () => {
      if (sound) sound.release();
    };
  }, [sound]);

  const togglePlayPause = () => {
    if (sound) {
      if (isPlaying) {
        sound.pause();
        setIsPlaying(false);
      } else {
        sound.play(success => {
          if (!success) console.log('Playback failed');
          setIsPlaying(false);
        });
        setIsPlaying(true);
      }
    } else {
      const newSound = new Sound(song.audio, undefined, (error) => {
        if (error) {
          console.log('Error loading audio', error);
          return;
        }
        newSound.play(() => setIsPlaying(false));
        setSound(newSound);
        setIsPlaying(true);
      });
    }
  };

  const extractYouTubeId = (url: string) => {
    const regExp = /(?:v=|\/)([0-9A-Za-z_-]{11})(?:\?|&|$)/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  };

  const videoId = extractYouTubeId(song.video);
  const onStateChange = useCallback((event: string) => {
    if (event === 'playing') {
      setPlayYoutube(true);
      if (sound && isPlaying) {
        sound.pause();
        setIsPlaying(false);
      }
    }
    if (event === 'paused' || event === 'ended') {
      setPlayYoutube(false);
    }
  }, [sound, isPlaying]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Image source={{ uri: song.image }} style={styles.image} />

        <Text style={styles.title}>{song.title}</Text>
        <Text style={styles.artist}>{song.artist}</Text>
        <Text style={styles.album}>{song.album}</Text>
        <Text style={styles.genre}>{song.genre}</Text>
        <Text style={styles.year}>{song.year}</Text>

        <TouchableOpacity onPress={togglePlayPause} style={styles.playButton}>
          <Text style={styles.playButtonText}>
            {isPlaying ? 'Pause' : 'Play'}
          </Text>
        </TouchableOpacity>

        {videoId && (
          <View style={styles.videoContainer}>
            <YoutubePlayer
              height={230}
              play={playYoutube}
              videoId={videoId}
              onChangeState={onStateChange}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  content: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 12,
    marginBottom: 25,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 18,
    marginTop: 4,
    textAlign: 'center',
  },
  album: {
    color: '#aaa',
    fontSize: 16,
    marginTop: 2,
  },
  genre: {
    color: '#aaa',
    fontSize: 15,
    marginTop: 2,
  },
  year: {
    color: '#777',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 20,
  },
  playButton: {
    backgroundColor: '#1DB954',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 50,
    marginBottom: 25,
  },
  playButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  videoContainer: {
    width: '100%',
    marginTop: 15,
    borderRadius: 12,
    overflow: 'hidden',
  },
});
