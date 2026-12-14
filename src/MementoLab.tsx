import { useState } from 'react'
import { initialText, javaSource } from './mementoContent'
import type { DocumentSnapshot } from './mementoContent'

export function MementoLab({ tab }: { tab: string }) {
  const [text, setText] = useState(initialText)
  const [snapshots, setSnapshots] = useState<DocumentSnapshot[]>([])
  const [trace, setTrace] = useState('Edit the document, then save a snapshot.')

  function save() {
    const id = snapshots.length + 1
    setSnapshots([...snapshots, { id, text }])
    setTrace(`TextEditor.createSnapshot() → SnapshotHistory.save(snapshot ${id})`)
  }

  function restore(snapshot: DocumentSnapshot) {
    setText(snapshot.text)
    setTrace(`SnapshotHistory.get(snapshot ${snapshot.id}) → TextEditor.restore(snapshot ${snapshot.id})`)
  }

  function reset() {
    setText(initialText)
    setSnapshots([])
    setTrace('Edit the document, then save a snapshot.')
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title"><div><h2>Save a moment. Restore it later.</h2><p>Edit the text, save snapshots, and restore any saved version. Saving and restoring are explicit actions.</p></div><small className="badge">● INTERACTIVE PLAYGROUND</small></div>
      <section className="lab">
        <div className="lab-top"><span>● &nbsp;TEXT EDITOR SNAPSHOTS</span><button onClick={reset}>↺ Reset</button></div>
        <div className="coffee-grid">
          <div className="scene">
            <label htmlFor="memento-text"><small>TEXT EDITOR · ORIGINATOR</small></label>
            <textarea id="memento-text" className="memento-editor" value={text} onChange={event => { setText(event.target.value); setTrace('TextEditor.setText() → document changed; saved snapshots stay unchanged.') }} rows={6} />
            <p>Current text · {text.length} UTF-16 code units</p>
            <div className="config"><small>OBJECT RELATIONSHIP</small><b>TextEditor → DocumentSnapshot</b><span>SnapshotHistory stores snapshots and returns one to the editor.</span></div>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>SAVE A SNAPSHOT</span></div>
            <h3>Capture the current text.</h3><p>The editor creates a snapshot; history keeps it without modifying its contents.</p>
            <button className="primary" onClick={save}>Save snapshot</button>
            <div className="step-label">02 <span>RESTORE A SNAPSHOT</span></div>
            <p>Restoring replaces the current text, including unsaved edits. Snapshots remain available.</p>
            <div className="ingredient-list">{snapshots.length ? snapshots.map(snapshot => <button key={snapshot.id} onClick={() => restore(snapshot)} aria-label={`Restore snapshot ${snapshot.id}`}><b>Restore snapshot {snapshot.id}</b><small>Saved version {snapshot.id}</small></button>) : <p>No snapshots saved yet.</p>}</div>
            <p>Saved snapshots: {snapshots.length} · Saved text total: {snapshots.reduce((total, snapshot) => total + snapshot.text.length, 0)} UTF-16 code units</p>
            <p>Text length illustrates retained content, not actual memory usage. Snapshots last only until reset or reload.</p>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel"><div className="panel-heading"><span>Snapshot flow</span><small>JAVA</small></div><pre><code>{`history.save(editor.createSnapshot());\n// Later, choose a saved snapshot:\neditor.restore(history.get(index));`}</code></pre><div className="code-foot">Equivalent Java · simulated locally in TypeScript</div></section>
        <section className="trace-panel"><div className="panel-heading"><span>Last action</span></div><div className="trace" aria-live="polite">{trace}</div><div className="controls"><button onClick={reset}>Reset</button></div></section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: return to an earlier state</h2><p>A user may want to recover an earlier draft after several edits. Letting history directly read and rebuild the editor’s internal state couples it to the editor’s implementation. Instead, the editor captures its own state in a memento and knows how to restore it.</p>
      <h3>The analogy</h3><p>Imagine a writer saving copies of a draft in a filing cabinet. Each copy preserves the draft as it was when saved. The cabinet stores the copies; the writer can retrieve one and use it to restore an earlier draft. The writer is the originator, each copy is a memento, and the cabinet is the caretaker.</p>
      <h2>Pattern anatomy</h2><div className="anatomy"><div><small>Originator</small><b>TextEditor</b><p>Owns the text and creates and restores snapshots.</p></div><div><small>Memento</small><b>DocumentSnapshot</b><p>Captures the text at one point in time.</p></div><div><small>Caretaker</small><b>SnapshotHistory</b><p>Stores snapshots and returns a chosen one without inspecting its contents.</p></div></div>
      <h3>The memory tradeoff</h3><p>Full snapshots make restoration straightforward: replace the current state with the saved state. But preserving many versions of a large document can retain substantial memory. The playground counts saved text units to illustrate growth; Java strings may share storage and actual memory use varies. For mutable state, a snapshot must copy or otherwise isolate the parts that can change.</p><p>Applications can limit history, save less often, or store differences between versions. Those approaches reduce retained data but add complexity: reconstructing a version can require applying multiple changes, and a history limit can discard versions users wanted.</p>
      <h3>When to use it</h3><p>Use Memento when an object must restore earlier internal state while keeping the caretaker independent of its representation. For simple state or when no restoration is needed, direct code may be clearer.</p>
      <h3>Memento vs. Command</h3><p>Command packages an action; Memento captures state. A command can hold a memento to restore the prior state when undone. This playground restores selected snapshots rather than maintaining automatic undo and redo.</p>
      <h2>Where you have seen this idea</h2><p>Editor version history and game save points illustrate restoring saved state, although their actual implementations may use files, differences, or other techniques rather than the exact Memento structure shown here.</p>
    </article>
    <article hidden={tab !== 'Java implementation'}><h2>Snapshots in Java</h2><p>Save this complete example as MementoDemo.java. Strings are immutable, so each snapshot safely retains its text when the editor receives a new string. The nested memento keeps its contents private from the caretaker.</p><pre><code>{javaSource}</code></pre></article>
  </>
}
