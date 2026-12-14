import { useCallback, useEffect, useState } from "react";
import { FilePlus2, Search, StickyNote } from "lucide-react";
import PageHeader from "../components/PageHeader";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Alert } from "../components/ui/alert";
import { Card, CardContent } from "../components/ui/card";
import { useAuth } from "../context/AuthContext";
import { createNote, editNote, getUserNotes, removeNote } from "../services/notes";

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const refreshNotes = useCallback(async () => {
    const data = await getUserNotes(user.uid);
    setNotes(data);
  }, [user.uid]);

  useEffect(() => {
    refreshNotes()
      .catch((err) => {
        console.error(err);
        setError("Unable to load notes. Confirm that Firestore is enabled and the security rules are published.");
      })
      .finally(() => setLoading(false));
  }, [refreshNotes]);

  function openCreate() {
    setEditingNote(null);
    setFormOpen(true);
  }

  function openEdit(note) {
    setEditingNote(note);
    setFormOpen(true);
  }

  async function handleSave(values) {
    setError("");
    if (editingNote) {
      await editNote(editingNote.id, values);
    } else {
      await createNote(user.uid, values);
    }
    await refreshNotes();
  }

  async function handleDelete(note) {
    const confirmed = window.confirm(`Delete "${note.title}"? This action cannot be undone.`);
    if (!confirmed) return;

    try {
      await removeNote(note.id);
      await refreshNotes();
    } catch (err) {
      console.error(err);
      setError("Could not delete this note. Please try again.");
    }
  }

  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader eyebrow="YOUR IDEAS, ORGANIZED" title="My Notes" description="Create, search, edit and delete your personal notes. Only you can access the notes saved in your account." action={<Button onClick={openCreate}><FilePlus2 size={16} /> Add note</Button>} />

      {error && <Alert variant="destructive" className="mb-5">{error}</Alert>}

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm"><Search size={17} className="absolute left-3.5 top-3.5 text-slate-400" /><Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search your notes…" className="pl-10" /></div>
        <p className="text-xs font-medium text-slate-400">{notes.length} {notes.length === 1 ? "note" : "notes"} saved</p>
      </div>

      {loading ? (
        <Card><CardContent className="py-16 text-center text-sm text-slate-500">Loading your notes…</CardContent></Card>
      ) : filteredNotes.length === 0 ? (
        <Card><CardContent className="flex flex-col items-center px-5 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-blue-600"><StickyNote size={25} /></span>
          <h2 className="mt-4 text-lg font-bold text-slate-900">{search ? "No matching notes" : "Your notes space is empty"}</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">{search ? "Try a different search term." : "Start by creating your first note. You can edit or remove it whenever you need."}</p>
          {!search && <Button className="mt-5" onClick={openCreate}><FilePlus2 size={16} /> Create your first note</Button>}
        </CardContent></Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredNotes.map((note) => <NoteCard key={note.id} note={note} onEdit={openEdit} onDelete={handleDelete} />)}
        </div>
      )}

      <NoteForm open={formOpen} onOpenChange={setFormOpen} initialNote={editingNote} onSave={handleSave} />
    </div>
  );
}
