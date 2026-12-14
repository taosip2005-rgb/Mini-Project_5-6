import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Alert } from "./ui/alert";
import { Dialog, DialogContent } from "./ui/dialog";

export default function NoteForm({ open, onOpenChange, initialNote, onSave }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(initialNote?.title || "");
    setContent(initialNote?.content || "");
    setError("");
  }, [initialNote, open]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Please complete both the title and note content.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave({ title, content });
      onOpenChange(false);
    } catch (err) {
      setError(err.message || "Could not save this note. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">{initialNote ? "Update entry" : "New entry"}</p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900">{initialNote ? "Edit your note" : "Create a note"}</h2>
          <p className="mt-1 text-sm text-slate-500">Keep your ideas, reminders and study notes in one place.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <Alert variant="destructive">{error}</Alert>}
          <div>
            <label htmlFor="note-title" className="mb-1.5 block text-sm font-semibold text-slate-700">Note title</label>
            <Input id="note-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Data Structures revision" maxLength={100} autoFocus />
          </div>
          <div>
            <label htmlFor="note-content" className="mb-1.5 block text-sm font-semibold text-slate-700">Content</label>
            <textarea id="note-content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your note here…" rows={7} maxLength={10000} className="w-full resize-y rounded-xl border border-slate-200 px-3.5 py-3 text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}><Save size={16} /> {saving ? "Saving…" : "Save note"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
