import { useState } from 'react'
import {
  treeTypes,
  GRID_SIZE,
  defaultTreeType,
  defaultLastMessage,
  emptyPlantings,
  emptyCache,
  plantingAt,
  plantTree,
  resetForest,
  treeTypeMeta,
  sharedTypeCount,
  participants,
  livePlantUsage,
  javaSource,
} from './flyweightContent'
import type { TreeTypeId, Planting } from './flyweightContent'

export function FlyweightLab({ tab }: { tab: string }) {
  const [selectedType, setSelectedType] = useState<TreeTypeId>(defaultTreeType)
  const [plantings, setPlantings] = useState<Planting[]>(emptyPlantings)
  const [cache, setCache] = useState<TreeTypeId[]>(emptyCache)
  const [lastMessage, setLastMessage] = useState(defaultLastMessage)
  const selected = treeTypeMeta(selectedType)
  const plantedCount = plantings.length
  const typeCount = sharedTypeCount(cache)
  const liveJava = livePlantUsage(plantings, cache, lastMessage)
  const source = javaSource(plantings, cache)

  const chooseType = (next: TreeTypeId) => {
    setSelectedType(next)
    setLastMessage(`Selected ${treeTypeMeta(next).label} — click an empty cell to plant.`)
  }

  const plantAt = (row: number, col: number) => {
    const result = plantTree(plantings, cache, selectedType, row, col)
    setPlantings(result.plantings)
    setCache(result.cache)
    setLastMessage(result.message)
  }

  const restart = () => {
    const next = resetForest()
    setSelectedType(defaultTreeType)
    setPlantings(next.plantings)
    setCache(next.cache)
    setLastMessage(next.message)
  }

  const nextEmptyCell = () =>
    Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
      const row = Math.floor(index / GRID_SIZE)
      const col = index % GRID_SIZE
      return plantingAt(plantings, row, col) ? null : { row, col }
    }).find(Boolean)

  const plantNextEmpty = () => {
    const empty = nextEmptyCell()
    if (empty) plantAt(empty.row, empty.col)
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>Many trees. Few shared types.</h2>
          <p>Plant Oak and Pine on the grid. Planted count grows; shared TreeType count caps at two.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;FOREST FLYWEIGHT LAB</span>
          <button onClick={restart}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>EXTRINSIC POSITION · SHARED INTRINSIC TYPE</small>
            <div className={'forest-panel' + (plantedCount > 0 ? ' planted' : '')}>
              <div className="forest-stats" aria-label="Forest counters">
                <div>
                  <small>PLANTED</small>
                  <b>{plantedCount}</b>
                </div>
                <div>
                  <small>SHARED TYPES</small>
                  <b>{typeCount}</b>
                </div>
              </div>
              <div
                className="forest-grid"
                style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
                role="grid"
                aria-label="Forest planting grid"
              >
                {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
                  const row = Math.floor(index / GRID_SIZE)
                  const col = index % GRID_SIZE
                  const planting = plantingAt(plantings, row, col)
                  const occupied = Boolean(planting)
                  const meta = planting ? treeTypeMeta(planting.typeId) : null
                  return (
                    <button
                      key={index}
                      type="button"
                      role="gridcell"
                      className={'forest-cell' + (occupied ? ` filled ${planting!.typeId}` : '')}
                      aria-label={occupied
                        ? `${meta!.label} at row ${row}, column ${col}`
                        : `Empty cell row ${row}, column ${col}`}
                      aria-pressed={occupied}
                      onClick={() => plantAt(row, col)}
                    >
                      {occupied ? <span aria-hidden="true">{meta!.label === 'Oak' ? 'O' : 'P'}</span> : <span aria-hidden="true">·</span>}
                    </button>
                  )
                })}
              </div>
              <div className="forest-cache">
                <small>FACTORY CACHE</small>
                <b>{typeCount === 0 ? 'empty' : cache.map(id => treeTypeMeta(id).className).join(', ')}</b>
              </div>
            </div>
            <p>{lastMessage}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>CHOOSE A TREE TYPE</span></div>
            <h3>Intrinsic state lives once.</h3>
            <p>Oak and Pine are flyweights. Texture and color are shared; only the cell coordinates stay per planting.</p>
            <div className="ingredient-list parts-grid">
              {treeTypes.map(item => (
                <button
                  key={item.id}
                  className={selectedType === item.id ? 'picked' : ''}
                  aria-pressed={selectedType === item.id}
                  onClick={() => chooseType(item.id)}
                >
                  <b>{item.label}</b>
                  <small>{item.detail}</small>
                </button>
              ))}
            </div>
            <div className="step-label">02 <span>PLANT ON THE GRID</span></div>
            <div className="singleton-controls iterator-controls">
              <button
                className="primary"
                onClick={plantNextEmpty}
                disabled={plantedCount >= GRID_SIZE * GRID_SIZE}
              >
                Plant {selected.label} on next empty →
              </button>
              <button onClick={restart}>Reset</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>Create once, reuse forever</b><p>The first plant of a type creates its TreeType. Later plants of the same type are factory cache hits—shared types never exceed two.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>▧ &nbsp;Forest plantings</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Factory shares TreeType; Forest keeps (x, y) per planting\n'}</span>{liveJava}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Factory</span><small>{typeCount}/2 TYPES</small></div>
          <div className="trace" aria-live="polite">
            <div className="current"><span>→</span>{lastMessage}</div>
            <div><span>··</span>Planted trees: {plantedCount}</div>
            <div><span>··</span>Shared TreeTypes: {typeCount}{typeCount > 0 ? ` (${cache.map(id => treeTypeMeta(id).label).join(', ')})` : ''}</div>
            <div><span>··</span>Selected: {selected.className}</div>
          </div>
          <div className="controls">
            <button className="primary" onClick={plantNextEmpty} disabled={plantedCount >= GRID_SIZE * GRID_SIZE}>▶ Plant next empty</button>
            <button onClick={restart}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: duplicated intrinsic state</h2>
      <p>Without Flyweight, every tree on a forest map might carry its own copy of name, color, and texture. Ten thousand oaks mean ten thousand identical texture blobs. Memory balloons even though the heavy data is the same. Flyweight extracts that shared intrinsic state into a small set of objects and keeps only extrinsic state—here, grid position—on each context.</p>
      <h3>The analogy</h3>
      <p>A forestry plan stamps many oaks and pines on a map. The stamp for “Oak” exists once; each mark on the paper is just a coordinate that reuses that stamp. You do not redraw the oak artwork for every plot.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use Flyweight when you have large numbers of similar objects, most of the data can be shared, identity of each tiny instance is less important than sharing, and you can separate intrinsic (shared) from extrinsic (per-context) state.</p>
      <h3>When not to use it</h3>
      <p>Skip Flyweight when object counts are small, when almost every field is unique per instance, or when sharing would force awkward APIs that pass extrinsic state on every call. Premature sharing adds complexity without a memory win.</p>
      <h3>Flyweight vs. Singleton</h3>
      <p>Singleton means one instance of a type for the whole process. Flyweight means many contexts share a small pool of intrinsic objects—here many planted trees, at most two TreeTypes. You still have many Tree contexts; only the heavy shared data is reused.</p>
      <h3>Flyweight vs. Prototype</h3>
      <p>Prototype copies an existing object to make a new one. Flyweight reuses the same intrinsic object by reference. Planting another Oak does not clone OakTreeType; the factory returns the cached instance.</p>
      <h2>Where you have seen this idea</h2>
      <h3>Integer caching and String.intern</h3>
      <p>JDK boxed integers cache a range via <code>Integer.valueOf</code>, so many references can share one <code>Integer</code> instance. <code>String.intern()</code> similarly reuses string content from a pool. Those are flyweight-like sharing mechanisms—not a full forest factory—but they teach the same idea: share intrinsic data, keep context outside.</p>
      <pre>{`Integer a = Integer.valueOf(42);
Integer b = Integer.valueOf(42);
// a == b is often true for cached values — shared intrinsic box

String x = new String("oak").intern();
String y = "oak";
// interned strings can share the same pooled content`}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal Flyweight for a forest grid</h2>
      <p>Save this complete example as FlyweightDemo.java. <code>Species</code> owns appearance; the factory caches <code>TreeType</code> by enum. Plantings mirror the playground—shared types stay at most Oak and Pine.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
