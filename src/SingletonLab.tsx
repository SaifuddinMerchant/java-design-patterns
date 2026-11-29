import { useEffect, useRef, useState } from 'react'
import { clients, execution, forms, javaLines, participants, regions, snippetLines } from './singletonContent'
import type { ClientName, FormId, RegionId } from './singletonContent'

export function SingletonLab({ tab }: { tab: string }) {
  const [requests, setRequests] = useState<ClientName[]>([])
  const [form, setForm] = useState<FormId>('lazy')
  const [region, setRegion] = useState<RegionId>('us-east')
  const [step, setStep] = useState(-1)
  const [answer, setAnswer] = useState('')
  const [before, setBefore] = useState(false)
  const tracePane = useRef<HTMLDivElement>(null)
  const { created, trace } = execution(requests, form, region)
  const current = step >= 0 ? trace[step] : undefined
  const snippet = snippetLines(requests, form, region)
  const source = javaLines(requests, form, region)
  const asked = [...new Set(requests)]
  useEffect(() => {
    const pane = tracePane.current
    const line = pane?.querySelector('.current')
    if (!pane || !(line instanceof HTMLElement)) return
    const paneRect = pane.getBoundingClientRect()
    const lineRect = line.getBoundingClientRect()
    if (lineRect.bottom > paneRect.bottom) pane.scrollTop += lineRect.bottom - paneRect.bottom
    else if (lineRect.top < paneRect.top) pane.scrollTop -= paneRect.top - lineRect.top
  }, [step])

  const update = (next: ClientName[], nextForm = form, nextRegion = region) => {
    setRequests(next)
    setForm(nextForm)
    setRegion(nextRegion)
    setStep(-1)
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>One configuration. Every service.</h2>
          <p>Ask from different clients and watch them receive the same object.</p>
        </div>
        <small className="badge">● LIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;THE CONFIG LAB</span>
          <button onClick={() => update([], 'lazy', 'us-east')}>↺ Reset lab</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>ONE CONFIGURATION FOR THE PROCESS</small>
            <div className={created ? 'config' : 'config empty'}>
              <small>{created ? 'SINGLETON · #1' : 'NO INSTANCE YET'}</small>
              <b>AppConfig</b>
              <span>{created ? region : 'Waiting for the first call'}</span>
            </div>
            <div className="client-row">
              {clients.map(client => <span key={client.name} className={requests.includes(client.name) ? 'linked' : ''}>{client.name}</span>)}
            </div>
            <strong>{created ? 'Shared by every caller' : 'Nothing has been constructed'}</strong>
            <p>{form === 'eager' ? 'This form exists before the first call.' : 'The first call creates it. Later calls reuse it.'}</p>
            <div className="price">{created ? '#1' : '—'} <small>instance id</small></div>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>CHOOSE THE FORM</span></div>
            <h3>One door into the instance.</h3>
            <p>Each form constructs once. The difference is when that happens.</p>
            <div className="ingredient-list">
              {forms.map(item => <button key={item.id} className={form === item.id ? 'picked' : ''} aria-pressed={form === item.id} onClick={() => update(requests, item.id)}><b>{item.label}</b><small>{item.detail}</small></button>)}
            </div>
            <div className="step-label">02 <span>ASK A SERVICE</span></div>
            <div className="ingredient-list">
              {clients.map(client => <button key={client.name} onClick={() => update([...requests, client.name])}><b>{client.name}</b><small>{client.detail}</small><span>+</span></button>)}
            </div>
            <div className="step-label">03 <span>CHANGE THE SHARED REGION</span></div>
            <div className="ingredient-list">
              {regions.map(item => <button key={item.id} className={region === item.id ? 'picked' : ''} aria-pressed={region === item.id} onClick={() => update(requests, form, item.id)}><b>{item.label}</b><small>{item.id}</small></button>)}
            </div>
            <button className="remove" disabled={!requests.length} onClick={() => update(requests.slice(0, -1))}>↶ Remove last request</button>
          </div>
        </div>
        <div className="objects">
          <div className="step-label">04 <span>INSPECT THE INSTANCE</span><small>Clients → singleton</small></div>
          <div className="chain">
            {asked.map(name => <div className="chain-item" key={name}>
              <div className={'object' + (current?.target === name ? ' executing' : '')}>
                <small>CLIENT{current?.target === name ? ' • ACTIVE' : ''}</small>
                <b>{name}</b>
                <span>{requests.filter(item => item === name).length} call{requests.filter(item => item === name).length === 1 ? '' : 's'} · holds #1</span>
              </div>
              <span className="arrow">→</span>
            </div>)}
            <div className="chain-item">
              <div className={'object base' + (current?.target === 'instance' ? ' executing' : '')}>
                <small>SINGLETON{current?.target === 'instance' ? ' • ACTIVE' : ''}</small>
                <b>AppConfig</b>
                <span>{created ? `#1 · ${region}` : 'not created'}</span>
              </div>
            </div>
          </div>
          <p>↳ Clients keep a reference to one AppConfig. A second <code>new</code> would be a different object, and a region change would not reach it.</p>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>▧ &nbsp;Your calls</span><small>JAVA</small></div>
          <pre><code>{snippet.map((line, index) => <span key={index} className={current && line.focus === current.focus ? 'highlight' : ''}>{line.text}{'\n'}</span>)}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Execution trace</span><small>{step < 0 ? 'READY' : `${step + 1} / ${trace.length}`}</small></div>
          <div className="trace" aria-live="polite" ref={tracePane}>
            {step < 0 ? <p>Follow getInstance from each service<br />and see which object comes back.</p> : trace.slice(0, step + 1).map((item, index) => <div className={index === step ? 'current' : ''} key={index}><span>{String(index + 1).padStart(2, '0')}</span>{item.text}</div>)}
          </div>
          <div className="controls">
            <button className="primary" onClick={() => setStep(trace.length - 1)}>▶ Trace access</button>
            <button disabled={step < 0} aria-label="Previous execution step" onClick={() => setStep(step - 1)}>←</button>
            <button disabled={step === trace.length - 1} onClick={() => setStep(step + 1)}>Step →</button>
          </div>
        </section>
      </div>
      <div className="takeaway"><span>↳</span><div><b>Notice what didn’t multiply?</b><p>Another service can ask for configuration without creating another copy to drift out of date.</p></div></div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: copies that drift apart</h2>
      <p>Checkout, billing, and audit each need the deployment region. Constructing <code>new AppConfig()</code> inside each service creates three objects. A region change in one service never reaches the others.</p>
      <h3>The analogy</h3>
      <p>One master schedule hangs in the office. Updating that sheet changes what everyone reads. Handing out photocopies means later corrections stay on a single copy.</p>
      <button className="secondary" onClick={() => setBefore(!before)}>Show {before ? 'with Singleton' : 'without Singleton'}</button>
      <pre>{before
        ? 'AppConfig checkout = new AppConfig();\nAppConfig billing = new AppConfig();\ncheckout.setRegion("eu-west");\n// billing.getRegion() is still us-east.'
        : 'AppConfig checkout = AppConfig.getInstance();\nAppConfig billing = AppConfig.getInstance();\ncheckout.setRegion("eu-west");\n// billing.getRegion() is eu-west.'}</pre>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use it when a process truly has one shared resource, such as the JVM runtime or configuration that must not diverge between modules. Callers still receive an object they can pass around.</p>
      <h3>When not to use it</h3>
      <p>Skip it for per-request, per-user, or per-test values. A shared instance passed in by the caller is easier to replace than a hard-wired accessor. Global mutable state hides dependencies and complicates tests. A stateless helper can be a static utility, which does not pretend to manage an object lifetime.</p>
      <h3>Singleton vs. Factory Method</h3>
      <p>Factory Method lets a subclass decide which product to create, and each call can return a new object. Singleton closes construction so every call returns the same object. A factory may hide how a singleton is obtained, but the patterns answer different questions: what to create, versus how many exist.</p>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>One constructor call. Many readers.</h2>
      <p>Save this complete example as {form === 'enum' ? 'AppConfig.java' : 'ConfigDemo.java'}. The client follows the services and region in the playground. Stepping through the trace highlights the matching lines. A nested holder initializes safely on first use; a hand-rolled double-checked lock is easy to publish before construction finishes.</p>
      <pre><code>{source.map((line, index) => <span key={index} className={current && line.focus === current.focus ? 'highlight' : ''}>{line.text}{'\n'}</span>)}</code></pre>
      <h2>Where You Have Already Seen This Pattern</h2>
      <h3>java.lang.Runtime</h3>
      <p>Runtime is the singleton. <code>getRuntime()</code> is the accessor, and application code is the client. A second call returns the same object. The platform owns the constructor, so this is one runtime for the process in ordinary application code. A class you write is one instance per class loader: two loaders can each hold a copy.</p>
      <pre>{'Runtime first = Runtime.getRuntime();\nRuntime second = Runtime.getRuntime();\nSystem.out.println(first == second);'}</pre>
      <h3>An enum constant</h3>
      <p>The JVM creates an enum constant once, the first time the enum is used. That form resists the reflection and serialization paths that can construct a second classic singleton. It is still shared mutable state when its fields change. The Gang of Four form is a class with a private constructor and a static instance. The enum is a Java idiom for the same intent.</p>
      <pre>{'public enum Settings {\n    INSTANCE;\n\n    private String region = "us-east";\n\n    public String getRegion() { return region; }\n}'}</pre>
    </article>
    <article hidden={tab !== 'Knowledge check'}>
      <small className="badge">PUT IT INTO PRACTICE</small>
      <h2>A flag three services must share</h2>
      <p>Checkout, billing, and audit must observe the same feature-flag change. Each service currently constructs its own configuration, so a flag flipped in billing never reaches checkout. Which pattern fits best?</p>
      <div className="answers">
        {['Singleton', 'Prototype', 'Factory Method'].map(choice => <button key={choice} className={answer === choice ? 'chosen' : ''} onClick={() => setAnswer(choice)}>{choice}<span>→</span></button>)}
      </div>
      {answer && <div className="feedback" role="status">{answer === 'Singleton'
        ? 'Correct. One configuration is created, and every service receives that object, so the flag change is shared. The trade-off is global mutable state, which is harder to replace in a test.'
        : answer === 'Prototype'
          ? 'Try again. Prototype copies an existing object. Those copies would diverge when the flag changes.'
          : 'Try again. Factory Method specializes creation and can return a new object on each call. It does not by itself keep a single shared instance.'}</div>}
      <h2>Your quick revision card</h2>
      <div className="revision">
        <b>One instance. One door in.</b>
        <p>Intent: ensure a class has only one instance, with a global point of access.</p>
        <p>Problem: separate constructions drift apart.</p>
        <p>Solution: private constructor, one stored instance, static access.</p>
        <p>Java example: Runtime.getRuntime(), or an enum with one constant.</p>
        <p>Trade-off: shared mutable state is hard to replace in tests.</p>
        <p>Commonly confused with: Factory Method, which creates objects rather than limiting how many exist.</p>
      </div>
    </article>
  </>
}
