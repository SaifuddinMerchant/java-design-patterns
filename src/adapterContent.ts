/** European hotel socket — the Target API the client expects. */
export const targetApi = {
  interfaceName: 'EuropeanSocket',
  method: 'providePower()',
  label: 'European socket',
  detail: 'Client expects providePower()',
} as const

/** American travel plug — the Adaptee with a mismatched API. */
export const adaptee = {
  className: 'AmericanPlug',
  method: 'output120V()',
  label: 'American plug',
  detail: 'Mismatched pin shape and voltage API',
} as const

/** Object Adapter that implements Target and wraps the Adaptee. */
export const adapterClass = {
  className: 'TravelAdapter',
  label: 'Travel adapter',
  detail: 'Implements EuropeanSocket, wraps AmericanPlug',
} as const

export type PowerOutcome = {
  ok: boolean
  message: string
  trace: string
}

export const defaultAttached = false

export function attemptPower(attached: boolean): PowerOutcome {
  if (!attached) {
    return {
      ok: false,
      message: 'Rejected — AmericanPlug does not satisfy EuropeanSocket',
      trace: `europeanSocket.providePower() refused: ${adaptee.className}.${adaptee.method} is not the Target API`,
    }
  }
  return {
    ok: true,
    message: 'Powered — TravelAdapter translated the call',
    trace: `europeanSocket.providePower() → ${adapterClass.className}.${targetApi.method} → ${adaptee.className}.${adaptee.method}`,
  }
}

export function attachmentSummary(attached: boolean): string {
  if (!attached) {
    return `${adaptee.className} alone — no Target collaborator`
  }
  return `${adapterClass.className} wraps ${adaptee.className}`
}

export function liveJava(attached: boolean, outcome: PowerOutcome | null): string {
  if (!attached) {
    const lines = [
      `${adaptee.className} plug = new ${adaptee.className}();`,
      '// EuropeanSocket client expects providePower() — plug only has output120V()',
      '// europeanSocket.providePower(); // compile-time / runtime mismatch',
    ]
    if (outcome && !outcome.ok) {
      lines.push(`// last attempt: ${outcome.message}`)
    } else {
      lines.push('// attach TravelAdapter before calling the Target API')
    }
    return lines.join('\n')
  }

  const lines = [
    `EuropeanSocket europeanSocket = new ${adapterClass.className}(new ${adaptee.className}());`,
  ]
  if (outcome?.ok) {
    lines.push(`europeanSocket.providePower(); // → ${outcome.message}`)
  } else if (outcome && !outcome.ok) {
    lines.push('// detached or mismatched — last attempt was rejected')
  } else {
    lines.push('europeanSocket.providePower(); // Target → Adapter → Adaptee')
  }
  return lines.join('\n')
}

export const participants = [
  ['Target', 'EuropeanSocket', 'Hotel outlet API the client calls: providePower().'],
  ['Adaptee', 'AmericanPlug', 'Existing plug with mismatched output120V() API.'],
  ['Adapter', 'TravelAdapter', 'Implements EuropeanSocket and translates calls to AmericanPlug.'],
] as const

export function javaSource(attached: boolean, outcome: PowerOutcome | null): string {
  const clientBody = attached
    ? [
        '        EuropeanSocket europeanSocket = new TravelAdapter(new AmericanPlug());',
        outcome?.ok
          ? '        europeanSocket.providePower(); // powered via translation'
          : '        europeanSocket.providePower(); // Target → Adapter → Adaptee',
      ]
    : [
        '        AmericanPlug plug = new AmericanPlug();',
        '        // plug has no providePower() — hotel EuropeanSocket rejects the mismatch',
        outcome && !outcome.ok
          ? '        // last attempt rejected without an adapter'
          : '        // attach TravelAdapter before calling EuropeanSocket',
      ]

  return `interface EuropeanSocket {
    void providePower();
}

class AmericanPlug {
    void output120V() {
        System.out.println("120V from American plug");
    }
}

class TravelAdapter implements EuropeanSocket {
    private final AmericanPlug plug;

    TravelAdapter(AmericanPlug plug) {
        this.plug = plug;
    }

    public void providePower() {
        plug.output120V(); // translate Target → Adaptee
    }
}

public class AdapterDemo {
    public static void main(String[] args) {
${clientBody.join('\n')}
    }
}`
}
