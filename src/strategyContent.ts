export const strategies = [
  {
    id: 'card',
    label: 'Credit Card',
    detail: 'Charge a card on file',
    className: 'CreditCardPayment',
    summary: 'CreditCardPayment charges the fixed amount through a card network.',
  },
  {
    id: 'paypal',
    label: 'PayPal',
    detail: 'Redirect to a PayPal balance',
    className: 'PayPalPayment',
    summary: 'PayPalPayment settles the same amount through a PayPal account.',
  },
  {
    id: 'wallet',
    label: 'Wallet',
    detail: 'Tap a digital wallet',
    className: 'WalletPayment',
    summary: 'WalletPayment pays the same amount from a stored digital wallet.',
  },
] as const

export type StrategyId = (typeof strategies)[number]['id']

export type PayOutcome = {
  strategyId: StrategyId
  amountCents: number
  message: string
}

export const defaultStrategy: StrategyId = 'card'
/** Fixed checkout total in cents — amount editing is out of scope. */
export const fixedAmountCents = 4800

export function strategyMeta(id: StrategyId) {
  return strategies.find(item => item.id === id)!
}

export function formatMoney(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

export function pay(strategyId: StrategyId, amountCents: number = fixedAmountCents): PayOutcome {
  const meta = strategyMeta(strategyId)
  return {
    strategyId,
    amountCents,
    message: `Paid ${formatMoney(amountCents)} via ${meta.label}`,
  }
}

export const participants = [
  ['Context', 'Checkout', 'Holds a PaymentStrategy and delegates pay() without knowing the algorithm.'],
  ['Strategy', 'PaymentStrategy', 'Interchangeable pay(amount) algorithms: card, PayPal, or wallet.'],
  ['Client', 'StrategyDemo', 'Chooses a strategy, installs it on Checkout, then runs pay.'],
] as const

export function strategySelection(strategyId: StrategyId): string {
  return `checkout.setStrategy(new ${strategyMeta(strategyId).className}());`
}

export function livePayUsage(strategyId: StrategyId, outcome: PayOutcome | null): string {
  const selection = strategySelection(strategyId)
  if (!outcome) {
    return [
      selection,
      `checkout.pay(${fixedAmountCents});`,
      '// waiting for Pay — Checkout delegates to the selected strategy',
    ].join('\n')
  }
  return [
    selection,
    `checkout.pay(${outcome.amountCents}); // → ${outcome.message}`,
  ].join('\n')
}

export function javaSource(strategyId: StrategyId, outcome: PayOutcome | null): string {
  const strategyClass = strategyMeta(strategyId).className
  const payLine = outcome
    ? `        System.out.println(checkout.pay(${outcome.amountCents})); // ${outcome.message}`
    : `        System.out.println(checkout.pay(${fixedAmountCents}));`

  return `interface PaymentStrategy {
    String pay(int amountCents);
}

class CreditCardPayment implements PaymentStrategy {
    public String pay(int amountCents) {
        return "Paid $" + String.format("%.2f", amountCents / 100.0) + " via Credit Card";
    }
}

class PayPalPayment implements PaymentStrategy {
    public String pay(int amountCents) {
        return "Paid $" + String.format("%.2f", amountCents / 100.0) + " via PayPal";
    }
}

class WalletPayment implements PaymentStrategy {
    public String pay(int amountCents) {
        return "Paid $" + String.format("%.2f", amountCents / 100.0) + " via Wallet";
    }
}

class Checkout {
    private PaymentStrategy strategy;

    void setStrategy(PaymentStrategy strategy) {
        this.strategy = strategy;
    }

    String pay(int amountCents) {
        return strategy.pay(amountCents); // context stays the same; algorithm swaps
    }
}

public class StrategyDemo {
    public static void main(String[] args) {
        Checkout checkout = new Checkout();
        checkout.setStrategy(new ${strategyClass}());
${payLine}
    }
}`
}
