// ============================================================
// OUR LITTLE MUSIC CORNER
// Main song: Bairan (provided YouTube URL by Ritik)
// Naye gaane add karne ke liye playlist array mein object add karo.
// ============================================================

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  note: string;
  sourceType: 'youtube' | 'audio';
  youtubeUrl?: string;
  youtubeId?: string;
  audioUrl?: string; // e.g., '/music/my-song.mp3' (file placed in /public/music/)
  durationLabel?: string;
}

export const songsPlaylist: SongItem[] = [
  {
    id: 'bairan',
    title: 'Bairan',
    artist: 'Main Song · Dedicated to Naina',
    note: 'Play dabao aur aankhein band karke suno, meri Naina.',
    sourceType: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=oafxkMv4xnc&list=RDoafxkMv4xnc&start_radio=1',
    youtubeId: 'oafxkMv4xnc',
  },
  {
    id: 'add-slot-1',
    title: 'Tumhara Agla Favourite Gaana',
    artist: 'Add Song Slot · src/data/songs.ts',
    note: 'Ritik: Yahan tum apni pasand ka local .mp3 (public/music/) ya YouTube link add kar sakte ho.',
    sourceType: 'audio',
    audioUrl: '',
  },
];
