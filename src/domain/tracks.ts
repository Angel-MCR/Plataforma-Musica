export type Track = {
  id: string
  title: string
  artist: string
  durationLabel: string
  audioUrl: string
}

export const TRACKS: Track[] = [
  {
    id: 'helix-1',
    title: 'SoundHelix Song 1',
    artist: 'SoundHelix',
    durationLabel: '6:13',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 'helix-2',
    title: 'SoundHelix Song 2',
    artist: 'SoundHelix',
    durationLabel: '5:48',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 'helix-3',
    title: 'SoundHelix Song 3',
    artist: 'SoundHelix',
    durationLabel: '5:03',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
]

