import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Clock3, Plus, ShieldCheck, StickyNote } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Alert } from "../components/ui/alert";
import { useAuth } from "../context/AuthContext";
import { getUserNotes } from "../services/notes";

export default function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getUserNotes(user.uid)
      .then((data) => { if (active) setNotes(data); })
      .catch((err) => { console.error(err); if (active) setError("Could not load your notes. Check your Firestore setup and security rules."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user.uid]);

  const firstName = user.email?.split("@")[0]?.split(/[._-]/)[0] || "Student";

  return (
    <div>
      <PageHeader eyebrow="YOUR PERSONAL SPACE" title={`Welcome back, ${firstName}!`} description="Here is a quick overview of your private campus workspace." action={<Link to="/notes"><Button><Plus size={16} /> New note</Button></Link>} />
      {error && <Alert variant="destructive" className="mb-5">{error}</Alert>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card><CardContent className="flex items-center gap-4 p-5"><span className="rounded-xl bg-blue-50 p-3 text-blue-600"><StickyNote size={22} /></span><div><p className="text-sm text-slate-500">Total notes</p><p className="mt-1 text-2xl font-extrabold text-slate-900">{loading ? "—" : notes.length}</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-4 p-5"><span className="rounded-xl bg-emerald-50 p-3 text-emerald-600"><ShieldCheck size={22} /></span><div><p className="text-sm text-slate-500">Account status</p><p className="mt-1 text-lg font-extrabold text-slate-900">Verified</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-4 p-5"><span className="rounded-xl bg-violet-50 p-3 text-violet-600"><BookOpen size={22} /></span><div><p className="text-sm text-slate-500">Workspace</p><p className="mt-1 text-lg font-extrabold text-slate-900">Personal</p></div></CardContent></Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <Card>
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-bold text-slate-900">Recent notes</h2><p className="mt-1 text-xs text-slate-500">Your latest saved thoughts</p></div><Link to="/notes" className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700">View all <ArrowRight size={14} /></Link></div>
          <CardContent className="p-5">
            {loading ? <p className="py-8 text-center text-sm text-slate-400">Loading your notes…</p> : notes.length === 0 ? <div className="py-8 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600"><StickyNote size={22} /></span><p className="mt-3 font-semibold text-slate-800">No notes yet</p><p className="mt-1 text-sm text-slate-500">Create your first note to get started.</p><Link to="/notes"><Button size="sm" className="mt-4">Create a note</Button></Link></div> : <div className="divide-y divide-slate-100">{notes.slice(0, 4).map((note) => <div key={note.id} className="py-3 first:pt-0 last:pb-0"><p className="font-semibold text-slate-800">{note.title}</p><p className="mt-1 line-clamp-2 text-sm text-slate-500">{note.content}</p></div>)}</div>}
          </CardContent>
        </Card>
        <Card className="overflow-hidden border-0 bg-slate-900 text-white">
          <CardContent className="p-6">
            <span className="inline-flex rounded-xl bg-white/10 p-3 text-blue-300"><Clock3 size={21} /></span>
            <h2 className="mt-5 text-xl font-extrabold">A little progress adds up.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Capture an idea, save a reminder or keep track of what you learn. Your notes are private to your account.</p>
            <Link to="/notes"><Button className="mt-6 bg-white text-slate-900 hover:bg-blue-50">Go to My Notes <ArrowRight size={15} /></Button></Link>
          </CardContent>
        </Card>
      </div>
      <p className="mt-6 text-xs text-slate-400">Signed in with {user.email}</p>
    </div>
  );
}
