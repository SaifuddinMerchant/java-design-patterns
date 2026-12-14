export const initialText = 'A first draft.'

export type DocumentSnapshot = { id: number; text: string }

export const javaSource = `import java.util.ArrayList;
import java.util.List;

class TextEditor {
    private String text = "";

    void setText(String text) { this.text = text; }
    String getText() { return text; }

    DocumentSnapshot createSnapshot() {
        return new DocumentSnapshot(text);
    }

    void restore(DocumentSnapshot snapshot) {
        text = snapshot.text;
    }

    // Only TextEditor can create or inspect a snapshot's state.
    static final class DocumentSnapshot {
        private final String text;
        private DocumentSnapshot(String text) { this.text = text; }
    }
}

class SnapshotHistory {
    private final List<TextEditor.DocumentSnapshot> snapshots = new ArrayList<>();

    void save(TextEditor.DocumentSnapshot snapshot) { snapshots.add(snapshot); }
    TextEditor.DocumentSnapshot get(int index) { return snapshots.get(index); }
}

public class MementoDemo {
    public static void main(String[] args) {
        TextEditor editor = new TextEditor();
        SnapshotHistory history = new SnapshotHistory();
        editor.setText("A first draft.");
        history.save(editor.createSnapshot());
        editor.setText("A revised draft.");
        history.save(editor.createSnapshot());
        editor.setText("Unsaved changes");
        editor.restore(history.get(0));
        System.out.println(editor.getText()); // A first draft.
    }
}`
