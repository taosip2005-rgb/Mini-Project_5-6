import { FileText, Pencil, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export default function NoteCard({ note, onEdit, onDelete }) {
  const date = note.createdAt?.toDate
    ? note.createdAt.toDate().toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
    : "Just now";

  return (
    <Card className="group transition hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><FileText size={19} /></span>
          <div className="flex gap-1 opacity-100 transition sm:opacity-70 sm:group-hover:opacity-100">
            <Button variant="ghost" size="icon" onClick={() => onEdit(note)} aria-label={`Edit ${note.title}`}><Pencil size={16} /></Button>
            <Button variant="ghost" size="icon" className="text-rose-500 hover:bg-rose-50 hover:text-rose-600" onClick={() => onDelete(note)} aria-label={`Delete ${note.title}`}><Trash2 size={16} /></Button>
          </div>
        </div>
        <h3 className="break-words text-base font-bold text-slate-900">{note.title}</h3>
        <p className="mt-2 line-clamp-5 min-h-[7.5rem] whitespace-pre-wrap break-words text-sm leading-6 text-slate-500">{note.content}</p>
        <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-400">{date}</div>
      </CardContent>
    </Card>
  );
}
