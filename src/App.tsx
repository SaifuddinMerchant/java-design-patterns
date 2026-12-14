import { useState } from 'react'
import { CommandLab } from './CommandLab'
import { MementoLab } from './MementoLab'
import { CoffeeLab } from './CoffeeLab'
import { SingletonLab } from './SingletonLab'
import { BuilderLab } from './BuilderLab'
import { AdapterLab } from './AdapterLab'
import { BridgeLab } from './BridgeLab'
import { IteratorLab } from './IteratorLab'
import { MediatorLab } from './MediatorLab'
import { StrategyLab } from './StrategyLab'
import { StateLab } from './StateLab'
import { FlyweightLab } from './FlyweightLab'
import { FactoryMethodLab } from './FactoryMethodLab'
import { Practice, practiceQuestionCount } from './Practice'

const groups = [['Creational', 'Singleton', 'Factory Method', 'Abstract Factory', 'Builder', 'Prototype'], ['Structural', 'Adapter', 'Bridge', 'Composite', 'Decorator', 'Facade', 'Flyweight', 'Proxy'], ['Behavioral', 'Chain of Responsibility', 'Command', 'Interpreter', 'Iterator', 'Mediator', 'Memento', 'Observer', 'State', 'Strategy', 'Template Method', 'Visitor']]
const available = new Set(['Singleton', 'Factory Method', 'Decorator', 'Builder', 'Adapter', 'Bridge', 'Flyweight', 'Iterator', 'Mediator', 'Strategy', 'State', 'Command', 'Memento'])
const tabs = ['Playground', 'The concept', 'Java implementation']
const lessons = {
  Memento: { crumb: 'Behavioral', meta: 'BEHAVIORAL', time: '12 min', level: 'Foundational', number: '18', intro: ['Capture an object’s state.', 'Restore it later without exposing its internals.'], hook: 'Save a state. Return to it later.', principle: 'ENCAPSULATED SNAPSHOTS', idea: ['One editor.', 'Many snapshots.'], ideaBody: 'The editor creates snapshots of its text. History stores them and returns one when the user restores it.', mini: ['TextEditor', '↓', 'DocumentSnapshot', '↓', 'SnapshotHistory'] },
  Command: { crumb: 'Behavioral', meta: 'BEHAVIORAL', time: '12 min', level: 'Foundational', number: '14', intro: ['Turn requests into objects.', 'Keep a history you can undo and redo.'], hook: 'Package the request. Replay it later.', principle: 'ENCAPSULATED REQUESTS', idea: ['One invoker.', 'Many commands.'], ideaBody: 'CommandHistory invokes commands; each command changes the drawing.', mini: ['CommandHistory', '↓', 'Command', '↓', 'Drawing'] },
  Singleton: {
    crumb: 'Creational',
    meta: 'CREATIONAL',
    time: '10 min',
    level: 'Foundational',
    number: '01',
    intro: ['One shared instance.', 'Every client reaches the same object.'],
    hook: 'One instance. One door in.',
    principle: 'CONTROLLED CREATION',
    idea: ['One object.', 'Many clients.'],
    ideaBody: 'Construction happens once. Later calls return that same instance.',
    mini: ['Client', '↓', 'getInstance()', '↓', 'Single instance'],
  },
  'Factory Method': {
    crumb: 'Creational',
    meta: 'CREATIONAL',
    time: '12 min',
    level: 'Foundational',
    number: '02',
    intro: ['Let subclasses choose the product.', 'The shared workflow never names a concrete class.'],
    hook: 'Subclass decides. Client stays the same.',
    principle: 'OPEN FOR EXTENSION',
    idea: ['One workflow.', 'Many creators.'],
    ideaBody: 'Logistics.planDelivery() stays fixed. Each subclass overrides createTransport() to return a Truck, Ship, or Train.',
    mini: ['Client', '↓', 'planDelivery()', '↓', 'createTransport() → Transport'],
  },
  Builder: {
    crumb: 'Creational',
    meta: 'CREATIONAL',
    time: '12 min',
    level: 'Foundational',
    number: '04',
    intro: ['Assemble a complex object step by step.', 'The product appears only after build().'],
    hook: 'Configure first. Build once.',
    principle: 'INCREMENTAL CONSTRUCTION',
    idea: ['Many steps.', 'One product.'],
    ideaBody: 'Fluent setters collect parts. Defaults fill gaps. build() returns the Computer.',
    mini: ['Client', '↓', 'Builder steps', '↓', 'Computer'],
  },
  Adapter: {
    crumb: 'Structural',
    meta: 'STRUCTURAL',
    time: '12 min',
    level: 'Foundational',
    number: '06',
    intro: ['Make a mismatched API usable.', 'Translate after the fact—without rewriting the plug.'],
    hook: 'Wrong shape. Right translator.',
    principle: 'INTERFACE TRANSLATION',
    idea: ['Target face.', 'Wrapped adaptee.'],
    ideaBody: 'TravelAdapter implements EuropeanSocket and forwards to AmericanPlug. Reject without it; power with it.',
    mini: ['Client', '↓', 'EuropeanSocket / Adapter', '↓', 'AmericanPlug'],
  },
  Bridge: {
    crumb: 'Structural',
    meta: 'STRUCTURAL',
    time: '12 min',
    level: 'Intermediate',
    number: '07',
    intro: ['Split remotes from devices.', 'Extend either side without rewriting the other.'],
    hook: 'Two hierarchies. One shared API.',
    principle: 'INDEPENDENT VARIATION',
    idea: ['Abstraction.', 'Implementation.'],
    ideaBody: 'Remotes delegate through Device. Mute reuses setVolume(0)—devices stay untouched.',
    mini: ['Remote', '↓', 'Device API', '↓', 'TV / Radio'],
  },
  Decorator: {
    crumb: 'Structural',
    meta: 'STRUCTURAL',
    time: '12 min',
    level: 'Intermediate',
    number: '09',
    intro: ['Add new behavior by wrapping objects.', 'Keep the original beautifully simple.'],
    hook: 'Wrap it, don’t subclass it.',
    principle: 'COMPOSITION OVER INHERITANCE',
    idea: ['More behavior.', 'Same interface.'],
    ideaBody: 'Each wrapper adds something new, without changing what’s inside.',
    mini: ['Decorator', '↓', 'Decorator', '↓', 'Component'],
  },
  Flyweight: {
    crumb: 'Structural',
    meta: 'STRUCTURAL',
    time: '12 min',
    level: 'Intermediate',
    number: '11',
    intro: ['Share intrinsic tree data across many plantings.', 'Keep only position as extrinsic state.'],
    hook: 'Many contexts. Few shared objects.',
    principle: 'SHARED INTRINSIC STATE',
    idea: ['Many trees.', 'Two types.'],
    ideaBody: 'The factory creates Oak and Pine once. Every planting reuses those TreeTypes by position.',
    mini: ['Forest', '↓', 'TreeFactory', '↓', 'Shared TreeType'],
  },
  Iterator: {
    crumb: 'Behavioral',
    meta: 'BEHAVIORAL',
    time: '12 min',
    level: 'Foundational',
    number: '16',
    intro: ['Walk elements one by one.', 'Never depend on how the collection stores them.'],
    hook: 'hasNext, then next. Stop cleanly.',
    principle: 'SEQUENTIAL ACCESS',
    idea: ['One cursor.', 'Hidden storage.'],
    ideaBody: 'Clients ask the iterator for the next element. The playlist keeps its internals private.',
    mini: ['Client', '↓', 'hasNext() / next()', '↓', 'Track'],
  },
  Mediator: {
    crumb: 'Behavioral',
    meta: 'BEHAVIORAL',
    time: '12 min',
    level: 'Intermediate',
    number: '17',
    intro: ['Coordinate peers through one tower.', 'Planes never call each other.'],
    hook: 'Talk to the mediator. Not to peers.',
    principle: 'CENTRALIZED COORDINATION',
    idea: ['One tower.', 'Many colleagues.'],
    ideaBody: 'Grant, queue, deny, and promote live in the control tower so planes stay decoupled.',
    mini: ['Plane', '↓', 'ControlTower', '↓', 'Runway / queue'],
  },
  Strategy: {
    crumb: 'Behavioral',
    meta: 'BEHAVIORAL',
    time: '12 min',
    level: 'Foundational',
    number: '21',
    intro: ['Swap payment algorithms at runtime.', 'The checkout context stays the same.'],
    hook: 'Same context. Different algorithm.',
    principle: 'INTERCHANGEABLE ALGORITHMS',
    idea: ['One context.', 'Many strategies.'],
    ideaBody: 'Checkout delegates pay() to the selected PaymentStrategy. Swap card, PayPal, or wallet without rewriting the context.',
    mini: ['Checkout', '↓', 'pay()', '↓', 'Selected strategy'],
  },
  State: {
    crumb: 'Behavioral',
    meta: 'BEHAVIORAL',
    time: '12 min',
    level: 'Foundational',
    number: '20',
    intro: ['Same actions, different outcomes by state.', 'The machine transitions itself—Idle, HasCoin, SoldOut.'],
    hook: 'Behavior follows internal transitions.',
    principle: 'LIFECYCLE BEHAVIOR',
    idea: ['One context.', 'Changing states.'],
    ideaBody: 'VendingMachine forwards insert, eject, and select to the current State. After each accepted action, the machine updates which concrete state handles the next call.',
    mini: ['VendingMachine', '↓', 'current State', '↓', 'Idle / HasCoin / SoldOut'],
  },
} as const

