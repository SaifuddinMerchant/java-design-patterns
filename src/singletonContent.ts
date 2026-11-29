export const forms = [
  {
    id: 'eager', label: 'Eager', detail: 'Create when the class loads',
    summary: 'Eager initialization makes the instance available as soon as the class initializes.',
    timing: 'At class initialization', tradeoff: 'Simple and thread-safe. The instance is created even if no code uses it.',
  },
  {
    id: 'lazy', label: 'Lazy holder', detail: 'Create on first access',
    summary: 'The holder class initializes only when getInstance() first references it.',
    timing: 'On first access', tradeoff: 'Lazy and thread-safe with a small, idiomatic holder class.',
  },
  {
    id: 'double-checked', label: 'Double-checked locking', detail: 'Lazy, synchronized first access',
    summary: 'The volatile instance is created on first access; synchronization protects initialization.',
    timing: 'On first access', tradeoff: 'Lazy and thread-safe, but more complex. volatile and both checks matter.',
  },
  {
    id: 'enum', label: 'Enum', detail: 'One JVM-managed constant',
    summary: 'The enum constant is initialized by the JVM when AppConfig is first used.',
    timing: 'When the enum initializes', tradeoff: 'Very concise and serialization-safe; less suited to extending another class.',
  },
] as const

export type FormId = (typeof forms)[number]['id']
export type SourceLine = string

export function javaLines(form: FormId): SourceLine[] {
  if (form === 'enum') return [
    'public enum AppConfig {',
    '    INSTANCE;',
    '',
    '    private String region = "US East";',
    '',
    '    public String getRegion() { return region; }',
    '    public void setRegion(String region) { this.region = region; }',
    '}',
    '',
    'class ConfigDemo {',
    '    public static void main(String[] args) {',
    '        AppConfig config = AppConfig.INSTANCE;',
    '        System.out.println(config.getRegion());',
    '    }',
    '}',
  ]

  const holder = form === 'lazy'
  const dcl = form === 'double-checked'
  const instanceLines = holder
    ? ['    private static class Holder {', '        private static final AppConfig INSTANCE = new AppConfig();', '    }', '', '    public static AppConfig getInstance() {', '        return Holder.INSTANCE;', '    }']
    : dcl
      ? ['    private static volatile AppConfig instance;', '', '    public static AppConfig getInstance() {', '        if (instance == null) {', '            synchronized (AppConfig.class) {', '                if (instance == null) {', '                    instance = new AppConfig();', '                }', '            }', '        }', '        return instance;', '    }']
      : ['    private static final AppConfig INSTANCE = new AppConfig();', '', '    public static AppConfig getInstance() {', '        return INSTANCE;', '    }']

  return [
    'class AppConfig {',
    ...instanceLines,
    '',
    '    private String region = "US East";',
    '    private AppConfig() {}',
    '',
    '    public String getRegion() { return region; }',
    '    public void setRegion(String region) { this.region = region; }',
    '}',
    '',
    'class ConfigDemo {',
    '    public static void main(String[] args) {',
    '        AppConfig config = AppConfig.getInstance();',
    '        System.out.println(config.getRegion());',
    '    }',
    '}',
  ]
}
