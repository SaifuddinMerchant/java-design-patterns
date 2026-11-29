export const cpuOptions = ['Intel i5', 'Intel i7', 'AMD Ryzen 5', 'AMD Ryzen 7'] as const
export const ramOptions = ['8 GB', '16 GB', '32 GB', '64 GB'] as const
export const storageOptions = ['256GB SSD', '512GB SSD', '1TB SSD', '2TB SSD'] as const
export const gpuOptions = ['Integrated', 'RTX 4060', 'RTX 4070', 'RX 7600'] as const

export type CpuOption = (typeof cpuOptions)[number]
export type RamOption = (typeof ramOptions)[number]
export type StorageOption = (typeof storageOptions)[number]
export type GpuOption = (typeof gpuOptions)[number]

export type BuilderSelection = {
  cpu: CpuOption | null
  ram: RamOption | null
  storage: StorageOption | null
  gpu: GpuOption | null
}

export const defaults = {
  cpu: 'Intel i5' as CpuOption,
  ram: '16 GB' as RamOption,
  storage: '512GB SSD' as StorageOption,
  gpu: null as GpuOption | null,
}

export const emptySelection = (): BuilderSelection => ({
  cpu: null,
  ram: null,
  storage: null,
  gpu: null,
})

export type BuiltComputer = {
  cpu: CpuOption
  ram: RamOption
  storage: StorageOption
  gpu: GpuOption | null
}

export function resolveComputer(selection: BuilderSelection): BuiltComputer {
  return {
    cpu: selection.cpu ?? defaults.cpu,
    ram: selection.ram ?? defaults.ram,
    storage: selection.storage ?? defaults.storage,
    gpu: selection.gpu,
  }
}

export function fluentConstruction(selection: BuilderSelection): string {
  const lines = ['new Computer.Builder()']
  if (selection.cpu) lines.push(`    .cpu("${selection.cpu}")`)
  if (selection.ram) lines.push(`    .ram("${selection.ram}")`)
  if (selection.storage) lines.push(`    .storage("${selection.storage}")`)
  if (selection.gpu) lines.push(`    .gpu("${selection.gpu}")`)
  lines.push('    .build()')
  return lines.join('\n')
}

export const participants = [
  ['Builder', 'Computer.Builder', 'Collects parts through a fluent API and produces the product.'],
  ['Product', 'Computer', 'The finished configuration assembled by build().'],
  ['Client', 'ComputerDemo', 'Chooses parts step by step, then calls build().'],
] as const

export function javaSource(selection: BuilderSelection): string {
  const client = fluentConstruction(selection)
    .split('\n')
    .map((line, index) => (index === 0 ? `        Computer pc = ${line}` : `            ${line.trim()}`))
    .join('\n')

  return `class Computer {
    private final String cpu;
    private final String ram;
    private final String storage;
    private final String gpu;

    private Computer(Builder builder) {
        this.cpu = builder.cpu;
        this.ram = builder.ram;
        this.storage = builder.storage;
        this.gpu = builder.gpu;
    }

    public String summary() {
        return cpu + " / " + ram + " / " + storage
            + (gpu == null ? "" : " / " + gpu);
    }

    static class Builder {
        private String cpu = "Intel i5";
        private String ram = "16 GB";
        private String storage = "512GB SSD";
        private String gpu;

        Builder cpu(String cpu) {
            this.cpu = cpu;
            return this;
        }

        Builder ram(String ram) {
            this.ram = ram;
            return this;
        }

        Builder storage(String storage) {
            this.storage = storage;
            return this;
        }

        Builder gpu(String gpu) {
            this.gpu = gpu;
            return this;
        }

        Computer build() {
            return new Computer(this);
        }
    }
}

public class ComputerDemo {
    public static void main(String[] args) {
${client};
        System.out.println(pc.summary());
    }
}`
}
