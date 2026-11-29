import { useState } from 'react'
import { forms, javaLines } from './singletonContent'
import type { FormId } from './singletonContent'

export function SingletonLab({ tab }: { tab: string }) {
  const [form, setForm] = useState<FormId>('lazy')
  const [created, setCreated] = useState(false)
  const [region, setRegion] = useState('US East')
  const source = javaLines(form)
  const chooseForm = (next: FormId) => {
    setForm(next)
    setCreated(false)
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>One app configuration. Four ways to create it.</h2>
          <p>Choose an implementation, then create the one shared AppConfig instance.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;SINGLETON CREATION LAB</span>
          <button onClick={() => { setCreated(false); setRegion('US East') }}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>APPLICATION SETTINGS</small>
            <div className={created ? 'config' : 'config empty'}>
              <small>{created ? 'SINGLE SHARED INSTANCE' : form === 'eager' ? 'CREATED AT CLASS LOAD' : 'NOT CREATED YET'}</small>
              <b>AppConfig</b>
              <span>{created ? region : form === 'eager' ? 'Ready before first use' : 'Waiting for first use'}</span>
            </div>
            <p>{forms.find(item => item.id === form)?.summary}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>CHOOSE HOW IT IS CREATED</span></div>
            <h3>Same goal. Different creation strategies.</h3>
            <div className="ingredient-list">
              {forms.map(item => <button key={item.id} className={form === item.id ? 'picked' : ''} aria-pressed={form === item.id} onClick={() => chooseForm(item.id)}><b>{item.label}</b><small>{item.detail}</small></button>)}
            </div>
            <div className="singleton-controls">
              <button className="primary" disabled={created} onClick={() => setCreated(true)}>{created ? 'Instance created' : form === 'eager' ? 'Use the instance' : 'Create instance'}</button>
              <label className="region-control">App region
                <select value={region} onChange={event => setRegion(event.target.value)}>
                  <option>US East</option><option>EU West</option><option>Asia Pacific</option>
                </select>
              </label>
            </div>
            <div className="takeaway"><span>↳</span><div><b>What stays the same?</b><p>Every strategy is designed to expose one AppConfig instance. Only its initialization approach changes.</p></div></div>
          </div>
        </div>
        <div className="objects">
          <div className="step-label">02 <span>COMPARE THE TRADEOFFS</span></div>
          <div className="anatomy strategy-cards">
            {forms.map(item => <div key={item.id} className={form === item.id ? 'selected' : ''}><small>{item.label}</small><b>{item.timing}</b><p>{item.tradeoff}</p></div>)}
          </div>
        </div>
      </section>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The idea: control instance creation</h2>
      <p>A Singleton provides one instance of a class through a known access point. In this lesson, the example is an application configuration object. The pattern is about controlling how that instance is created and obtained; it does not make every class a good candidate for global state.</p>
      <h3>One example, several creation strategies</h3>
      <p>Eager initialization constructs the instance when the class is initialized. Lazy initialization waits until it is first requested. The initialization-on-demand holder idiom gives lazy initialization with thread safety through Java class initialization. Double-checked locking is another lazy option, but it requires a <code>volatile</code> field and careful synchronization. An enum constant is a concise JVM-managed singleton form.</p>
      <h3>When to use it</h3>
      <p>Use it when a process truly needs one coordinated instance and construction should be controlled. Prefer passing dependencies explicitly when practical; that keeps dependencies visible and makes tests easier.</p>
      <h3>When not to use it</h3>
      <p>A Singleton is a poor fit for per-request, per-user, or per-test values. Shared mutable state can make behavior harder to reason about, and a singleton instance is not automatically shared across separate JVMs or class loaders.</p>
      <h3>Singleton vs. Factory Method</h3>
      <p>Factory Method decides which product to create. Singleton controls the number of instances exposed by a class. A factory can provide access to a singleton, but the patterns answer different questions.</p>
      <h2>Where you have seen this pattern</h2>
      <h3>java.lang.Runtime</h3>
      <p><code>Runtime.getRuntime()</code> returns the runtime object for the current Java runtime environment.</p>
      <pre>{'Runtime first = Runtime.getRuntime();\nRuntime second = Runtime.getRuntime();\nSystem.out.println(first == second); // true'}</pre>
      <h3>An enum constant</h3>
      <p>An enum is a compact Java option when a singleton is appropriate. Its constant is initialized by the JVM and enum serialization preserves the constant identity.</p>
      <pre>{'public enum AppConfig {\n    INSTANCE;\n\n    private String region = "US East";\n}'}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Compare the Java implementations</h2>
      <p>Select a creation strategy in the playground to see the corresponding Java implementation here.</p>
      <pre><code>{source.map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
