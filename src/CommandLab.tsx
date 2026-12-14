import { useState } from 'react'

type Shape = 'Circle' | 'Square'
type Action = { id: number; shape: Shape }

const java = `import java.util.*;

interface Command {
    void execute();
    void undo();
}

class Drawing {
    final List<String> shapes = new ArrayList<>();
    void add(String shape) { shapes.add(shape); }
    void removeLast() { shapes.removeLast(); }
}

class PlaceShapeCommand implements Command {
    private final Drawing drawing;
    private final String shape;
    PlaceShapeCommand(Drawing drawing, String shape) {
        this.drawing = drawing;
        this.shape = shape;
    }
    public void execute() { drawing.add(shape); }
    public void undo() { drawing.removeLast(); }
}

class CommandHistory {
    private final Deque<Command> done = new ArrayDeque<>();
    private final Deque<Command> undone = new ArrayDeque<>();
    void run(Command command) {
        command.execute();
        done.push(command);
        undone.clear();
    }
    void undo() {
        if (done.isEmpty()) return;
        Command command = done.pop();
        command.undo();
        undone.push(command);
    }
    void redo() {
        if (undone.isEmpty()) return;
        Command command = undone.pop();
        command.execute();
        done.push(command);
    }
}

public class CommandDemo {
    public static void main(String[] args) {
        Drawing drawing = new Drawing();
        CommandHistory history = new CommandHistory();
        history.run(new PlaceShapeCommand(drawing, "Circle"));
        history.run(new PlaceShapeCommand(drawing, "Square"));
        history.undo();
        history.redo();
        System.out.println(drawing.shapes); // [Circle, Square]
    }
}`

export function CommandLab({ tab }: { tab: string }) {
  const [done, setDone] = useState<Action[]>([])
  const [undone, setUndone] = useState<Action[]>([])
  const [nextId, setNextId] = useState(1)
  const [trace, setTrace] = useState('Ready to draw.')
  function add(shape: Shape) {
    setDone([...done, { id: nextId, shape }]); setNextId(nextId + 1); setUndone([])
    setTrace(`CommandHistory.run → PlaceShapeCommand(${shape}).execute → Drawing.add(${shape}). Redo history cleared.`)
  }
  function undo() {
    const action = done[done.length - 1]; if (!action) return
    setDone(done.slice(0, -1)); setUndone([...undone, action]); setTrace(`CommandHistory.undo → PlaceShapeCommand(${action.shape}).undo → Drawing.removeLast()`)
  }
  function redo() {
    const action = undone[undone.length - 1]; if (!action) return
    setUndone(undone.slice(0, -1)); setDone([...done, action]); setTrace(`CommandHistory.redo → PlaceShapeCommand(${action.shape}).execute → Drawing.add(${action.shape})`)
  }
  function reset() { setDone([]); setUndone([]); setNextId(1); setTrace('Ready to draw.') }
  return <>
    <div hidden={tab !== 'Playground'}>
      <div className="section-title"><div><h2>Draw, undo, and redo.</h2><p>Each action is a command. CommandHistory invokes it without knowing how the drawing changes.</p></div></div>
      <section className="lab"><div className="lab-top"><span>DRAWING EDITOR</span><button onClick={reset}>↺ Reset</button></div>
        <div className="coffee-grid"><div className="scene"><small>DRAWING · RECEIVER</small><div className="config" aria-live="polite">{done.length ? done.map(action => <span key={action.id}>{action.shape === 'Circle' ? '●' : '■'} {action.shape} </span>) : 'Empty drawing'}</div><p>CommandHistory → PlaceShapeCommand → Drawing</p></div>
          <div className="ingredients"><h3>Issue a request</h3><p>Adding a shape stores a command. Undo reverses the latest command; redo executes it again.</p><div className="singleton-controls iterator-controls"><button className="primary" onClick={() => add('Circle')}>Add circle</button><button onClick={() => add('Square')}>Add square</button><button onClick={undo} disabled={!done.length}>Undo</button><button onClick={redo} disabled={!undone.length}>Redo</button></div><p>Done: {done.length} · Available to redo: {undone.length}</p><p>A new action after undo discards the redo history.</p></div></div></section>
      <div className="code-trace"><section className="code-panel"><div className="panel-heading">Equivalent Java · current drawing</div><pre><code>{done.length ? done.map(a => `history.run(new PlaceShapeCommand(drawing, "${a.shape}"));`).join('\n') : '// No shapes yet'}</code></pre><div className="code-foot">Equivalent Java · simulated locally in TypeScript</div></section><section className="trace-panel"><div className="panel-heading">Last action</div><div className="trace" aria-live="polite">{trace}</div></section></div>
    </div>
    <article hidden={tab !== 'The concept'}><h2>The problem</h2><p>A toolbar that directly handles every drawing operation becomes coupled to the editor and must implement history itself. Command packages each request and its receiver into an object. A history can execute and reverse requests through one interface.</p><h3>Pattern anatomy</h3><div className="anatomy"><div><small>Client</small><b>Editor</b><p>Creates commands and supplies the drawing.</p></div><div><small>Invoker</small><b>CommandHistory</b><p>Executes commands and manages undo and redo.</p></div><div><small>Command</small><b>PlaceShapeCommand</b><p>Stores a shape and its receiver; implements execute and undo.</p></div><div><small>Receiver</small><b>Drawing</b><p>Performs the actual changes.</p></div></div><h3>When to use it</h3><p>Use commands for requests that need history, deferred execution, or queueing. Undo requires enough saved state to reverse an action, and not every action can be undone. Command objects and history add complexity that simple direct calls may not need.</p><h3>Command vs. Strategy</h3><p>Command represents a request that can be recorded or replayed. Strategy selects an interchangeable algorithm.</p><h2>Where you have seen this pattern</h2><p>Swing actions encapsulate UI actions for controls. Runnable is a command-like abstraction that packages work for later execution, but does not itself provide undo.</p></article>
    <article hidden={tab !== 'Java implementation'}><h2>Drawing commands in Java</h2><p>Save this complete example as CommandDemo.java and use Java 21 or later. The history assumes it alone modifies the drawing, so undo can remove the last shape.</p><pre><code>{java}</code></pre></article>
  </>
}