type PatternName = keyof typeof lessons

export default function App() {
  const [dark, setDark] = useState(false)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('Playground')
  const [page, setPage] = useState<'patterns' | 'practice'>('patterns')
  const [menu, setMenu] = useState(false)
  const [pattern, setPattern] = useState<PatternName>('Decorator')
  const lesson = lessons[pattern]
  const choose = (next: PatternName) => {
    setPattern(next)
    setTab('Playground')
    setPage('patterns')
    setMenu(false)
  }
  const noMatches = search && !groups.some(group => group.slice(1).some(name => name.toLowerCase().includes(search.toLowerCase())))

  return <div className={dark ? 'app dark' : 'app'}>
    <a className="skip" href="#main">Skip to content</a>
    <header>
      <a className="brand" href="#main"><b className="logo">p↗</b>pattern<span>lab</span><small>JAVA</small></a>
      <nav aria-label="Main navigation">
        <a href="#main" className={page === 'patterns' ? 'active' : ''} aria-current={page === 'patterns' ? 'page' : undefined} onClick={() => setPage('patterns')}>Design patterns</a>
        <button className={page === 'practice' ? 'active' : ''} aria-current={page === 'practice' ? 'page' : undefined} onClick={() => { setPage('practice'); setMenu(false) }}>Practice</button>
      </nav>
      <div className="header-end">
        <span>A little theory. A lot of doing.</span>
        <button onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? '☀' : '☾'}</button>
        <button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>☰</button>
      </div>
    </header>
    <div className="layout">
      <aside className={'sidebar ' + (menu ? 'open' : '')} aria-label="Pattern navigation">
        <div className="eyelabel">THE PATTERN LIBRARY <span>23</span></div>
        <label className="search">⌕ <input placeholder="Find a pattern…" aria-label="Find a pattern" value={search} onChange={event => setSearch(event.target.value)} /><kbd>/</kbd></label>
        {groups.map(([category, ...patterns]) => <details open key={category}>
          <summary><span>{category === 'Creational' ? '◇' : category === 'Structural' ? '▧' : '⌁'} &nbsp; {category}</span><small>{patterns.length} &nbsp;⌄</small></summary>
          {patterns.filter(name => name.toLowerCase().includes(search.toLowerCase())).map(name => <button disabled={!available.has(name)} className={'pattern ' + (pattern === name ? 'active' : '')} key={name} aria-current={pattern === name ? 'page' : undefined} onClick={() => choose(name as PatternName)}><i />{name}{available.has(name) && <span>●</span>}</button>)}
        </details>)}
        {noMatches && <p>No matching patterns.</p>}
        <div className="sidebar-card"><span>✧</span><b>Learn by building.</b><p>Small experiments.<br />Lasting mental models.</p><small>{available.size} of 23 labs available</small></div>
      </aside>
      <main id="main">
        {page === 'practice' ? <>
          <div className="breadcrumb">Design patterns <span>/</span> <b>Practice</b></div>
          <div className="title-row"><div><div className="meta"><b>SCENARIO PRACTICE</b><span>{practiceQuestionCount} questions</span></div><h1>Choose the pattern</h1><p className="intro">Choose the pattern that fits each situation. Questions appear in a randomized order.</p></div></div>
          <Practice />
          <footer><span>● &nbsp;Interactive learning, one pattern at a time.</span><small>BUILT FOR CURIOUS DEVELOPERS</small></footer>
        </> : <>
        <div className="breadcrumb">Design patterns <span>/</span> {lesson.crumb} <span>/</span> <b>{pattern}</b></div>
        <div className="title-row">
          <div>
            <div className="meta"><b>{lesson.meta}</b><span>◷ {lesson.time}</span><span>{lesson.level}</span></div>
            <h1>{pattern}<span>.</span></h1>
            <p className="intro">{lesson.intro[0]}<br />{lesson.intro[1]}</p>
          </div>
          <div className="number">{lesson.number} <small>/ 23</small></div>
        </div>
        <div className="hook"><span>✧</span><p><b>The mental model</b> {lesson.hook}</p><small>{lesson.principle}</small></div>
        <div className="tabs" role="tablist" aria-label="Lesson sections">
          {tabs.map((item, index) => <button role="tab" id={'tab' + index} aria-controls="panel" aria-selected={tab === item} className={tab === item ? 'active' : ''} key={item} onClick={() => setTab(item)}><small>0{index + 1}</small>{item}</button>)}
        </div>
        <div role="tabpanel" id="panel" aria-labelledby={'tab' + tabs.indexOf(tab)}>
          {pattern === 'Memento' ? <MementoLab tab={tab} /> : pattern === 'Command' ? <CommandLab tab={tab} /> : pattern === 'Decorator' ? <CoffeeLab tab={tab} /> : pattern === 'Builder' ? <BuilderLab tab={tab} /> : pattern === 'Adapter' ? <AdapterLab tab={tab} /> : pattern === 'Bridge' ? <BridgeLab tab={tab} /> : pattern === 'Flyweight' ? <FlyweightLab tab={tab} /> : pattern === 'Iterator' ? <IteratorLab tab={tab} /> : pattern === 'Mediator' ? <MediatorLab tab={tab} /> : pattern === 'Strategy' ? <StrategyLab tab={tab} /> : pattern === 'State' ? <StateLab tab={tab} /> : pattern === 'Factory Method' ? <FactoryMethodLab tab={tab} /> : <SingletonLab tab={tab} />}
        </div>
        <footer><span>● &nbsp;Interactive learning, one pattern at a time.</span><small>BUILT FOR CURIOUS DEVELOPERS</small></footer>
        </>}
      </main>
      {page === 'patterns' && <>
      <aside className="rightbar">
        <div className="eyelabel">IN THIS LESSON</div>
        {tabs.map((item, index) => <button key={item} onClick={() => setTab(item)} className={tab === item ? 'active' : ''}><small>0{index + 1}</small>{item}</button>)}
        <div className="big-idea">
          <small>THE BIG IDEA</small>
          <h3>{lesson.idea[0]}<br />{lesson.idea[1]}</h3>
          <p>{lesson.ideaBody}</p>
          <div className="mini">{lesson.mini.map((line, index) => <span key={index}>{line}{index < lesson.mini.length - 1 && <br />}</span>)}</div>
        </div>
      </aside>
      </>}
    </div>
  </div>
}
