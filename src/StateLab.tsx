import { useState } from 'react'
import {
  INITIAL_STOCK,
  initialMachine,
  insertCoin,
  ejectCoin,
  selectItem,
  resetMachine,
  stateMeta,
  participants,
  liveMachineUsage,
  javaSource,
} from './stateContent'
import type { MachineSnapshot } from './stateContent'

export function StateLab({ tab }: { tab: string }) {
  const [machine, setMachine] = useState<MachineSnapshot>(initialMachine)
  const meta = stateMeta(machine.state)
  const liveJava = liveMachineUsage(machine)
  const source = javaSource(machine)
  const panelTone =
    machine.state === 'SoldOut' ? ' empty' : machine.last?.accepted ? ' active' : ''

  const onInsert = () => setMachine(current => insertCoin(current))
  const onEject = () => setMachine(current => ejectCoin(current))
  const onSelect = () => setMachine(current => selectItem(current))
  const onReset = () => setMachine(resetMachine())

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>Same actions. Different outcomes by state.</h2>
          <p>Insert, eject, or select. The machine—not you—transitions between Idle, HasCoin, Sold, and SoldOut.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;VENDING STATE LAB</span>
          <button onClick={onReset}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>CONTEXT HOLDS CURRENT STATE</small>
            <div className={'vending-panel' + panelTone}>
              <div className="vending-state">
                <small>CURRENT STATE</small>
                <b>{meta.className}</b>
                <span>{machine.state}</span>
              </div>
              <div className="vending-stock">
                <small>STOCK</small>
                <b>{machine.stock}</b>
                <span>of {INITIAL_STOCK} initial</span>
              </div>
              <div className="vending-result">
                <small>LAST ACTION</small>
                <b>{machine.last ? (machine.last.accepted ? 'Accepted' : 'Rejected') : '—'}</b>
                <span>{machine.last ? `by ${stateMeta(machine.last.handler).className}` : 'No action yet'}</span>
              </div>
            </div>
            <div className="config">
              <small>COLLABORATOR SHAPE</small>
              <b>VendingMachine</b>
              <span>→ State ({meta.className})</span>
            </div>
            <p>{machine.last?.message ?? 'Same insert / eject / select methods. Outcomes follow the current state.'}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>DRIVE THE MACHINE</span></div>
            <h3>Internal transitions—not client-picked algorithms.</h3>
            <p>You never install <code>HasCoinState</code> the way Strategy picks Credit Card. Insert and select move the machine through its own states.</p>
            <div className="singleton-controls iterator-controls state-controls">
              <button className="primary" onClick={onInsert}>Insert coin →</button>
              <button onClick={onEject}>Eject coin</button>
              <button onClick={onSelect}>Select item</button>
              <button onClick={onReset}>Reset</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>Same method, different behavior</b><p>Idle rejects select; HasCoin accepts it and passes through Sold. SoldOut rejects purchase actions until reset restores stock.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>⌁ &nbsp;Machine usage</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Context forwards every action to the current State object\n'}</span>{liveJava}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Transition</span><small>{machine.last ? (machine.last.accepted ? 'OK' : 'REJECT') : 'READY'}</small></div>
          <div className="trace" aria-live="polite">
            <div className="current"><span>→</span>state = {meta.className}</div>
            {machine.last
              ? <>
                <div><span>··</span>{machine.last.action} handled by {stateMeta(machine.last.handler).className}</div>
                {machine.last.viaSold && <div><span>··</span>dispensed through Sold before settling on {machine.state}</div>}
                <div><span>··</span>{machine.last.message}</div>
              </>
              : <div><span>··</span>Press Insert, Eject, or Select — outcomes depend on {machine.state}</div>}
            <div><span>··</span>stock {machine.stock} · Context → State (machine initiates transitions)</div>
          </div>
          <div className="controls">
            <button className="primary" onClick={onInsert}>▶ Insert</button>
            <button onClick={onEject}>Eject</button>
            <button onClick={onSelect}>Select</button>
            <button onClick={onReset}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: flags and switch explosion</h2>
      <p>Without State objects, a vending machine piles up booleans and nested conditionals—<code>hasCoin</code>, <code>soldOut</code>, <code>dispensing</code>—until every action rechecks every flag. Adding a new lifecycle step edits the same giant method again. The State pattern replaces that tangle with one context and concrete states that own the behavior for each action.</p>
      <h3>The analogy</h3>
      <p>A coin-slot machine answers insert, eject, and select differently depending on where it is in its lifecycle. You do not swap “payment algorithms” from outside; the machine itself moves Idle → HasCoin → Sold → Idle or SoldOut.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use State when an object’s behavior depends on its lifecycle and the same operations should succeed or fail differently as it transitions—workflow steps, connection phases, UI modes that own their rules.</p>
      <h3>When not to use it</h3>
      <p>Skip State when there is only one mode, or when the “choices” are client-selected algorithms with no internal transitions. A simple enum switch can be clearer than a state hierarchy for a tiny, stable machine.</p>
      <h3>State vs. Strategy</h3>
      <p>Strategy is chosen by the client: you pick Credit Card, then pay. State changes because of internal transitions—the object moves itself after insert or select. In this lab you never “install HasCoin”; the machine enters it after accepting a coin.</p>
      <h3>State vs. Command</h3>
      <p>Command encapsulates a request (often for undo, queues, or logging). State encapsulates how the same request is handled in each lifecycle phase. This lab has no undo stack—states are modes, not queued requests.</p>
      <h2>Where you have seen this pattern</h2>
      <h3>Workflow and enum state machines</h3>
      <p>Order pipelines, TCP connection phases, and UI wizards often model lifecycle with enums. Many Java systems keep that as <code>enum</code> + <code>switch</code> rather than a State object per phase—honest recognition matters. Reach for State objects when each phase’s behavior is substantial enough that the switch would otherwise keep growing.</p>
      <pre>{`enum Phase { IDLE, HAS_COIN, SOLD, SOLD_OUT }

// Honest note: many codebases stay with switch(phase) for small machines.
// State objects shine when each phase owns non-trivial insert/eject/select rules.
switch (phase) {
    case IDLE -> insertMovesToHasCoin();
    case HAS_COIN -> selectMovesThroughSold();
    case SOLD_OUT -> rejectPurchaseActions();
}`}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal State for a coin-slot machine</h2>
      <p>Save this complete example as StateDemo.java. The current state, stock, and last action outcome mirror your playground—VendingMachine stays the context while concrete states own transitions.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
