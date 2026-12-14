import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "../components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f8fc] px-4">
      <div className="max-w-md text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 text-blue-600"><Compass size={30} /></span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-blue-600">404 · PAGE NOT FOUND</p>
        <h1 className="mt-3 text-3xl font-black text-slate-900">This page isn't here.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">The page may have moved or the address may be incorrect.</p>
        <Link to="/" className="mt-7 inline-block"><Button><ArrowLeft size={16} /> Return home</Button></Link>
      </div>
    </main>
  );
}
