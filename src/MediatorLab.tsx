import { useState } from 'react'
import {
  planes,
  QUEUE_CAPACITY,
  initialTowerState,
  requestLanding,
  clearRunway,
  planeMeta,
  planeStatus,
  participants,
  liveCoordination,
  javaSource,
} from './mediatorContent'
import type { PlaneId, TowerState } from './mediatorContent'

export function MediatorLab({ tab }: { tab: string }) {
  const [state, setState] = useState<TowerState>(initialTowerState)
  const liveJava = liveCoordination(state)
  const source = javaSource(state)
  const runwayLabel = state.runway ? planeMeta(state.runway).callSign : 'Free'
  const queueSlots = Array.from({ length: QUEUE_CAPACITY }, (_, index) => state.queue[index] ?? null)

  const askLanding = (planeId: PlaneId) => {
    setState(current => requestLanding(current, planeId))
  }

  const releaseRunway = () => {
    setState(current => clearRunway(current))
  }

  const restart = () => {
    setState(initialTowerState())
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>Three planes. One tower. No peer calls.</h2>
          <p>Request landing or clear the runway. The tower grants, queues, denies, or promotes—planes never talk to each other.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;ATC TOWER MEDIATOR LAB</span>
          <button onClick={restart}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>COORDINATION THROUGH THE TOWER</small>
            <div className={'tower-panel' + (state.runway ? ' busy' : '')}>
              <div className="tower-runway">
                <small>RUNWAY</small>
                <b>{runwayLabel}</b>
                <span>{state.runway ? 'Occupied' : 'Clear for landing'}</span>
              </div>
              <div className="tower-queue" aria-label="Landing queue">
                <small>SHORT QUEUE ({QUEUE_CAPACITY})</small>
                <div className="queue-slots">
                  {queueSlots.map((slot, index) => (
                    <div key={index} className={'queue-slot' + (slot ? ' filled' : '')}>
                      <span>{slot ? planeMeta(slot).callSign : '—'}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ul className="plane-roster" aria-label="Planes">
                {planes.map(plane => {
                  const status = planeStatus(state, plane.id)
                  return <li key={plane.id} className={'plane-chip ' + status}>
                    <b>{plane.callSign}</b>
                    <small>{status === 'runway' ? 'on runway' : status === 'queued' ? 'queued' : 'airborne'}</small>
                  </li>
                })}
              </ul>
            </div>
            <p>{state.lastMessage}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>REQUEST THROUGH THE MEDIATOR</span></div>
            <h3>Star topology. Central decisions.</h3>
            <p>Each plane calls <code>requestLanding()</code> on the tower. Free → grant. Busy with room → queue. Full → deny.</p>
            <div className="step-label">PLANES</div>
            <div className="ingredient-list parts-grid">
              {planes.map(plane => {
                const status = planeStatus(state, plane.id)
                const busy = status !== 'airborne'
                return (
                  <button
                    key={plane.id}
                    className={busy ? 'picked' : ''}
                    disabled={busy}
                    aria-pressed={busy}
                    onClick={() => askLanding(plane.id)}
                  >
                    <b>{plane.callSign}</b>
                    <small>{busy ? status : 'Request landing'}</small>
                  </button>
                )
              })}
            </div>
            <div className="step-label">02 <span>CLEAR THE RUNWAY</span></div>
            <div className="singleton-controls mediator-controls">
              <button className="primary" onClick={releaseRunway} disabled={!state.runway}>
                Clear runway
              </button>
              <button onClick={restart}>Reset lab</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>Who decides?</b><p>Grant, queue, deny, and promote live in the mediator. The short queue is ATC domain logic—not part of the pattern definition.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>⌁ &nbsp;Tower coordination</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Colleagues register with the mediator — no plane-to-plane calls\n'}</span>{liveJava}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Last decision</span><small>{state.lastOutcome ? state.lastOutcome.toUpperCase() : 'READY'}</small></div>
          <div className="trace" aria-live="polite">
            <div className="current"><span>→</span>{state.lastMessage}</div>
            <div><span>··</span>Runway: {runwayLabel}</div>
            <div><span>··</span>Queue: {state.queue.length ? state.queue.map(id => planeMeta(id).callSign).join(', ') : 'empty'}</div>
          </div>
          <div className="controls">
            <button className="primary" onClick={releaseRunway} disabled={!state.runway}>▶ Clear runway</button>
            <button onClick={restart}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: peer-to-peer coupling explosion</h2>
      <p>When every plane (or UI widget, or chat participant) must know every other peer to coordinate, each new colleague multiplies connections. Rules like “who may land” scatter across objects, and a small policy change forces edits everywhere. Mediator moves that interaction logic into one coordinator so colleagues stay decoupled.</p>
      <h3>The analogy</h3>
      <p>Air traffic control is a star topology: planes radio the tower, never each other. The tower grants the runway, holds a short landing queue, or denies when capacity is full. Clearing the runway can promote the next queued plane. The queue is ATC domain logic living in the mediator—not a requirement of the pattern itself.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use Mediator when a set of objects must collaborate in complex ways, when peer-to-peer references are hard to follow, or when you want interaction policy in one place so colleagues can vary independently.</p>
      <h3>When not to use it</h3>
      <p>Skip Mediator for simple one-to-one collaboration, or when a thin coordinator would grow into a god object that knows every detail of every colleague. Prefer smaller mediators, clear colleague APIs, or other patterns if the “center” becomes unmaintainable.</p>
      <h3>Mediator vs. Observer</h3>
      <p>Observer broadcasts state changes to many listeners; subscribers react independently. Mediator makes directed coordination decisions—grant, queue, deny, promote—so colleagues do not fan out notify calls to each other. If you mainly need publish/subscribe, Observer (or an event bus) is usually the better fit.</p>
      <h3>Mediator vs. Facade</h3>
      <p>Facade simplifies a subsystem for an outside client. Mediator sits among peers so they coordinate without referring to one another. A tower that planes register with is not the same as a “universal remote” that hides a home theater from the user.</p>
      <h2>Where you have seen this idea</h2>
      <h3>Coordinator shape—not every event bus</h3>
      <p>Look for a central object that owns interaction rules among colleagues. Chat-room servers and dialog controllers often match. Spring application events, Guava EventBus, and similar APIs are usually closer to Observer: they broadcast, they do not decide who gets the runway. Prefer recognizing the coordinator shape over forcing a weak JDK one-to-one.</p>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal ControlTower mediator</h2>
      <p>Save this complete example as TowerDemo.java. Planes call only the tower. Comments mirror your current runway, queue, and last coordination outcome from the playground.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
