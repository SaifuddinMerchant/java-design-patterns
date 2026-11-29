import { useState } from 'react'
import {
  strategies,
  defaultStrategy,
  fixedAmountCents,
  strategyMeta,
  formatMoney,
  pay,
  participants,
  strategySelection,
  livePayUsage,
  javaSource,
} from './strategyContent'
import type { StrategyId, PayOutcome } from './strategyContent'

export function StrategyLab({ tab }: { tab: string }) {
  const [strategy, setStrategy] = useState<StrategyId>(defaultStrategy)
  const [outcome, setOutcome] = useState<PayOutcome | null>(null)
  const meta = strategyMeta(strategy)
  const source = javaSource(strategy, outcome)
  const liveJava = livePayUsage(strategy, outcome)
  const amountLabel = formatMoney(fixedAmountCents)

  const chooseStrategy = (next: StrategyId) => {
    setStrategy(next)
  }

  const runPay = () => {
    setOutcome(pay(strategy))
  }

  const reset = () => {
    setStrategy(defaultStrategy)
    setOutcome(null)
  }

  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title">
        <div>
          <h2>Same checkout. Different payment algorithm.</h2>
          <p>Pick a payment strategy, then pay a fixed amount. Checkout delegates—swapping methods does not change the context.</p>
        </div>
        <small className="badge">● INTERACTIVE PLAYGROUND</small>
      </div>
      <section className="lab">
        <div className="lab-top">
          <span>● &nbsp;CHECKOUT STRATEGY LAB</span>
          <button onClick={reset}>↺ Reset</button>
        </div>
        <div className="coffee-grid">
          <div className="scene">
            <small>CHECKOUT CONTEXT</small>
            <div className={'checkout-panel' + (outcome ? ' paid' : '')}>
              <div className="checkout-receipt">
                <small>ORDER TOTAL</small>
                <b>{amountLabel}</b>
                <span>Fixed amount · not editable</span>
              </div>
              <div className="checkout-method">
                <small>ACTIVE STRATEGY</small>
                <b>{meta.className}</b>
                <span>{meta.label}</span>
              </div>
              <div className="checkout-result">
                <small>LAST PAY</small>
                <b>{outcome ? outcome.message : '—'}</b>
              </div>
            </div>
            <div className="config">
              <small>COLLABORATOR SHAPE</small>
              <b>Checkout</b>
              <span>→ PaymentStrategy</span>
            </div>
            <p>Context stays Checkout · algorithm is {meta.label}</p>
          </div>
          <div className="ingredients">
            <div className="step-label">01 <span>CHOOSE A STRATEGY</span></div>
            <h3>Interchangeable algorithms.</h3>
            <p>Each method implements the same <code>pay(amount)</code> contract. Checkout never branches on card vs PayPal vs wallet.</p>
            <div className="ingredient-list">
              {strategies.map(item => (
                <button key={item.id} className={strategy === item.id ? 'picked' : ''} aria-pressed={strategy === item.id} onClick={() => chooseStrategy(item.id)}>
                  <b>{item.label}</b><small>{item.detail}</small>
                </button>
              ))}
            </div>
            <div className="step-label">02 <span>PAY THROUGH THE CONTEXT</span></div>
            <div className="singleton-controls iterator-controls">
              <button className="primary" onClick={runPay}>Pay {amountLabel} →</button>
              <button onClick={reset}>Reset</button>
            </div>
            <div className="takeaway"><span>↳</span><div><b>Swap the algorithm, keep the context</b><p>Pay always goes <code>Checkout → strategy.pay()</code>. Changing Credit Card to Wallet does not add new checkout methods or if/else branches.</p></div></div>
          </div>
        </div>
      </section>
      <div className="code-trace">
        <section className="code-panel">
          <div className="panel-heading"><span>⌁ &nbsp;Strategy selection</span><small>JAVA</small></div>
          <pre><code><span className="comment">{'// Checkout holds a PaymentStrategy — algorithms stay swappable\n'}</span>{liveJava}</code></pre>
          <div className="code-foot">Equivalent Java · simulated locally in TypeScript</div>
        </section>
        <section className="trace-panel">
          <div className="panel-heading"><span>Delegation</span><small>{outcome ? 'PAID' : 'READY'}</small></div>
          <div className="trace" aria-live="polite">
            <div className="current"><span>→</span>{strategySelection(strategy)}</div>
            {outcome
              ? <div><span>··</span>checkout.pay({outcome.amountCents}) → {outcome.message}</div>
              : <div><span>··</span>Press Pay — Checkout delegates to {meta.className}</div>}
            <div><span>··</span>Context collaborator: Checkout → PaymentStrategy (unchanged)</div>
          </div>
          <div className="controls">
            <button className="primary" onClick={runPay}>▶ Pay</button>
            <button onClick={reset}>Reset</button>
          </div>
        </section>
      </div>
    </div>
    <article hidden={tab !== 'The concept'}>
      <h2>The problem: branching and subclass explosion</h2>
      <p>Without Strategy, checkout tends to grow a tangle of conditionals—or a subclass per payment method: <code>CreditCardCheckout</code>, <code>PayPalCheckout</code>, <code>WalletCheckout</code>. Every new method edits the context again. The Strategy pattern keeps one Checkout and plugs in interchangeable <code>pay</code> algorithms.</p>
      <h3>The analogy</h3>
      <p>At a register you choose how to pay—card, PayPal, or wallet—then the same checkout total is charged. The clerk (context) does not become a different person for each method; only the payment procedure changes.</p>
      <h2>Pattern anatomy</h2>
      <div className="anatomy">{participants.map(([role, name, description]) => <div key={role}><small>{role}</small><b>{name}</b><p>{description}</p></div>)}</div>
      <h3>When to use it</h3>
      <p>Use Strategy when several algorithms solve the same problem and clients should pick one at runtime—payment methods, compression codecs, sorting rules—without rewriting the context that invokes them.</p>
      <h3>When not to use it</h3>
      <p>Skip Strategy when there is only one algorithm, or when the “choices” are really lifecycle states. A single function or a simple enum switch can be clearer than a strategy hierarchy for a one-off.</p>
      <h3>Strategy vs. State</h3>
      <p>Strategy is chosen by the client: you select Credit Card, then pay. State changes behavior because of internal transitions—the object itself moves between states. Checkout does not flip strategies because a payment “succeeded”; the learner picks the algorithm.</p>
      <h3>Strategy vs. Command</h3>
      <p>Command encapsulates a request as an object (often with undo, queueing, or logging). Strategy encapsulates <em>how</em> to perform an algorithm. This lab has no undo stack—strategies are payment procedures, not queued requests.</p>
      <h2>Where you have seen this pattern</h2>
      <h3>Comparator and configurable sorting</h3>
      <p>JDK sorting accepts a <code>Comparator</code>—an interchangeable comparison strategy—so the same sort machinery orders by different rules without rewriting the collection.</p>
      <pre>{`List<String> titles = new ArrayList<>(List.of("Harbor", "Aurora", "Copper"));
Collections.sort(titles, String.CASE_INSENSITIVE_ORDER);
// Swap the Comparator → same sort call, different ordering algorithm
Collections.sort(titles, Comparator.comparingInt(String::length));`}</pre>
    </article>
    <article hidden={tab !== 'Java implementation'}>
      <h2>Minimal Strategy for checkout payments</h2>
      <p>Save this complete example as StrategyDemo.java. Strategy selection and the last pay call mirror your current playground state—Checkout stays the same collaborator while the algorithm class changes.</p>
      <pre><code>{source.split('\n').map((line, index) => <span key={index}>{line}{'\n'}</span>)}</code></pre>
    </article>
  </>
}
