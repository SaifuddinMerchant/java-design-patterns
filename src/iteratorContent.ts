export const playlist = [
  { id: 'aurora', title: 'Aurora Drift', artist: 'Northline' },
  { id: 'copper', title: 'Copper Static', artist: 'Relay Desk' },
  { id: 'harbor', title: 'Harbor Lights', artist: 'Salt & Wire' },
  { id: 'paper', title: 'Paper Planes', artist: 'Field Notes' },
  { id: 'midnight', title: 'Midnight Catalog', artist: 'Archive Duo' },
] as const

export type Track = (typeof playlist)[number]

export type IteratorState = {
  /** Index of the next track to yield. */
  nextIndex: number
  /** Index of the last track returned by next(), or null before the first next(). */
  currentIndex: number | null
}

export function createIterator(): IteratorState {
  return { nextIndex: 0, currentIndex: null }
}

export function hasNext(state: IteratorState): boolean {
  return state.nextIndex < playlist.length
}

export function next(state: IteratorState): IteratorState {
  if (!hasNext(state)) return state
  return { nextIndex: state.nextIndex + 1, currentIndex: state.nextIndex }
}

export function reset(): IteratorState {
  return createIterator()
}

export function currentTrack(state: IteratorState): Track | null {
  return state.currentIndex === null ? null : playlist[state.currentIndex]
}

export const participants = [
  ['Aggregate', 'Playlist', 'Holds the songs and exposes an iterator without revealing storage.'],
  ['Iterator', 'TrackIterator', 'Provides hasNext() and next() for unidirectional traversal.'],
  ['Concrete iterator', 'PlaylistIterator', 'Keeps a private cursor over the playlist tracks.'],
  ['Client', 'PlaylistDemo', 'Walks tracks through the iterator API only.'],
] as const

export function fluentTraversal(state: IteratorState): string {
  const current = currentTrack(state)
  if (current === null) {
    return [
      'Iterator<Track> it = playlist.iterator();',
      '// Ready — call next() while hasNext()',
      `// hasNext() → ${hasNext(state)}`,
    ].join('\n')
  }
  const visited = playlist.slice(0, state.nextIndex).map(track => track.title)
  return [
    'Iterator<Track> it = playlist.iterator();',
    `// Visited: ${visited.join(' → ')}`,
    `Track current = /* ${current.title} */;`,
    `// hasNext() → ${hasNext(state)}`,
  ].join('\n')
}

export function javaSource(state: IteratorState): string {
  const trackLiterals = playlist
    .map(track => `        new Track("${track.title}", "${track.artist}")`)
    .join(',\n')

  const clientLines = (() => {
    if (state.currentIndex === null) {
      return [
        '        Iterator<Track> it = playlist.iterator();',
        '        // No track yielded yet — hasNext() is true while songs remain',
        `        System.out.println(it.hasNext()); // ${hasNext(state)}`,
      ]
    }
    const steps = playlist.slice(0, state.nextIndex).flatMap((track, index) => {
      const lines = [
        `        Track t${index + 1} = it.next(); // ${track.title}`,
      ]
      return lines
    })
    return [
      '        Iterator<Track> it = playlist.iterator();',
      ...steps,
      `        System.out.println(it.hasNext()); // ${hasNext(state)}`,
    ]
  })()

  return `import java.util.Iterator;
import java.util.List;
import java.util.NoSuchElementException;

record Track(String title, String artist) {}

class Playlist implements Iterable<Track> {
    private final List<Track> tracks;

    Playlist(List<Track> tracks) {
        this.tracks = List.copyOf(tracks);
    }

    public Iterator<Track> iterator() {
        return new PlaylistIterator();
    }

    private class PlaylistIterator implements Iterator<Track> {
        private int index = 0;

        public boolean hasNext() {
            return index < tracks.size();
        }

        public Track next() {
            if (!hasNext()) throw new NoSuchElementException();
            return tracks.get(index++);
        }
    }
}

public class PlaylistDemo {
    public static void main(String[] args) {
        Playlist playlist = new Playlist(List.of(
${trackLiterals}
        ));
${clientLines.join('\n')}
    }
}`
}
