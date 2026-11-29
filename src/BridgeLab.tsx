import { useState } from 'react'
import {
  remotes,
  devices,
  defaultRemote,
  defaultDevice,
  initialDeviceState,
  remoteMeta,
  deviceMeta,
  pairingConstruction,
  participants,
  javaSource,
} from './bridgeContent'
import type { RemoteId, DeviceId, DeviceState } from './bridgeContent'

export function BridgeLab({ tab }: { tab: string }) {
  const [remote, setRemote] = useState<RemoteId>(defaultRemote)
  const [device, setDevice] = useState<DeviceId>(defaultDevice)
  const [state, setState] = useState<DeviceState>(initialDeviceState)
  const [lastAction, setLastAction] = useState('Pair a remote with a device, then use the controls.')
  const source = javaSource(remote, device)
  const liveJava = pairingConstruction(remote, device)
  const remoteInfo = remoteMeta(remote)
  const deviceInfo = deviceMeta(device)

  const chooseRemote = (next: RemoteId) => {
    setRemote(next)
    setLastAction(`Remote → ${remoteMeta(next).className}. Device API unchanged.`)
  }

  const chooseDevice = (next: DeviceId) => {
    setDevice(next)
    setState(initialDeviceState())
    setLastAction(`Device → ${deviceMeta(next).className}. Remote keeps the same controls.`)
  }

  const togglePower = () => {
    setState(current => {
      const enabled = !current.enabled
      setLastAction(`remote.togglePower() → device.${enabled ? 'enable' : 'disable'}()`)
      return { ...current, enabled }
    })
  }

  const volumeUp = () => {
    setState(current => {
      const volume = Math.min(100, current.volume + 10)
      setLastAction(`remote.volumeUp() → device.setVolume(${volume})`)
      return { ...current, volume }
    })
  }

  const volumeDown = () => {
    setState(current => {
      const volume = Math.max(0, current.volume - 10)
      setLastAction(`remote.volumeDown() → device.setVolume(${volume})`)
      return { ...current, volume }
    })
  }

  const mute = () => {
    setState(current => {
      setLastAction('remote.mute() → device.setVolume(0) — no device mute() needed')
      return { ...current, volume: 0 }
    })
  }

  const reset = () => {
    setRemote(defaultRemote)
    setDevice(defaultDevice)
    setState(initialDeviceState())
    setLastAction('Pair a remote with a device, then use the controls.')
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>One remote hierarchy. One device hierarchy.</h2>
          <p>Pair a remote with a device, then operate power and volume through the shared Device API.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;REMOTE–DEVICE BRIDGE LAB</span>
          <button onClick={reset}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>DEVICE STATE VIA DELEGATION</small>
            <div className={'device-panel' + (state.enabled ? ' on' : '')}>
              <div className="device-screen">
                <span className={'power-dot' + (state.enabled ? ' lit' : '')} />
                <b>{deviceInfo.label}</b>
                <span>{state.enabled ? 'Powered on' : 'Powered off'}</span>
              </div>
              <div className="volume-meter" aria-label={`Volume ${state.volume}`}>
                <small>VOLUME</small>
                <div className="volume-track">
                  <div className="volume-fill" style={{ width: `${state.volume}%` }} />
                </div>
                <b>{state.volume}%</b>
              </div>
            </div>
            <div className="config">
              <small>CURRENT PAIRING</small>
              <b>{remoteInfo.className}</b>
              <span>→ {deviceInfo.className}</span>
            </div>
            <p>{remoteInfo.label} remote · {deviceInfo.label}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>CHOOSE THE PAIRING</span></div>
            <h3>Swap either side independently.</h3>
            <p>Remotes and devices grow on separate axes. Mute is a remote feature built on setVolume(0).</p>
            <div className="step-label">REMOTE</div>
            <div className="ingredient-list parts-grid">
              {remotes.map(item => (
                <button key={item.id} className={remote === item.id ? 'picked' : ''} aria-pressed={remote === item.id} onClick={() => chooseRemote(item.id)}>
                  <b>{item.label}</b><small>{item.detail}</small>
                </button>
              ))}
            </div>
            <div className="step-label">DEVICE</div>
            <div className="ingredient-list parts-grid">
              {devices.map(item => (
                <button key={item.id} className={device === item.id ? 'picked' : ''} aria-pressed={device === item.id} onClick={() => chooseDevice(item.id)}>
                  <b>{item.label}</b><small>{item.detail}</small>
                </button>
              ))}
            </div>
            <div className="step-label">02 <span>OPERATE THROUGH THE REMOTE</span></div>
            <div className="singleton-controls bridge-controls">
              <button className="primary" onClick={togglePower}>{state.enabled ? 'Power off' : 'Power on'}</button>
              <button onClick={volumeDown} disabled={!state.enabled}>Volume −</button>
              <button onClick={volumeUp} disabled={!state.enabled}>Volume +</button>
              {remote === 'advanced' && <button onClick={mute} disabled={!state.enabled}>Mute</button>}
            </div>
            <div className="takeaway"><span>↳</span><div><b>Delegation, not subclass soup</b><p>The remote never knows TV vs Radio details. It talks only to Device—so Advanced mute needs no device changes.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>▧ &nbsp;Current pairing</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Remote holds a Device — hierarchies stay independent\n'}</span>{'RemoteControl remote =\n    ' + liveJava + ';'}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Delegation</span><small>{state.enabled ? 'ON' : 'OFF'}</small></div>
          <div className="trace" aria-live="polite">
            <div className="current"><span>→</span>{lastAction}</div>
            <div><span>··</span>{deviceInfo.className}: {state.enabled ? 'enabled' : 'disabled'}, volume {state.volume}</div>
          </div>
          <div className="controls">
            <button className="primary" onClick={togglePower}>▶ Toggle power</button>
            <button onClick={reset}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: subclass explosion</h2>
      <p>If every remote variant needs a subclass per device, Basic+TV, Basic+Radio, Advanced+TV, and Advanced+Radio multiply into a grid. Add a new device or a new remote feature and the class count explodes again.</p>
      <h3>The analogy</h3>
      <p>A remote speaks a small control vocabulary—power, volume—while the TV or radio owns the hardware details. Pair any remote with any device through one Device interface. Advanced mute is just another remote method that calls <code>setVolume(0)</code>; TV and Radio never grow a mute API.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use Bridge when an abstraction and its implementation should evolve independently—new remotes without touching devices, or new devices without rewriting remotes. It fits drivers, UI toolkits, and other dual hierarchies that share a stable implementor API.</p>
      <h3>When not to use it</h3>
      <p>Skip Bridge when there is only one implementation axis or the abstraction rarely changes. A single concrete class or a simple interface may be clearer than two parallel hierarchies.</p>
      <h3>Bridge vs. Adapter</h3>
      <p>Adapter repairs an incompatible API after the fact. Bridge designs two hierarchies to work together from the start through a shared implementor. Compatibility patch versus planned independent extension.</p>
      <h3>Bridge vs. Decorator</h3>
      <p>Decorator stacks wrappers that share one interface to add responsibilities. Bridge links an abstraction hierarchy to an implementor hierarchy. The takeaway is independent variation, not a wrapper chain.</p>
      <h3>Not Facade’s “universal remote”</h3>
      <p>Facade’s household metaphor is a universal remote that simplifies a whole subsystem behind one button. Bridge’s remotes still expose control steps; the point is dual hierarchies, not hiding complexity.</p>
      <h2>Where you have seen this idea</h2>
      <h3>Independently extensible pairs</h3>
      <p>You meet the same design principle in device drivers and UI toolkits: a stable control or rendering abstraction over pluggable implementations. Prefer that recognition over forcing a single flagship JDK class name—the intent is independent extension through a shared implementor API.</p>
      <pre>{`Device device = new Radio();
AdvancedRemote remote = new AdvancedRemote(device);
remote.togglePower();
remote.mute(); // device.setVolume(0)`}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal Bridge for remotes and devices</h2>
      <p>Save this complete example as BridgeDemo.java. The client wires your current playground pairing. Advanced mute reuses <code>setVolume(0)</code> on the Device API.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
