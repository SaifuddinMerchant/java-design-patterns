export const logisticsOptions = [
  {
    id: 'road',
    label: 'Road',
    detail: 'Trucks over highways',
    creatorClass: 'RoadLogistics',
    productClass: 'Truck',
    deliverMessage: 'Truck delivers by road',
  },
  {
    id: 'sea',
    label: 'Sea',
    detail: 'Ships across oceans',
    creatorClass: 'SeaLogistics',
    productClass: 'Ship',
    deliverMessage: 'Ship delivers by sea',
  },
  {
    id: 'rail',
    label: 'Rail',
    detail: 'Trains along tracks',
    creatorClass: 'RailLogistics',
    productClass: 'Train',
    deliverMessage: 'Train delivers by rail',
  },
] as const

export type LogisticsId = (typeof logisticsOptions)[number]['id']

export const defaultLogistics: LogisticsId = 'road'
export const defaultMessage = 'Choose a logistics company, then plan a delivery.'

export type TraceKind = 'shared' | 'creator' | 'product'

export type TraceStep = {
  kind: TraceKind
  text: string
}

export type LabState = {
  selected: LogisticsId
  railAdded: boolean
  trace: TraceStep[]
  message: string
}

export function logisticsMeta(id: LogisticsId) {
  return logisticsOptions.find(item => item.id === id)!
}

/** Road and Sea always exist; Rail only after the learner adds the subclass. */
export function availableLogistics(railAdded: boolean) {
  return logisticsOptions.filter(item => item.id !== 'rail' || railAdded)
}

export function initialLab(): LabState {
  return {
    selected: defaultLogistics,
    railAdded: false,
    trace: [],
    message: defaultMessage,
  }
}

export function resetLab(): LabState {
  return initialLab()
}

/** Pick a creator. Rail is ignored until it has been added. Changing creators clears the previous run. */
export function selectLogistics(state: LabState, id: LogisticsId): LabState {
  if (id === 'rail' && !state.railAdded) {
    return { ...state, message: 'RailLogistics does not exist yet — add Rail first.' }
  }
  const meta = logisticsMeta(id)
  return {
    ...state,
    selected: id,
    trace: [],
    message: `Selected ${meta.creatorClass}. Plan a delivery to see which transport it creates.`,
  }
}

/** Add a new creator subclass. Logistics.planDelivery() is not touched. */
export function addRail(state: LabState): LabState {
  if (state.railAdded) {
    return { ...state, message: 'RailLogistics is already added.' }
  }
  return {
    ...state,
    railAdded: true,
    message: 'Added RailLogistics + Train. Logistics.planDelivery() was not changed.',
  }
}

export function planDelivery(state: LabState): LabState {
  const meta = logisticsMeta(state.selected)
  const trace: TraceStep[] = [
    { kind: 'shared', text: 'logistics.planDelivery() — pack cargo, plan route (shared in Logistics)' },
    { kind: 'creator', text: `${meta.creatorClass}.createTransport() — subclass picks the product` },
    { kind: 'product', text: `new ${meta.productClass}()` },
    { kind: 'product', text: `transport.deliver() → "${meta.deliverMessage}"` },
  ]
  return {
    ...state,
    trace,
    message: `${meta.creatorClass} created a ${meta.productClass}. ${meta.deliverMessage}.`,
  }
}

export const participants = [
  ['Product', 'Transport', 'The interface every created object implements. Truck, Ship, and Train each deliver in their own way.'],
  ['Creator', 'Logistics', 'Owns the shared planDelivery() workflow and declares the abstract createTransport() factory method.'],
  ['Concrete creator', 'RoadLogistics / SeaLogistics', 'Override createTransport() to choose which concrete Transport to build.'],
] as const

export function liveClientUsage(state: LabState): string {
  const meta = logisticsMeta(state.selected)
  const lines = [
    `Logistics logistics = new ${meta.creatorClass}();`,
  ]
  if (state.trace.length === 0) {
    lines.push('// plan a delivery in the playground')
  } else {
    lines.push('logistics.planDelivery();')
    lines.push(`// ${meta.creatorClass} created a ${meta.productClass}`)
  }
  if (state.railAdded) {
    lines.push('// RailLogistics added — Logistics.planDelivery() unchanged')
  }
  return lines.join('\n')
}

export function javaSource(state: LabState): string {
  const meta = logisticsMeta(state.selected)
  const railProduct = state.railAdded
    ? `
class Train implements Transport {
    public void deliver() {
        System.out.println("Train delivers by rail");
    }
}
`
    : ''
  const railCreator = state.railAdded
    ? `
class RailLogistics extends Logistics {
    @Override
    protected Transport createTransport() {
        return new Train();
    }
}
`
    : ''

  return `/** Product: what every creator returns. */
interface Transport {
    void deliver();
}

class Truck implements Transport {
    public void deliver() {
        System.out.println("Truck delivers by road");
    }
}

class Ship implements Transport {
    public void deliver() {
        System.out.println("Ship delivers by sea");
    }
}
${railProduct}
/** Creator: shared workflow plus the factory method. */
abstract class Logistics {
    void planDelivery() {
        System.out.println("Packing cargo and planning the route");
        Transport transport = createTransport();
        transport.deliver();
    }

    /** Factory method: subclasses decide which Transport to create. */
    protected abstract Transport createTransport();
}

/** Concrete creators. */
class RoadLogistics extends Logistics {
    @Override
    protected Transport createTransport() {
        return new Truck();
    }
}

class SeaLogistics extends Logistics {
    @Override
    protected Transport createTransport() {
        return new Ship();
    }
}
${railCreator}
public class LogisticsDemo {
    public static void main(String[] args) {
        Logistics logistics = new ${meta.creatorClass}();
        logistics.planDelivery();
    }
}`
}
