import { useState } from 'react'
import {
  playlist,
  createIterator,
  hasNext,
  next,
  reset,
  currentTrack,
  participants,
  fluentTraversal,
  javaSource,
} from './iteratorContent'

export function IteratorLab({ tab }: { tab: string }) {
  const [state, setState] = useState(createIterator)
  const current = currentTrack(state)
  const canAdvance = hasNext(state)
  const liveJava = fluentTraversal(state)
  const source = javaSource()

  const advance = () => setState(currentState => next(currentState))
  const restart = () => setState(reset())

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>Walk a playlist one track at a time.</h2>
          <p>Next yields the following song. At the end, only Reset restarts the cursor—the client never touches the song array.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;PLAYLIST ITERATOR LAB</span>
          <button onClick={restart}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>YOUR PLAYLIST AGGREGATE</small>
            <div className={'playlist-deck' + (current ? ' playing' : '')}>
              <div className="playlist-now">
                <small>{current ? 'CURRENT TRACK' : 'CURSOR READY'}</small>
                <b>{current ? current.title : '—'}</b>
                <span>{current ? current.artist : 'Call next() while hasNext()'}</span>
              </div>
              <ol className="track-list" aria-label="Playlist tracks">
                {playlist.map((track, index) => {
                  const status = state.currentIndex === index
                    ? 'current'
                    : state.currentIndex !== null && index < state.currentIndex
                      ? 'visited'
                      : 'pending'
                  return <li key={track.id} className={'track-row ' + status}>
                    <span className="track-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="track-meta"><b>{track.title}</b><small>{track.artist}</small></span>
                    <span className="track-status">{status === 'current' ? '●' : status === 'visited' ? '✓' : '○'}</span>
                  </li>
                })}
              </ol>
            </div>
            <p>{canAdvance
              ? `${playlist.length - state.nextIndex} track${playlist.length - state.nextIndex === 1 ? '' : 's'} remaining`
              : 'End of playlist — hasNext() is false'}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>TRAVERSE WITH THE ITERATOR</span></div>
            <h3>Sequential access. Hidden storage.</h3>
            <p>The client only asks <code>hasNext()</code> and <code>next()</code>. How the playlist stores songs stays private.</p>
            <div className="singleton-controls iterator-controls">
              <button className="primary" disabled={!canAdvance} onClick={advance}>
                {canAdvance ? 'Next track →' : 'No next element'}
              </button>
              <button onClick={restart}>Reset cursor</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>What stays hidden?</b><p>The playground never indexes <code>Song[]</code> from the client. Traversal goes through the iterator until <code>hasNext()</code> is false.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>⌁ &nbsp;Iterator usage</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Live hasNext / next for your cursor\n'}</span>{liveJava}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Cursor status</span><small>{canAdvance ? 'HAS NEXT' : 'EXHAUSTED'}</small></div>
          <div className="trace" aria-live="polite">
            {current
              ? <div className="current"><span>{String((state.currentIndex ?? 0) + 1).padStart(2, '0')}</span>next() → {current.title} · hasNext() → {String(canAdvance)}</div>
              : <p>Press Next to yield the first track. Reset returns the cursor to the start.</p>}
          </div>
          <div className="controls">
            <button className="primary" disabled={!canAdvance} onClick={advance}>▶ Next</button>
            <button onClick={restart}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: clients that know too much</h2>
      <p>If every client walks a playlist with raw indexes or by reaching into an internal array, those clients break when storage changes—from an array to a linked list, or from a flat list to a filtered view. The Iterator pattern keeps traversal in one place so clients depend on <code>hasNext</code> / <code>next</code>, not on how songs are stored.</p>
      <h3>The analogy</h3>
      <p>A music player advances through a playlist one track at a time. You press next until nothing remains. You do not open the library file format or count slots yourself—the player’s cursor owns that detail.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use Iterator when clients need sequential access to elements without coupling to the collection’s internal structure, when you want a uniform traversal API across aggregates, or when multiple independent cursors may walk the same collection.</p>
      <h3>When not to use it</h3>
      <p>Skip a custom iterator when a simple array and a for-loop are enough and the storage will not change. Bidirectional seeking, mid-traversal removal, and tree walks need richer APIs than this unidirectional lesson shows.</p>
      <h3>Iterator vs. Visitor</h3>
      <p>Iterator focuses on accessing elements one by one without exposing representation. Visitor focuses on adding new operations over a structure of typed elements. Use Iterator to walk; use Visitor when the operation set grows across a fixed object structure.</p>
      <h2>Where you have seen this pattern</h2>
      <h3>java.util.Iterator and Iterable</h3>
      <p>Collections expose <code>iterator()</code> through <code>Iterable</code>. The enhanced for-loop is syntactic sugar over that contract.</p>
      <pre>{`List<String> titles = List.of("Aurora Drift", "Copper Static");
for (String title : titles) {
    System.out.println(title);
}
// Equivalent to:
Iterator<String> it = titles.iterator();
while (it.hasNext()) {
    System.out.println(it.next());
}`}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal Playlist iterator</h2>
      <p>Save this complete example as PlaylistDemo.java. The client’s <code>hasNext</code> / <code>next</code> usage mirrors your current playground cursor—unidirectional only.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
