export const planes = [
  {
    id: 'alpha',
    callSign: 'Alpha',
    detail: 'Flight Alpha',
    className: 'PlaneAlpha',
  },
  {
    id: 'bravo',
    callSign: 'Bravo',
    detail: 'Flight Bravo',
    className: 'PlaneBravo',
  },
  {
    id: 'charlie',
    callSign: 'Charlie',
    detail: 'Flight Charlie',
    className: 'PlaneCharlie',
  },
] as const

export type PlaneId = (typeof planes)[number]['id']

export type Outcome = 'grant' | 'queue' | 'deny' | 'promote' | 'clear'

/** Short FIFO landing queue — capacity 1 makes deny reachable with three planes. */
export const QUEUE_CAPACITY = 1

export type TowerState = {
  runway: PlaneId | null
  queue: PlaneId[]
  lastOutcome: Outcome | null
  lastPlane: PlaneId | null
  lastMessage: string
}

export function planeMeta(id: PlaneId) {
  return planes.find(item => item.id === id)!
}

export function initialTowerState(): TowerState {
  return {
    runway: null,
    queue: [],
    lastOutcome: null,
    lastPlane: null,
    lastMessage: 'Planes talk only to the tower. Request landing or clear the runway.',
  }
}

export function requestLanding(state: TowerState, planeId: PlaneId): TowerState {
  const plane = planeMeta(planeId)
  if (state.runway === planeId || state.queue.includes(planeId)) {
    return {
      ...state,
      lastOutcome: 'deny',
      lastPlane: planeId,
      lastMessage: `Tower ignores ${plane.callSign} — already on runway or in queue`,
    }
  }

  if (state.runway === null) {
    return {
      ...state,
      runway: planeId,
      lastOutcome: 'grant',
      lastPlane: planeId,
      lastMessage: `Tower GRANTS ${plane.callSign} — runway was free`,
    }
  }

  if (state.queue.length < QUEUE_CAPACITY) {
    const occupant = planeMeta(state.runway)
    return {
      ...state,
      queue: [...state.queue, planeId],
      lastOutcome: 'queue',
      lastPlane: planeId,
      lastMessage: `Tower QUEUES ${plane.callSign} — runway held by ${occupant.callSign}`,
    }
  }

  return {
    ...state,
    lastOutcome: 'deny',
    lastPlane: planeId,
    lastMessage: `Tower DENIES ${plane.callSign} — short queue is full`,
  }
}

export function clearRunway(state: TowerState): TowerState {
  if (state.runway === null) {
    return {
      ...state,
      lastOutcome: 'clear',
      lastPlane: null,
      lastMessage: 'Runway already free — nothing to clear',
    }
  }

  const prior = planeMeta(state.runway)
  if (state.queue.length > 0) {
    const [nextId, ...rest] = state.queue
    const next = planeMeta(nextId)
    return {
      runway: nextId,
      queue: rest,
      lastOutcome: 'promote',
      lastPlane: nextId,
      lastMessage: `Tower clears ${prior.callSign} and PROMOTES ${next.callSign} from the queue`,
    }
  }

  return {
    runway: null,
    queue: [],
    lastOutcome: 'clear',
    lastPlane: state.runway,
    lastMessage: `Tower clears ${prior.callSign} — runway free`,
  }
}

export function planeStatus(state: TowerState, planeId: PlaneId): 'airborne' | 'runway' | 'queued' {
  if (state.runway === planeId) return 'runway'
  if (state.queue.includes(planeId)) return 'queued'
  return 'airborne'
}

export const participants = [
  ['Mediator', 'ControlTower', 'Owns runway and queue rules; colleagues never call each other.'],
  ['Colleague', 'Plane', 'Requests landing through the tower only; no peer references.'],
  ['Client', 'TowerDemo', 'Drives requestLanding and clearRunway on the mediator.'],
] as const

export function liveCoordination(state: TowerState): string {
  const runwayLabel = state.runway ? planeMeta(state.runway).callSign : 'free'
  const queueLabel = state.queue.length
    ? state.queue.map(id => planeMeta(id).callSign).join(', ')
    : 'empty'
  const lines = [
    'ControlTower tower = new ControlTower();',
    'Plane alpha = new Plane("Alpha", tower);',
    'Plane bravo = new Plane("Bravo", tower);',
    'Plane charlie = new Plane("Charlie", tower);',
  ]

  if (state.lastOutcome === null) {
    lines.push('// requestLanding / clearRunway — decisions live in the tower')
  } else if (state.lastPlane && (state.lastOutcome === 'grant' || state.lastOutcome === 'queue' || state.lastOutcome === 'deny')) {
    const name = planeMeta(state.lastPlane).callSign.toLowerCase()
    lines.push(`${name}.requestLanding(); // → ${state.lastOutcome.toUpperCase()}`)
  } else if (state.lastOutcome === 'promote' || state.lastOutcome === 'clear') {
    lines.push(`tower.clearRunway(); // → ${state.lastOutcome.toUpperCase()}`)
  }

  lines.push(`// Runway: ${runwayLabel}`)
  lines.push(`// Queue: ${queueLabel}`)
  return lines.join('\n')
}

export function javaSource(state: TowerState): string {
  const runwayJava = state.runway ? `"${planeMeta(state.runway).callSign}"` : 'null'
  const queueJava = state.queue.length
    ? state.queue.map(id => `"${planeMeta(id).callSign}"`).join(', ')
    : ''
  const lastAction = state.lastMessage.replace(/"/g, '\\"')

  return `import java.util.ArrayDeque;
import java.util.Deque;

interface Mediator {
    void requestLanding(Plane plane);
    void clearRunway();
}

class ControlTower implements Mediator {
    private static final int QUEUE_CAPACITY = ${QUEUE_CAPACITY};
    private Plane runway;
    private final Deque<Plane> queue = new ArrayDeque<>();

    public void requestLanding(Plane plane) {
        if (runway == null) {
            runway = plane;
            plane.notify("GRANTED");
            return;
        }
        if (queue.size() < QUEUE_CAPACITY) {
            queue.addLast(plane);
            plane.notify("QUEUED");
            return;
        }
        plane.notify("DENIED");
    }

    public void clearRunway() {
        if (runway == null) return;
        runway.notify("CLEARED");
        runway = null;
        if (!queue.isEmpty()) {
            Plane next = queue.removeFirst();
            runway = next;
            next.notify("PROMOTED");
        }
    }

    // Playground mirror — current coordination snapshot
    // runway = ${runwayJava}
    // queue  = [${queueJava}]
    // last   = "${lastAction}"
}

class Plane {
    private final String callSign;
    private final Mediator tower;

    Plane(String callSign, Mediator tower) {
        this.callSign = callSign;
        this.tower = tower;
    }

    void requestLanding() {
        tower.requestLanding(this); // never calls other planes
    }

    void notify(String outcome) {
        System.out.println(callSign + " → " + outcome);
    }
}

public class TowerDemo {
    public static void main(String[] args) {
        ControlTower tower = new ControlTower();
        Plane alpha = new Plane("Alpha", tower);
        Plane bravo = new Plane("Bravo", tower);
        Plane charlie = new Plane("Charlie", tower);

        alpha.requestLanding();   // GRANT when free
        bravo.requestLanding();   // QUEUE when busy
        charlie.requestLanding(); // DENY when queue full
        tower.clearRunway();      // PROMOTE next from queue
    }
}`
}
