import { BookOpenCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Campus Workspace home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white shadow-sm">
        <BookOpenCheck size={21} />
      </span>
      <span className={`text-base font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
        Campus<span className="text-blue-500">Workspace</span>
      </span>
    </Link>
  );
}
