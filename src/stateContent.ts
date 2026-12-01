export const states = [
  {
    id: 'Idle',
    className: 'IdleState',
    summary: 'Waiting for a coin. Select is rejected; insert accepts when stock remains.',
  },
  {
    id: 'HasCoin',
    className: 'HasCoinState',
    summary: 'Coin held. Eject returns to Idle; select starts the Sold dispense path.',
  },
  {
    id: 'Sold',
    className: 'SoldState',
    summary: 'Brief dispense step after a successful select before Idle or SoldOut.',
  },
  {
    id: 'SoldOut',
    className: 'SoldOutState',
    summary: 'No stock left. Insert, eject, and select are rejected until reset.',
  },
] as const

export type StateId = (typeof states)[number]['id']
export type MachineAction = 'insert' | 'eject' | 'select' | 'reset'

/** Small fixed stock so learners can return to Idle once, then reach SoldOut. */
export const INITIAL_STOCK = 2

export type ActionOutcome = {
  action: MachineAction
  accepted: boolean
  handler: StateId
  message: string
  /** Present when select dispensed through the brief Sold step. */
  viaSold: boolean
}

export type MachineSnapshot = {
  state: StateId
  stock: number
  last: ActionOutcome | null
}

export function stateMeta(id: StateId) {
  return states.find(item => item.id === id)!
}

export function initialMachine(): MachineSnapshot {
  return {
    state: 'Idle',
    stock: INITIAL_STOCK,
    last: null,
  }
}

export function insertCoin(machine: MachineSnapshot): MachineSnapshot {
  if (machine.state === 'SoldOut') {
    return {
      ...machine,
      last: {
        action: 'insert',
        accepted: false,
        handler: 'SoldOut',
        message: 'SoldOut rejected insert — machine is empty',
        viaSold: false,
      },
    }
  }

  if (machine.state === 'HasCoin') {
    return {
      ...machine,
      last: {
        action: 'insert',
        accepted: false,
        handler: 'HasCoin',
        message: 'HasCoin rejected insert — coin already held',
        viaSold: false,
      },
    }
  }

  if (machine.state === 'Idle') {
    if (machine.stock <= 0) {
      return {
        state: 'SoldOut',
        stock: 0,
        last: {
          action: 'insert',
          accepted: false,
          handler: 'Idle',
          message: 'Idle found no stock — moved to SoldOut and rejected insert',
          viaSold: false,
        },
      }
    }
    return {
      state: 'HasCoin',
      stock: machine.stock,
      last: {
        action: 'insert',
        accepted: true,
        handler: 'Idle',
        message: 'Idle accepted coin → HasCoin',
        viaSold: false,
      },
    }
  }

  return {
    ...machine,
    last: {
      action: 'insert',
      accepted: false,
      handler: machine.state,
      message: `${machine.state} rejected insert`,
      viaSold: false,
    },
  }
}

export function ejectCoin(machine: MachineSnapshot): MachineSnapshot {
  if (machine.state === 'HasCoin') {
    return {
      state: 'Idle',
      stock: machine.stock,
      last: {
        action: 'eject',
        accepted: true,
        handler: 'HasCoin',
        message: 'HasCoin ejected coin → Idle (no dispense)',
        viaSold: false,
      },
    }
  }

  if (machine.state === 'SoldOut') {
    return {
      ...machine,
      last: {
        action: 'eject',
        accepted: false,
        handler: 'SoldOut',
        message: 'SoldOut rejected eject — no coin to return',
        viaSold: false,
      },
    }
  }

  return {
    ...machine,
    last: {
      action: 'eject',
      accepted: false,
      handler: machine.state,
      message: `${machine.state} rejected eject — no coin held`,
      viaSold: false,
    },
  }
}

export function selectItem(machine: MachineSnapshot): MachineSnapshot {
  if (machine.state === 'HasCoin') {
    const stock = machine.stock - 1
    const next: StateId = stock <= 0 ? 'SoldOut' : 'Idle'
    return {
      state: next,
      stock: Math.max(0, stock),
      last: {
        action: 'select',
        accepted: true,
        handler: 'HasCoin',
        message: `HasCoin selected → Sold dispensed → ${next} (stock ${Math.max(0, stock)})`,
        viaSold: true,
      },
    }
  }

  if (machine.state === 'SoldOut') {
    return {
      ...machine,
      last: {
        action: 'select',
        accepted: false,
        handler: 'SoldOut',
        message: 'SoldOut rejected select — machine is empty',
        viaSold: false,
      },
    }
  }

  return {
    ...machine,
    last: {
      action: 'select',
      accepted: false,
      handler: machine.state,
      message: `${machine.state} rejected select — insert a coin first`,
      viaSold: false,
    },
  }
}

export function resetMachine(): MachineSnapshot {
  return {
    state: 'Idle',
    stock: INITIAL_STOCK,
    last: {
      action: 'reset',
      accepted: true,
      handler: 'Idle',
      message: `Reset → Idle with stock ${INITIAL_STOCK}`,
      viaSold: false,
    },
  }
}

