import { useState } from 'react'
import {
  availableLogistics,
  initialLab,
  resetLab,
  selectLogistics,
  addRail,
  planDelivery,
  logisticsMeta,
  participants,
  liveClientUsage,
  javaSource,
} from './factoryMethodContent'
import type { LabState, LogisticsId } from './factoryMethodContent'

export function FactoryMethodLab({ tab }: { tab: string }) {
  const [lab, setLab] = useState<LabState>(initialLab)
  const selected = logisticsMeta(lab.selected)
  const hasRun = lab.trace.length > 0
  const liveJava = liveClientUsage(lab)
  const source = javaSource(lab)
  const options = availableLogistics(lab.railAdded)

  const choose = (id: LogisticsId) => setLab(current => selectLogistics(current, id))
  const plan = () => setLab(current => planDelivery(current))
  const addRailCreator = () => setLab(current => addRail(current))
  const restart = () => setLab(resetLab())

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>One workflow. Subclasses choose the transport.</h2>
          <p>Pick a logistics company and plan a delivery. The shared steps stay put; only createTransport() changes.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;LOGISTICS FACTORY METHOD LAB</span>
          <button onClick={restart}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>CREATOR SUBCLASS DECIDES THE PRODUCT</small>
            <div className={'logistics-panel' + (hasRun ? ' delivered' : '')} aria-label="Object diagram">
              <div className="logistics-node shared">
                <small>CREATOR · SHARED</small>
                <b>Logistics</b>
                <span>planDelivery() · createTransport()*</span>
              </div>
              <div className="logistics-arrow" aria-hidden="true">↓ extends</div>
              <div className="logistics-creators">
                {options.map(item => (
                  <div key={item.id} className={'logistics-node creator' + (lab.selected === item.id ? ' active' : '')} aria-current={lab.selected === item.id ? 'true' : undefined}>
                    <small>{lab.selected === item.id ? 'SELECTED' : 'CREATOR'}</small>
                    <b>{item.creatorClass}</b>
                  </div>
                ))}
              </div>
              <div className="logistics-arrow" aria-hidden="true">{hasRun ? `↓ new ${selected.productClass}()` : '↓ creates'}</div>
              <div className={'logistics-node product' + (hasRun ? ' active' : '')}>
                <small>PRODUCT · Transport</small>
                <b>{hasRun ? selected.productClass : '—'}</b>
                <span>{hasRun ? selected.deliverMessage : 'No delivery planned yet'}</span>
              </div>
            </div>
            <p>{lab.message}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>CHOOSE A LOGISTICS COMPANY</span></div>
            <h3>Same client call. Different transport.</h3>
            <p>Each concrete creator overrides createTransport(). The client only ever calls planDelivery().</p>
            <div className="ingredient-list parts-grid">
              {options.map(item => (
                <button
                  key={item.id}
                  className={lab.selected === item.id ? 'picked' : ''}
                  aria-pressed={lab.selected === item.id}
                  onClick={() => choose(item.id)}
                >
                  <b>{item.label}</b>
                  <small>{item.detail}</small>
                </button>
              ))}
            </div>
            <div className="step-label">02 <span>PLAN A DELIVERY</span></div>
            <div className="singleton-controls iterator-controls">
              <button className="primary" onClick={plan}>Plan delivery with {selected.label} →</button>
              <button onClick={addRailCreator} disabled={lab.railAdded}>
                {lab.railAdded ? 'RailLogistics added' : '+ Add RailLogistics (new subclass)'}
              </button>
              <button onClick={restart}>Reset</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>Extend by subclassing</b><p>Adding Rail means a new creator and a new product. Logistics.planDelivery() is not edited, and no client branches on transport type.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>▧ &nbsp;Client usage</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Client depends on Logistics, never on Truck or Ship\n'}</span>{liveJava}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Execution trace</span><small>{hasRun ? `${lab.trace.length} STEPS` : 'IDLE'}</small></div>
          <div className="trace" aria-live="polite">
            {hasRun
              ? lab.trace.map((step, index) => (
                <div key={index} className={index === lab.trace.length - 1 ? 'current' : undefined}>
                  <span>{step.kind === 'shared' ? 'SH' : step.kind === 'creator' ? 'FM' : 'PR'}</span>{step.text}
                </div>
              ))
              : <div className="current"><span>→</span>{lab.message}</div>}
            {hasRun && <div><span>··</span>SH = shared · FM = factory method (subclass) · PR = product</div>}
          </div>
          <div className="controls">
            <button className="primary" onClick={plan}>▶ Plan delivery</button>
            <button onClick={restart}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: branching on transport type</h2>
      <p>A logistics app starts with trucks. Client code says <code>if (mode.equals("road")) new Truck()</code>. When ships arrive, every place that plans a delivery grows another branch; when trains arrive, it grows again. The packing and routing steps are identical, yet they get copied or tangled with creation logic. Factory Method keeps the workflow in one place and moves the “which product?” decision into subclasses.</p>
      <h3>The analogy</h3>
      <p>A shipping broker follows the same checklist for every order: pack, plan the route, hand off. Which vehicle shows up depends on the regional office. The road office sends a truck; the sea office sends a ship. The checklist never changes, and a new rail office can open without rewriting it.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <p>The client holds a <code>Logistics</code> reference and calls <code>planDelivery()</code>. It never names <code>Truck</code>, <code>Ship</code>, or <code>Train</code>. In the playground, the shared step is labelled SH, the overridden creation step FM, and the products PR.</p>
      <h3>When to use it</h3>
      <p>Use Factory Method when a class cannot anticipate which concrete type it will create, when subclasses should decide, or when you want a shared workflow to stay closed for modification while new products are added by extension. Frameworks use it for extension points: the base class owns the algorithm, and subclasses supply the object.</p>
      <h3>When not to use it</h3>
      <p>If you only have two or three product types that rarely change, a plain <code>switch</code> or an enum-based factory is often clearer. Factory Method adds a creator hierarchy, so it pays off only when subclassing is already natural or new products arrive regularly. It is also easy to overuse: a static helper that returns an object does not need a class hierarchy.</p>
      <h3>Factory Method vs. Builder</h3>
      <p>Factory Method decides which product to create, usually in one call, and lets a subclass choose it. Builder assembles one complex object step by step and finishes with <code>build()</code>. A factory picks a type; a builder configures an instance.</p>
      <h3>Factory Method vs. Abstract Factory</h3>
      <p>Factory Method creates one product through an overridable method. Abstract Factory creates a family of related products that must work together, such as a button and a checkbox in the same theme. Abstract Factory is often implemented with several factory methods, but its intent is families, not a single product.</p>
      <h3>Factory Method vs. static factory methods</h3>
      <p>A static method such as <code>Calendar.getInstance()</code> or <code>Integer.valueOf()</code> is often called a “factory method”, but it is not the GoF pattern. There is no creator subclass overriding a creation step. The GoF pattern depends on inheritance and polymorphism; a static factory is just a named constructor.</p>
      <h2>Where you have seen this idea</h2>
      <h3>Collection.iterator() and Iterable.iterator()</h3>
      <p>Each collection decides which <code>Iterator</code> it returns. <code>Iterable.iterator()</code> is the factory method, the collection class is the concrete creator, and the returned iterator type is the concrete product. The shared client code, such as an enhanced <code>for</code> loop, calls the same method on every collection. This is the closest everyday match to the canonical shape.</p>
      <pre>{`List<String> list = new ArrayList<>();
Set<String> set = new HashSet<>();

Iterator<String> a = list.iterator(); // ArrayList's iterator
Iterator<String> b = set.iterator();  // HashSet's iterator

for (String item : list) { }  // client uses only Iterable/Iterator`}</pre>
      <h3>URL.openConnection() and URLStreamHandler</h3>
      <p><code>URL</code> delegates to a <code>URLStreamHandler</code>, whose <code>openConnection(URL)</code> method is abstract. Each protocol handler returns its own <code>URLConnection</code>, such as an <code>HttpURLConnection</code> for http. The creator-product split is real, though URL itself is not abstract and handlers are looked up by protocol, so it differs from the textbook shape.</p>
      <pre>{`URL url = URI.create("https://example.com").toURL();
URLConnection connection = url.openConnection();
// the protocol's handler decided which URLConnection to create`}</pre>
      <h3>Similar, but not Factory Method: Calendar.getInstance()</h3>
      <p><code>Calendar.getInstance()</code> and <code>NumberFormat.getInstance()</code> are static factory methods that choose an implementation internally. They hide construction, which is useful, but no subclass overrides a creation step, so treat them as a related idea rather than a direct implementation.</p>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal Factory Method for logistics</h2>
      <p>Save this complete example as LogisticsDemo.java. <code>Logistics.planDelivery()</code> is the shared workflow; <code>createTransport()</code> is the factory method each concrete creator overrides. The client matches your current playground selection{lab.railAdded ? ', and RailLogistics plus Train are included because you added them' : ''}.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
