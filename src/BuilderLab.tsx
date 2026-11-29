import { useState } from 'react'
import {
  cpuOptions,
  ramOptions,
  storageOptions,
  gpuOptions,
  emptySelection,
  resolveComputer,
  fluentConstruction,
  participants,
  javaSource,
  defaults,
} from './builderContent'
import type { BuilderSelection, CpuOption, RamOption, StorageOption, GpuOption } from './builderContent'

export function BuilderLab({ tab }: { tab: string }) {
  const [selection, setSelection] = useState<BuilderSelection>(emptySelection)
  const [built, setBuilt] = useState(false)
  const computer = resolveComputer(selection)
  const source = javaSource(selection)
  const liveJava = fluentConstruction(selection)

  const pick = <K extends keyof BuilderSelection>(key: K, value: BuilderSelection[K]) => {
    setSelection(current => ({ ...current, [key]: value }))
    setBuilt(false)
  }

  const reset = () => {
    setSelection(emptySelection())
    setBuilt(false)
  }

  const build = () => setBuilt(true)

  const partRows: { label: string; value: string; optional?: boolean }[] = [
    { label: 'CPU', value: built ? computer.cpu : selection.cpu ?? 'Unset → defaults to ' + defaults.cpu },
    { label: 'RAM', value: built ? computer.ram : selection.ram ?? 'Unset → defaults to ' + defaults.ram },
    { label: 'Storage', value: built ? computer.storage : selection.storage ?? 'Unset → defaults to ' + defaults.storage },
    { label: 'GPU', value: built ? (computer.gpu ?? 'None') : selection.gpu ?? 'Optional — unset means none', optional: true },
  ]

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>Configure a computer, one part at a time.</h2>
          <p>Choose CPU, RAM, storage, and an optional GPU. Build always succeeds with defaults for unset required parts.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;COMPUTER BUILDER LAB</span>
          <button onClick={reset}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>YOUR CUSTOM PC</small>
            <div className={'computer-case' + (built ? ' built' : '')}>
              <div className="computer-bezel">
                <span className={'bay' + (selection.cpu || built ? ' filled' : '')}>CPU</span>
                <span className={'bay' + (selection.ram || built ? ' filled' : '')}>RAM</span>
                <span className={'bay' + (selection.storage || built ? ' filled' : '')}>SSD</span>
                <span className={'bay' + (selection.gpu || (built && computer.gpu) ? ' filled' : '')}>GPU</span>
              </div>
              <b>Computer</b>
              <span>{built ? 'Built product' : 'Parts pending build()'}</span>
            </div>
            <div className={'config' + (built ? '' : ' empty')}>
              <small>{built ? 'COMPLETE CONFIGURATION' : 'CURRENT SELECTION'}</small>
              {partRows.map(row => (
                <p key={row.label} className="part-row">
                  <b>{row.label}</b>
                  <span>{row.value}</span>
                </p>
              ))}
            </div>
            <p>{built
              ? `${computer.cpu} · ${computer.ram} · ${computer.storage}${computer.gpu ? ` · ${computer.gpu}` : ''}`
              : 'The product appears only after build().'}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>CHOOSE THE PARTS</span></div>
            <h3>Fluent steps. One finished machine.</h3>
            <p>Required parts fall back to defaults on build. GPU stays optional.</p>
            <div className="step-label">CPU</div>
            <div className="ingredient-list parts-grid">
              {cpuOptions.map(option => (
                <button key={option} className={selection.cpu === option ? 'picked' : ''} aria-pressed={selection.cpu === option} onClick={() => pick('cpu', option as CpuOption)}>
                  <b>{option}</b><small>{option === defaults.cpu ? 'default' : 'option'}</small>
                </button>
              ))}
            </div>
            <div className="step-label">RAM</div>
            <div className="ingredient-list parts-grid">
              {ramOptions.map(option => (
                <button key={option} className={selection.ram === option ? 'picked' : ''} aria-pressed={selection.ram === option} onClick={() => pick('ram', option as RamOption)}>
                  <b>{option}</b><small>{option === defaults.ram ? 'default' : 'option'}</small>
                </button>
              ))}
            </div>
            <div className="step-label">Storage</div>
            <div className="ingredient-list parts-grid">
              {storageOptions.map(option => (
                <button key={option} className={selection.storage === option ? 'picked' : ''} aria-pressed={selection.storage === option} onClick={() => pick('storage', option as StorageOption)}>
                  <b>{option}</b><small>{option === defaults.storage ? 'default' : 'option'}</small>
                </button>
              ))}
            </div>
            <div className="step-label">GPU <span>OPTIONAL</span></div>
            <div className="ingredient-list parts-grid">
              {gpuOptions.map(option => (
                <button key={option} className={selection.gpu === option ? 'picked' : ''} aria-pressed={selection.gpu === option} onClick={() => pick('gpu', option as GpuOption)}>
                  <b>{option}</b><small>optional</small>
                </button>
              ))}
              <button className={selection.gpu === null ? 'picked' : ''} aria-pressed={selection.gpu === null} onClick={() => pick('gpu', null)}>
                <b>No GPU</b><small>omit</small>
              </button>
            </div>
            <div className="singleton-controls">
              <button className="primary" onClick={build}>{built ? 'Rebuilt with current parts' : 'Build Computer'}</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>Incomplete until build()</b><p>Unset CPU, RAM, and storage resolve to documented defaults. An unset GPU means the finished computer has no discrete GPU.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>▧ &nbsp;Fluent construction</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Live Builder chain for your selections\n'}</span>{'Computer pc =\n    ' + liveJava.replace(/\n/g, '\n    ') + ';'}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Build result</span><small>{built ? 'READY' : 'WAITING'}</small></div>
          <div className="trace" aria-live="polite">
            {built
              ? <div className="current"><span>01</span>Computer built → {computer.cpu} / {computer.ram} / {computer.storage}{computer.gpu ? ` / ${computer.gpu}` : ' (no GPU)'}</div>
              : <p>Select parts, then call build(). Defaults fill any unset required slots.</p>}
          </div>
          <div className="controls">
            <button className="primary" onClick={build}>▶ Build with defaults</button>
            <button onClick={reset}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: telescoping constructors</h2>
      <p>A computer needs CPU, RAM, and storage, plus optional extras such as a GPU. One constructor with every combination of parameters becomes hard to read and easy to misuse. Optional arguments force nulls, overloads, or long positional lists that hide which value is which.</p>
      <h3>The analogy</h3>
      <p>A PC shop walks you through choosing a processor, memory, disk, and optionally a graphics card. Nothing ships until checkout—the finished machine appears only when assembly completes. Builder mirrors that flow: configure step by step, then produce the product with <code>build()</code>.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <p>This lesson keeps the cast lean: Builder, Product, and client. A separate Director that orchestrates builders is out of scope here.</p>
      <h3>When to use it</h3>
      <p>Use Builder when an object has several required and optional parts, construction should stay readable, and you want a valid product only after an explicit build step. It fits configuration objects, request APIs, and other multi-field constructions.</p>
      <h3>When not to use it</h3>
      <p>Skip Builder for simple objects with one or two fields—a constructor or factory method is enough. Extra builder types add ceremony when there is little optional structure to express.</p>
      <h3>Builder vs. Factory Method</h3>
      <p>Factory Method specializes which product to create, usually in one call. Builder focuses on incremental construction of a complex object: many configuration steps, then <code>build()</code>. Factories choose a type; builders assemble a configured instance.</p>
      <h2>Where you have seen this pattern</h2>
      <h3>java.net.http.HttpRequest.Builder</h3>
      <p>The JDK HTTP client builds immutable requests with a fluent builder. You set method, URI, and headers, then call <code>build()</code> once.</p>
      <pre>{`HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://example.com"))
    .header("Accept", "application/json")
    .GET()
    .build();`}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal Builder for a Computer</h2>
      <p>Save this complete example as ComputerDemo.java. The client construction matches your current playground selections. Defaults for CPU, RAM, and storage live on the Builder; GPU stays optional.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
