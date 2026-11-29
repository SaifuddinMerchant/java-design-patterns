export const clients = [
  { name: 'Checkout', detail: 'Places orders' },
  { name: 'Billing', detail: 'Records charges' },
  { name: 'Audit', detail: 'Reads the same flags' },
] as const

export const forms = [
  { id: 'eager', label: 'Eager', detail: 'Built at class load' },
  { id: 'lazy', label: 'Lazy holder', detail: 'Built on first call' },
  { id: 'enum', label: 'Enum', detail: 'One JVM-managed constant' },
] as const

export const regions = [
  { id: 'us-east', label: 'US East' },
  { id: 'eu-west', label: 'EU West' },
  { id: 'ap-south', label: 'Asia Pacific' },
] as const

export type ClientName = (typeof clients)[number]['name']
export type FormId = (typeof forms)[number]['id']
export type RegionId = (typeof regions)[number]['id']
export type Focus = 'construct' | 'access' | 'region' | 'read' | 'init'
export type TraceStep = { target: ClientName | 'instance' | 'init'; text: string; focus: Focus }
export type SourceLine = { text: string; focus: Focus | null }

const door = (form: FormId) => (form === 'enum' ? 'AppConfig.INSTANCE' : 'AppConfig.getInstance()')

export function execution(requests: ClientName[], form: FormId, region: RegionId) {
  const trace: TraceStep[] = []
  let created = form === 'eager'
  if (form === 'eager') {
    trace.push({ target: 'instance', text: 'class initialization runs new AppConfig() → instance #1', focus: 'construct' })
  } else if (!requests.length) {
    trace.push({ target: 'init', text: 'No client has called yet — constructor has not run', focus: 'init' })
  }
  for (const name of requests) {
    trace.push({ target: name, text: `${name} calls ${door(form)}`, focus: 'access' })
    if (!created) {
      trace.push({
        target: 'instance',
        text: form === 'enum' ? 'enum constant initializes instance #1' : 'private AppConfig() → instance #1',
        focus: 'construct',
      })
      created = true
    } else {
      trace.push({ target: 'instance', text: 'instance #1 already exists — constructor skipped', focus: 'access' })
    }
    trace.push({ target: name, text: `${name} receives instance #1`, focus: 'access' })
  }
  if (requests.length > 1) {
    trace.push({ target: 'instance', text: 'every request returned instance #1', focus: 'access' })
  }
  if (requests.length) {
    trace.push({ target: 'instance', text: `setRegion("${region}") on instance #1`, focus: 'region' })
    for (const name of requests) trace.push({ target: name, text: `${name}.getRegion() → ${region}`, focus: 'read' })
  }
  return { created, region: created ? region : null, trace }
}

function variables(requests: ClientName[]) {
  const seen = new Map<string, number>()
  return requests.map(name => {
    const count = seen.get(name) ?? 0
    seen.set(name, count + 1)
    return count === 0 ? name.toLowerCase() : `${name.toLowerCase()}${count + 1}`
  })
}

export function snippetLines(requests: ClientName[], form: FormId, region: RegionId): SourceLine[] {
  const lines: SourceLine[] = [{ text: '// One door. The same object.', focus: null }]
  if (!requests.length) {
    lines.push({
      text: form === 'eager' ? '// Class initialization already constructed instance #1.' : '// No call yet, so the instance does not exist.',
      focus: null,
    })
    return lines
  }
  const names = variables(requests)
  for (const variable of names) lines.push({ text: `AppConfig ${variable} = ${door(form)};`, focus: 'access' })
  lines.push({ text: `${names[0]}.setRegion("${region}");`, focus: 'region' })
  if (names.length > 1) lines.push({ text: `System.out.println(${names[0]} == ${names[1]});`, focus: 'access' })
  lines.push({ text: `System.out.println(${names[0]}.getRegion());`, focus: 'read' })
  return lines
}

function clientBody(requests: ClientName[], form: FormId, region: RegionId): SourceLine[] {
  return snippetLines(requests, form, region)
    .filter(line => !line.text.startsWith('//'))
    .map(line => ({ ...line, text: `        ${line.text}` }))
}

function main(requests: ClientName[], form: FormId, region: RegionId, owner: string): SourceLine[] {
  const empty = form === 'eager'
    ? '        // The eager instance already exists; nobody has asked yet.'
    : '        // Nobody has asked yet, so this instance is not created.'
  const body = requests.length ? clientBody(requests, form, region) : [{ text: empty, focus: null }]
  return [
    { text: `public class ${owner} {`, focus: null },
    { text: '    public static void main(String[] args) {', focus: null },
    ...body,
    { text: '    }', focus: null },
    { text: '}', focus: null },
  ]
}

export function javaLines(requests: ClientName[], form: FormId, region: RegionId): SourceLine[] {
  if (form === 'enum') {
    return [
      { text: 'public enum AppConfig {', focus: null },
      { text: '    INSTANCE;', focus: 'construct' },
      { text: '', focus: null },
      { text: '    private String region = "us-east";', focus: null },
      { text: '', focus: null },
      { text: '    public void setRegion(String region) {', focus: 'region' },
      { text: '        this.region = region;', focus: 'region' },
      { text: '    }', focus: null },
      { text: '', focus: null },
      { text: '    public String getRegion() {', focus: 'read' },
      { text: '        return region;', focus: 'read' },
      { text: '    }', focus: null },
      { text: '', focus: null },
      { text: '    public static void main(String[] args) {', focus: null },
      ...(requests.length ? clientBody(requests, form, region) : [{ text: '        // Nobody has asked yet, so INSTANCE is not initialized.', focus: null }]),
      { text: '    }', focus: null },
      { text: '}', focus: null },
    ]
  }
  const holder = form === 'lazy'
  const field: SourceLine[] = holder
    ? [
        { text: '    private static class Holder {', focus: null },
        { text: '        static final AppConfig INSTANCE = new AppConfig();', focus: 'construct' },
        { text: '    }', focus: null },
      ]
    : [{ text: '    private static final AppConfig INSTANCE = new AppConfig();', focus: 'construct' }]
  return [
    { text: 'class AppConfig {', focus: null },
    ...field,
    { text: '    private String region = "us-east";', focus: null },
    { text: '', focus: null },
    { text: '    private AppConfig() {}', focus: 'construct' },
    { text: '', focus: null },
    { text: '    public static AppConfig getInstance() {', focus: 'access' },
    { text: holder ? '        return Holder.INSTANCE;' : '        return INSTANCE;', focus: 'access' },
    { text: '    }', focus: null },
    { text: '', focus: null },
    { text: '    public void setRegion(String region) {', focus: 'region' },
    { text: '        this.region = region;', focus: 'region' },
    { text: '    }', focus: null },
    { text: '', focus: null },
    { text: '    public String getRegion() {', focus: 'read' },
    { text: '        return region;', focus: 'read' },
    { text: '    }', focus: null },
    { text: '}', focus: null },
    { text: '', focus: null },
    ...main(requests, form, region, 'ConfigDemo'),
  ]
}

export function javaSource(requests: ClientName[], form: FormId, region: RegionId) {
  return javaLines(requests, form, region).map(line => line.text).join('\n')
}

export const participants = [
  ['Singleton', 'AppConfig', 'Private construction and one stored instance.'],
  ['Accessor', 'getInstance() or INSTANCE', 'The only door clients are allowed to use.'],
  ['Instance state', 'region', 'A change here is visible to every client.'],
  ['Clients', 'Checkout, Billing, Audit', 'Ask for the instance instead of calling new.'],
  ['Demo', 'ConfigDemo', 'Compares identity and reads the shared region.'],
]
