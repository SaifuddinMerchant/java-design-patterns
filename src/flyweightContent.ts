export const treeTypes = [
  {
    id: 'oak',
    label: 'Oak',
    detail: 'Broad leaf canopy',
    className: 'OakTreeType',
    texture: 'broad-leaf',
    color: '#3f6b3a',
  },
  {
    id: 'pine',
    label: 'Pine',
    detail: 'Needle evergreen',
    className: 'PineTreeType',
    texture: 'needles',
    color: '#2f5a4a',
  },
] as const

export type TreeTypeId = (typeof treeTypes)[number]['id']

export const GRID_SIZE = 5
export const defaultTreeType: TreeTypeId = 'oak'
export const defaultLastMessage = 'Choose Oak or Pine, then plant on an empty cell.'

export type Planting = {
  row: number
  col: number
  typeId: TreeTypeId
}

export type FactoryOutcome = 'created' | 'cache-hit'

export type PlantResult = {
  plantings: Planting[]
  cache: TreeTypeId[]
  planted: boolean
  outcome: FactoryOutcome | null
  message: string
}

export function treeTypeMeta(id: TreeTypeId) {
  return treeTypes.find(item => item.id === id)!
}

export function emptyPlantings(): Planting[] {
  return []
}

export function emptyCache(): TreeTypeId[] {
  return []
}

export function cellKey(row: number, col: number): string {
  return `${row},${col}`
}

export function plantingAt(plantings: Planting[], row: number, col: number): Planting | undefined {
  return plantings.find(item => item.row === row && item.col === col)
}

export function sharedTypeCount(cache: TreeTypeId[]): number {
  return cache.length
}

/** Get or create a TreeType flyweight. First call creates; later calls cache-hit. */
export function getTreeType(cache: TreeTypeId[], typeId: TreeTypeId): { cache: TreeTypeId[]; outcome: FactoryOutcome } {
  if (cache.includes(typeId)) {
    return { cache, outcome: 'cache-hit' }
  }
  return { cache: [...cache, typeId], outcome: 'created' }
}

export function plantTree(
  plantings: Planting[],
  cache: TreeTypeId[],
  typeId: TreeTypeId,
  row: number,
  col: number,
): PlantResult {
  if (row < 0 || col < 0 || row >= GRID_SIZE || col >= GRID_SIZE) {
    return {
      plantings,
      cache,
      planted: false,
      outcome: null,
      message: 'Cell is outside the forest grid.',
    }
  }

  if (plantingAt(plantings, row, col)) {
    return {
      plantings,
      cache,
      planted: false,
      outcome: null,
      message: `Cell (${row}, ${col}) already has a tree — plant ignored.`,
    }
  }

  const { cache: nextCache, outcome } = getTreeType(cache, typeId)
  const meta = treeTypeMeta(typeId)
  const nextPlantings = [...plantings, { row, col, typeId }]
  const action = outcome === 'created'
    ? `factory created ${meta.className}`
    : `factory cache hit for ${meta.className}`

  return {
    plantings: nextPlantings,
    cache: nextCache,
    planted: true,
    outcome,
    message: `Planted ${meta.label} at (${row}, ${col}) — ${action}.`,
  }
}

export function resetForest(): { plantings: Planting[]; cache: TreeTypeId[]; message: string } {
  return {
    plantings: emptyPlantings(),
    cache: emptyCache(),
    message: defaultLastMessage,
  }
}

export const participants = [
  ['Flyweight', 'TreeType', 'Intrinsic shared state: name, color, and texture for Oak or Pine.'],
  ['Factory', 'TreeFactory', 'Creates a TreeType once, then returns the cached flyweight on later requests.'],
  ['Context', 'Tree / Forest', 'Extrinsic state: grid position. Many plantings point at few TreeTypes.'],
] as const

export function livePlantUsage(plantings: Planting[], cache: TreeTypeId[], lastMessage: string): string {
  const lines = [
    'TreeFactory factory = new TreeFactory();',
    'Forest forest = new Forest();',
  ]

  if (plantings.length === 0) {
    lines.push('// grid empty — plant Oak or Pine on a cell')
    lines.push(`// ${lastMessage}`)
    return lines.join('\n')
  }

  for (const planting of plantings) {
    const meta = treeTypeMeta(planting.typeId)
    lines.push(`forest.plantTree(${planting.row}, ${planting.col}, "${meta.label}", factory);`)
  }

  lines.push(`// planted=${plantings.length}, sharedTypes=${cache.length}`)
  if (cache.length > 0) {
    lines.push(`// cache: ${cache.map(id => treeTypeMeta(id).className).join(', ')}`)
  }
  return lines.join('\n')
}

export function javaSource(plantings: Planting[], cache: TreeTypeId[]): string {
  const plantLines = plantings.length === 0
    ? [
      '        // empty forest — plant from the playground',
      '        System.out.println(forest.size() + " trees, " + factory.cacheSize() + " types");',
    ]
    : [
      ...plantings.map(planting => {
        const meta = treeTypeMeta(planting.typeId)
        return `        forest.plantTree(${planting.row}, ${planting.col}, "${meta.label}", factory);`
      }),
      `        System.out.println(forest.size() + " trees, " + factory.cacheSize() + " types");`,
      `        // shared: ${cache.length === 0 ? 'none yet' : cache.map(id => treeTypeMeta(id).className).join(', ')}`,
    ]

  return `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Intrinsic state shared across many plantings. */
class TreeType {
    final String name;
    final String color;
    final String texture;

    TreeType(String name, String color, String texture) {
        this.name = name;
        this.color = color;
        this.texture = texture;
    }

    void draw(int x, int y) {
        System.out.println(name + " at (" + x + "," + y + ") [" + color + "/" + texture + "]");
    }
}

/** Factory: create once, then cache-hit. */
class TreeFactory {
    private final Map<String, TreeType> cache = new HashMap<>();

    TreeType getTreeType(String name, String color, String texture) {
        TreeType type = cache.get(name);
        if (type == null) {
            type = new TreeType(name, color, texture);
            cache.put(name, type);
            System.out.println("created " + name);
        } else {
            System.out.println("cache hit " + name);
        }
        return type;
    }

    int cacheSize() { return cache.size(); }
}

/** Context: extrinsic position + shared TreeType. */
class Tree {
    final int x;
    final int y;
    final TreeType type;

    Tree(int x, int y, TreeType type) {
        this.x = x;
        this.y = y;
        this.type = type;
    }

    void draw() { type.draw(x, y); }
}

class Forest {
    private final List<Tree> trees = new ArrayList<>();

    void plantTree(int x, int y, String name, TreeFactory factory) {
        String color = name.equals("Oak") ? "#3f6b3a" : "#2f5a4a";
        String texture = name.equals("Oak") ? "broad-leaf" : "needles";
        TreeType type = factory.getTreeType(name, color, texture);
        trees.add(new Tree(x, y, type));
    }

    int size() { return trees.size(); }
}

public class FlyweightDemo {
    public static void main(String[] args) {
        TreeFactory factory = new TreeFactory();
        Forest forest = new Forest();
${plantLines.join('\n')}
    }
}`
}
