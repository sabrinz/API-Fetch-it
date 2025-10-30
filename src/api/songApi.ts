export const API_URL = 'https://69025b1bb208b24affe5eb4d.mockapi.io/api/v1/songs';

export interface Song {
  id?: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  year: number;
  image: string;
  audio: string;
  video: string;
}

export async function getSongs(): Promise<Song[]> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch songs');
    return await response.json();
  } catch (error) {
    console.error('Error fetching songs:', error);
    return [];
  }
}

export async function getSongById(id: string): Promise<Song | null> {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Failed to fetch song');
    return await response.json();
  } catch (error) {
    console.error('Error fetching song:', error);
    return null;
  }
}
