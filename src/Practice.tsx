import { useState } from 'react'

const questions: { id: string; title: string; prompt: string; choices: string[]; answer: string; feedback: Record<string, string> }[] = [
  {
    id: 'memento',
    title: 'Restore a saved document',
    prompt: 'A text editor must save versions of its internal document state and restore a chosen version later. The history should store versions without inspecting or changing their contents. Which pattern fits best?',
    choices: ['Memento', 'Command', 'Observer'],
    answer: 'Memento',
    feedback: {
      Memento: 'Correct. The editor creates and restores snapshots; the caretaker stores them without inspecting their state.',
      Command: 'Try again. Command packages a request; this scenario focuses on capturing and restoring state. A command can use a memento for undo.',
      Observer: 'Try again. Observer notifies subscribers of changes; it does not save a prior state for restoration.',
    },
  },
  {
    id: 'command',
    title: 'Undoable editor actions',
    prompt: 'A drawing editor records individual actions so users can undo and redo them without the toolbar knowing how each action changes the drawing. Which pattern fits best?',
    choices: ['Command', 'Strategy', 'Observer'],
    answer: 'Command',
    feedback: {
      Command: 'Correct. Commands encapsulate requests and undo behavior for a history to invoke.',
      Strategy: 'Try again. Strategy selects an algorithm; this scenario needs recorded, reversible requests.',
      Observer: 'Try again. Observer broadcasts changes; it does not encapsulate reversible actions.',
    },
  },
  {
    id: 'decorator',
    title: 'A growing file-reading service',
    prompt: 'You need optional buffering, decompression and logging. New capabilities should compose without changing existing classes, and clients should use the same interface. Which pattern fits best?',
    choices: ['Decorator', 'Proxy', 'Factory Method'],
    answer: 'Decorator',
    feedback: {
      Decorator: 'Correct. Each wrapper adds a responsibility through the same interface. Order still matters: decompress before interpreting decompressed data.',
      Proxy: 'Try again. Proxy primarily controls access; this scenario needs composable additional responsibilities.',
      'Factory Method': 'Try again. Factory Method specializes creation; it does not layer behavior around an existing object.',
    },
  },
  {
    id: 'singleton',
    title: 'A flag three services must share',
    prompt: 'Checkout, billing, and audit must observe the same feature-flag change. Each service currently constructs its own configuration, so a flag flipped in billing never reaches checkout. Which pattern fits best?',
    choices: ['Singleton', 'Prototype', 'Factory Method'],
    answer: 'Singleton',
    feedback: {
      Singleton: 'Correct. One configuration is created, and every service receives that object, so the flag change is shared. The trade-off is global mutable state, which is harder to replace in a test.',
      Prototype: 'Try again. Prototype copies an existing object. Those copies would diverge when the flag changes.',
      'Factory Method': 'Try again. Factory Method specializes creation and can return a new object on each call. It does not by itself keep a single shared instance.',
    },
  },
  {
    id: 'factory-method',
    title: 'An editor that opens different document types',
    prompt: 'A desktop app runs the same open, render, and save workflow for every document. A Word app must create Word documents and a PDF app must create PDF documents. The shared workflow should not branch on document type, and adding a spreadsheet app later should mean a new subclass rather than edits to existing code. Which pattern fits best?',
    choices: ['Factory Method', 'Builder', 'Abstract Factory'],
    answer: 'Factory Method',
    feedback: {
      'Factory Method': 'Correct. The base application owns the shared workflow and calls an overridable createDocument() step. Each subclass decides which document to create, so new types arrive by extension without branching in the workflow.',
      Builder: 'Try again. Builder assembles one complex object step by step and ends with build(). Here the need is letting subclasses choose which type of document to create inside a shared workflow.',
      'Abstract Factory': 'Try again. Abstract Factory creates a family of related products, such as a document, toolbar, and dialog that must match. This scenario needs one product chosen by a subclass, not a coordinated family.',
    },
  },
  {
    id: 'builder',
    title: 'A configurable HTTP client request',
    prompt: 'You need to assemble a complex request with many optional headers, a body, and a timeout. Callers should set only the parts they care about, in any order, and receive a complete immutable object at the end. Which pattern fits best?',
    choices: ['Builder', 'Factory Method', 'Decorator'],
    answer: 'Builder',
    feedback: {
      Builder: 'Correct. Builder supports incremental construction of a complex object. Callers configure step by step, then build() produces the finished request.',
      'Factory Method': 'Try again. Factory Method specializes which product to create, usually in one call. It does not express multi-step configuration of optional parts.',
      Decorator: 'Try again. Decorator wraps an existing object to add behavior. Here the need is assembling a new configured object, not layering responsibilities.',
    },
  },
  {
    id: 'adapter',
    title: 'A legacy SDK that will not fit',
    prompt: 'Your payment dashboard already calls a ReportExporter with exportCsv(rows). A vendor SDK only offers writeDelimited(data, separator) with a different shape. You must keep the dashboard’s exporter interface and reuse the vendor class without rewriting either side. Which pattern fits best?',
    choices: ['Adapter', 'Bridge', 'Facade'],
    answer: 'Adapter',
    feedback: {
      Adapter: 'Correct. Adapter implements the expected ReportExporter interface and wraps the vendor SDK, translating exportCsv into writeDelimited so the mismatched API becomes usable after the fact.',
      Bridge: 'Try again. Bridge designs two hierarchies to grow independently from the start. Here you already have incompatible APIs and need a translator, not a dual-hierarchy plan.',
      Facade: 'Try again. Facade simplifies a whole subsystem behind one entry point. This scenario needs one interface translated into another—not hiding many collaborators.',
    },
  },
  {
    id: 'bridge',
    title: 'Remotes that should not multiply per device',
    prompt: 'You are designing controls for TVs and radios. Basic and advanced remotes should both work with every device, and a new mute feature on the advanced remote must not force changes to the device classes. Abstraction and implementation should grow independently through a shared device API. Which pattern fits best?',
    choices: ['Bridge', 'Adapter', 'Decorator'],
    answer: 'Bridge',
    feedback: {
      Bridge: 'Correct. Bridge keeps remotes and devices in separate hierarchies linked by a shared implementor API, so either side can vary independently—mute can reuse setVolume(0) without a device-specific mute method.',
      Adapter: 'Try again. Adapter repairs incompatible interfaces after the fact. Here the need is a designed dual hierarchy so remotes and devices extend independently.',
      Decorator: 'Try again. Decorator stacks wrappers to add responsibilities on one object. This scenario needs two hierarchies—controls and devices—linked through a shared API.',
    },
  },
  {
    id: 'iterator',
    title: 'A playlist without leaking storage',
    prompt: 'Several UI panels need to walk the same music playlist one track at a time. The playlist may later switch from an array to a filtered linked structure. Clients must not depend on indexes or the internal collection type—only on sequential access that stops cleanly when nothing remains. Which pattern fits best?',
    choices: ['Iterator', 'Visitor', 'Factory Method'],
    answer: 'Iterator',
    feedback: {
      Iterator: 'Correct. Iterator provides sequential access through hasNext/next without exposing how the playlist stores songs, so clients stay stable when the representation changes.',
      Visitor: 'Try again. Visitor adds new operations over a structure of typed elements. Here the need is walking elements without revealing storage, not extending operations.',
      'Factory Method': 'Try again. Factory Method specializes which product to create. It does not define sequential traversal of a collection.',
    },
  },
  {
    id: 'mediator',
    title: 'Planes that must not radio each other',
    prompt: 'Three aircraft need to share one runway with a short landing queue. Each plane should request landing without knowing the others exist. Grant, queue, deny, and promote decisions must live in one place so adding a fourth plane does not wire new peer-to-peer links. Which pattern fits best?',
    choices: ['Mediator', 'Observer', 'Facade'],
    answer: 'Mediator',
    feedback: {
      Mediator: 'Correct. Interaction logic lives in a central coordinator so colleagues stay decoupled—planes talk only to the tower, which grants, queues, denies, or promotes.',
      Observer: 'Try again. Observer broadcasts state changes to many listeners. Here the need is directed coordination decisions among peers, not fan-out notify.',
      Facade: 'Try again. Facade simplifies a subsystem for an outside client. Here peers must coordinate with each other through a central object, not hide a subsystem behind one entry point.',
    },
  },
  {
    id: 'strategy',
    title: 'Checkout that swaps how it pays',
    prompt: 'A checkout service must charge the same order total through Credit Card, PayPal, or a digital wallet. Callers choose the payment method at runtime. The checkout object should stay the same collaborator—only the payment algorithm swaps—without growing if/else branches or a subclass per method. Which pattern fits best?',
    choices: ['Strategy', 'State', 'Command'],
    answer: 'Strategy',
    feedback: {
      Strategy: 'Correct. Strategy lets interchangeable algorithms (payment methods) be selected through a shared context, so Checkout delegates pay() without changing its own shape when the method swaps.',
      State: 'Try again. State changes behavior because of internal transitions. Here the client chooses the payment algorithm up front; checkout does not flip methods because of its own state machine.',
      Command: 'Try again. Command encapsulates a request—often for undo, queueing, or logging. This scenario needs interchangeable how-to-pay algorithms, not a queued request object.',
    },
  },
  {
    id: 'flyweight',
    title: 'A forest map that must not clone every tree',
    prompt: 'A game world plants thousands of oaks and pines on a grid. Name, color, and texture are identical within each species, but every tree has its own coordinates. Duplicating the heavy texture data per planting wastes memory. Many contexts should share a small set of intrinsic objects while keeping position per planting. Which pattern fits best?',
    choices: ['Flyweight', 'Singleton', 'Prototype'],
    answer: 'Flyweight',
    feedback: {
      Flyweight: 'Correct. Intrinsic state (species look) is shared through a few TreeType objects while extrinsic state (grid position) stays per context—planted count grows, shared types stay small.',
      Singleton: 'Try again. Singleton means one instance of a type for everyone. Here you still need many tree contexts; only the heavy shared data should be reused, not collapsed into a single tree.',
      Prototype: 'Try again. Prototype copies an existing object to make a new one. This scenario needs reuse by reference of intrinsic data, not cloning texture blobs for every planting.',
    },
  },
  {
    id: 'state',
    title: 'A machine whose actions change meaning',
    prompt: 'A coin-slot vending machine exposes the same insert, eject, and select operations throughout its life. Those calls must succeed or fail differently as the machine moves Idle → HasCoin → Idle or SoldOut. Callers do not install a behavior up front—the object transitions itself after each accepted action. Which pattern fits best?',
    choices: ['State', 'Strategy', 'Command'],
    answer: 'State',
    feedback: {
      State: 'Correct. State lets the same actions behave differently because the object transitions between concrete states. The machine—not the client—moves from Idle to HasCoin after insert and to Idle or SoldOut after select.',
      Strategy: 'Try again. Strategy is a client-chosen algorithm (pick Credit Card, then pay). Here behavior changes through internal lifecycle transitions, not by installing an algorithm beforehand.',
      Command: 'Try again. Command encapsulates a request—often for undo, queueing, or logging. This scenario needs lifecycle modes that own how insert/eject/select behave, not a queued request object.',
    },
  },
]

export const practiceQuestionCount = questions.length

function shuffledQuestions() {
  return [...questions].sort(() => Math.random() - 0.5)
}

export function Practice() {
  const [order] = useState(shuffledQuestions)
  const [answers, setAnswers] = useState<Record<string, string | undefined>>({})

  return <section className="practice">
    <p className="intro">Try the scenarios. Your feedback appears as soon as you choose an answer.</p>
    {order.map((question, index) => {
      const answer = answers[question.id]
      return <article key={question.id}>
        <small className="step-label">SCENARIO 0{index + 1}</small>
        <h3>{question.title}</h3>
        <p>{question.prompt}</p>
        <div className="answers">{question.choices.map(choice => <button key={choice} className={answer === choice ? 'chosen' : ''} aria-pressed={answer === choice} onClick={() => setAnswers(current => ({ ...current, [question.id]: choice }))}>{choice}<span>→</span></button>)}</div>
        {answer && <div className="feedback" role="status">{question.feedback[answer]}</div>}
      </article>
    })}
  </section>
}
