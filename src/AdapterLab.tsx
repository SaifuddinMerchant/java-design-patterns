import { useState } from 'react'
import {
  targetApi,
  adaptee,
  adapterClass,
  defaultAttached,
  attemptPower,
  attachmentSummary,
  liveJava,
  participants,
  javaSource,
} from './adapterContent'
import type { PowerOutcome } from './adapterContent'

export function AdapterLab({ tab }: { tab: string }) {
  const [attached, setAttached] = useState(defaultAttached)
  const [outcome, setOutcome] = useState<PowerOutcome | null>(null)
  const source = javaSource(attached, outcome)
  const live = liveJava(attached, outcome)

  const tryPower = () => {
    setOutcome(attemptPower(attached))
  }

  const attach = () => {
    setAttached(true)
    setOutcome(null)
  }

  const detach = () => {
    setAttached(false)
    setOutcome(null)
  }

  const reset = () => {
    setAttached(defaultAttached)
    setOutcome(null)
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>Wrong plug. Right adapter.</h2>
          <p>Try the American plug alone (reject), attach the travel adapter, then draw power through the Target API.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;TRAVEL POWER ADAPTER LAB</span>
          <button onClick={reset}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>SOCKET · PLUG · ADAPTER</small>
            <div className={'adapter-panel' + (outcome?.ok ? ' powered' : '') + (outcome && !outcome.ok ? ' rejected' : '')}>
              <div className="adapter-slot">
                <small>TARGET</small>
                <b>{targetApi.label}</b>
                <span>{targetApi.interfaceName}.{targetApi.method}</span>
              </div>
              <div className="adapter-slot">
                <small>ADAPTEE</small>
                <b>{adaptee.label}</b>
                <span>{adaptee.className}.{adaptee.method}</span>
              </div>
              <div className="adapter-slot">
                <small>ADAPTER</small>
                <b>{attached ? adapterClass.className : '—'}</b>
                <span>{attached ? 'Wrapping the plug' : 'Not attached'}</span>
              </div>
              <div className="adapter-result">
                <small>LAST POWER</small>
                <b>{outcome ? outcome.message : '—'}</b>
              </div>
            </div>
            <div className="config">
              <small>COLLABORATOR SHAPE</small>
              <b>{attached ? adapterClass.className : adaptee.className}</b>
              <span>{attached ? `→ ${adaptee.className}` : '≠ EuropeanSocket'}</span>
            </div>
            <p>{attachmentSummary(attached)}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>SEE THE MISMATCH</span></div>
            <h3>Existing APIs that do not fit.</h3>
            <p>The hotel client calls <code>EuropeanSocket.providePower()</code>. The American plug only offers <code>output120V()</code>. Without a translator, the attempt is rejected.</p>
            <div className="step-label">02 <span>ATTACH OR DETACH</span></div>
            <div className="singleton-controls adapter-controls">
              <button className={attached ? 'picked' : 'primary'} onClick={attach} disabled={attached} aria-pressed={attached}>
                Attach {adapterClass.className}
              </button>
              <button onClick={detach} disabled={!attached}>Detach adapter</button>
            </div>
            <div className="step-label">03 <span>ATTEMPT POWER</span></div>
            <div className="singleton-controls adapter-controls">
              <button className="primary" onClick={tryPower}>Attempt providePower() →</button>
              <button onClick={reset}>Reset</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>Translate after the fact</b><p>Adapter implements the Target and forwards to the Adaptee. Bridge designs dual hierarchies up front; Adapter patches an existing mismatch.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>▧ &nbsp;Current wiring</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Object Adapter: Target face, Adaptee inside\n'}</span>{live}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Translation</span><small>{outcome ? (outcome.ok ? 'POWERED' : 'REJECTED') : (attached ? 'READY' : 'MISMATCH')}</small></div>
          <div className="trace" aria-live="polite">
            <div className="current"><span>→</span>{attachmentSummary(attached)}</div>
            {outcome
              ? <div><span>··</span>{outcome.trace}</div>
              : <div><span>··</span>{attached ? 'Press Attempt — Target call goes through TravelAdapter' : 'Press Attempt — socket rejects the bare American plug'}</div>}
            <div><span>··</span>Target {targetApi.method} · Adaptee {adaptee.method}</div>
          </div>
          <div className="controls">
            <button className="primary" onClick={tryPower}>▶ Attempt power</button>
            <button onClick={reset}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: incompatible interfaces</h2>
      <p>You already have a useful class, but its method names and shape do not match what the client expects. Rewriting the legacy plug—or forking every client—is expensive. Adapter inserts a translator that speaks the Target API while wrapping the Adaptee.</p>
      <h3>The analogy</h3>
      <p>A European hotel socket expects one pin layout and power contract. An American plug will not fit. A travel adapter presents the socket face the hotel expects and forwards energy to the American plug inside. That is object Adapter: composition, not inheritance.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use Adapter when you must reuse an existing class whose interface does not match the one your code already depends on—third-party SDKs, legacy APIs, or library types that almost fit.</p>
      <h3>When not to use it</h3>
      <p>Skip Adapter when you control both sides and can redesign a shared interface up front (that may be Bridge), or when you only need a simpler façade over a subsystem (that may be Facade). Do not invent an Adapter for a single one-off method rename inside code you own.</p>
      <h3>Adapter vs. Bridge</h3>
      <p>Adapter repairs incompatible interfaces after the fact. Bridge plans two hierarchies—abstraction and implementation—to grow independently from the start. One is a compatibility patch; the other is an extensibility design.</p>
      <h3>Adapter vs. Facade</h3>
      <p>Facade simplifies access to a whole subsystem behind one entry point. Adapter translates one interface into another so an existing object becomes usable. This lab has one plug and one socket—not a home-theater stack to hide.</p>
      <h2>Where you have seen this pattern</h2>
      <h3>InputStreamReader and Arrays.asList</h3>
      <p><code>InputStreamReader</code> adapts a byte <code>InputStream</code> to a character <code>Reader</code>. <code>Arrays.asList</code> adapts an array to a <code>List</code> view. Both keep the original object and present a different contract clients already understand.</p>
      <pre>{`// bytes → characters
Reader reader = new InputStreamReader(inputStream, StandardCharsets.UTF_8);

// array → List view
List<String> titles = Arrays.asList("Harbor", "Aurora", "Copper");`}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal Adapter for a travel power plug</h2>
      <p>Save this complete example as AdapterDemo.java. Attachment and the last power attempt mirror your current playground state—TravelAdapter implements EuropeanSocket and forwards to AmericanPlug.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
