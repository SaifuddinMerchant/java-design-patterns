import { useState } from 'react'

const questions: { id: string; title: string; prompt: string; choices: string[]; answer: string; feedback: Record<string, string> }[] = [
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
]

function shuffledQuestions() {
  return [...questions].sort(() => Math.random() - 0.5)
}

export function Practice() {
  const [order] = useState(shuffledQuestions)
  const [answers, setAnswers] = useState<Record<string, string | undefined>>({})

  return <section className="practice">
    <small className="badge">PUT IT INTO PRACTICE</small>
    <h2>Choose the pattern</h2>
    <p>Try both scenarios. Your feedback appears as soon as you choose an answer.</p>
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