export const participants = [
  ['Context', 'VendingMachine', 'Holds the current State and forwards insert, eject, and select.'],
  ['State', 'State', 'Per-state behavior for the same actions; concrete states own transitions.'],
] as const

export function liveMachineUsage(machine: MachineSnapshot): string {
  const meta = stateMeta(machine.state)
  const lines = [
    'VendingMachine machine = new VendingMachine(2);',
    `// current state → ${meta.className}`,
    `// stock → ${machine.stock}`,
  ]

  if (!machine.last) {
    lines.push('// insertCoin / ejectCoin / selectItem — outcomes depend on current state')
    return lines.join('\n')
  }

  const call =
    machine.last.action === 'insert'
      ? 'machine.insertCoin()'
      : machine.last.action === 'eject'
        ? 'machine.ejectCoin()'
        : machine.last.action === 'select'
          ? 'machine.selectItem()'
          : 'machine.reset()'

  const via = machine.last.viaSold ? ' via Sold' : ''
  lines.push(`${call}; // ${machine.last.accepted ? 'accepted' : 'rejected'} by ${stateMeta(machine.last.handler).className}${via}`)
  lines.push(`// → ${machine.last.message}`)
  return lines.join('\n')
}

export function javaSource(machine: MachineSnapshot): string {
  const current = stateMeta(machine.state).className
  const lastMirror = machine.last
    ? `// last action: ${machine.last.action} → ${machine.last.accepted ? 'accepted' : 'rejected'} by ${stateMeta(machine.last.handler).className}${machine.last.viaSold ? ' via Sold' : ''}\n// ${machine.last.message.replace(/"/g, '\\"')}`
    : '// last action: (none yet) — drive the playground to update this mirror'
  const demoAction = !machine.last
    ? `        // waiting — try insertCoin / ejectCoin / selectItem in the playground`
    : machine.last.action === 'insert'
      ? `        machine.insertCoin(); // ${machine.last.accepted ? 'accepted' : 'rejected'} by ${stateMeta(machine.last.handler).className}`
      : machine.last.action === 'eject'
        ? `        machine.ejectCoin(); // ${machine.last.accepted ? 'accepted' : 'rejected'} by ${stateMeta(machine.last.handler).className}`
        : machine.last.action === 'select'
          ? `        machine.selectItem(); // ${machine.last.accepted ? 'accepted' : 'rejected'} by ${stateMeta(machine.last.handler).className}${machine.last.viaSold ? ' via Sold' : ''}`
          : `        machine.reset(); // restored Idle with stock ${INITIAL_STOCK}`

  return `// Playground mirror → state ${current}, stock ${machine.stock}
${lastMirror}

interface State {
    void insertCoin(VendingMachine machine);
    void ejectCoin(VendingMachine machine);
    void selectItem(VendingMachine machine);
}

class IdleState implements State {
    public void insertCoin(VendingMachine machine) {
        machine.setState(new HasCoinState()); // Idle accepts the coin
    }
    public void ejectCoin(VendingMachine machine) {
        System.out.println("Idle rejected eject");
    }
    public void selectItem(VendingMachine machine) {
        System.out.println("Idle rejected select");
    }
}

class HasCoinState implements State {
    public void insertCoin(VendingMachine machine) {
        System.out.println("HasCoin rejected insert");
    }
    public void ejectCoin(VendingMachine machine) {
        machine.setState(new IdleState()); // return coin, no dispense
    }
    public void selectItem(VendingMachine machine) {
        machine.setState(new SoldState()); // HasCoin starts dispense
        machine.releaseItem();             // Sold → Idle or SoldOut
    }
}

class SoldState implements State {
    public void insertCoin(VendingMachine machine) { /* transient */ }
    public void ejectCoin(VendingMachine machine) { /* transient */ }
    public void selectItem(VendingMachine machine) { /* transient */ }
}

class SoldOutState implements State {
    public void insertCoin(VendingMachine machine) {
        System.out.println("SoldOut rejected insert");
    }
    public void ejectCoin(VendingMachine machine) {
        System.out.println("SoldOut rejected eject");
    }
    public void selectItem(VendingMachine machine) {
        System.out.println("SoldOut rejected select");
    }
}

class VendingMachine {
    private State state = new ${current}();
    private int stock = ${machine.stock};

    VendingMachine(int stock) { this.stock = stock; }

    void setState(State state) { this.state = state; }

    void releaseItem() {
        stock--;
        state = stock > 0 ? new IdleState() : new SoldOutState();
    }

    void insertCoin() { state.insertCoin(this); }
    void ejectCoin() { state.ejectCoin(this); }
    void selectItem() { state.selectItem(this); }
    void reset() { stock = ${INITIAL_STOCK}; state = new IdleState(); }
}

public class StateDemo {
    public static void main(String[] args) {
        VendingMachine machine = new VendingMachine(${machine.stock});
        // current playground state: ${current}
${demoAction}
    }
}`
}
