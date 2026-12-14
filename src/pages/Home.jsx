import { ArrowRight, BookOpenCheck, ShieldCheck, Sparkles, StickyNote } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { useAuth } from "../context/AuthContext";
import { isInstitutionalEmail } from "../lib/utils";

const features = [
  { icon: ShieldCheck, title: "Institutional access", text: "A verified university email keeps your workspace private." },
  { icon: StickyNote, title: "Personal notes", text: "Create, edit and organize your own study notes." },
  { icon: Sparkles, title: "Simple workspace", text: "A clean dashboard that helps you focus on what matters." },
];

export default function Home() {
  const { user } = useAuth();
  const destination = user?.emailVerified && isInstitutionalEmail(user.email) ? "/dashboard" : "/login";

  return (
    <div className="min-h-screen overflow-hidden bg-[#f6f8fc]">
      <header className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <div className="flex items-center gap-2">
          <Link to="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
          <Link to="/register"><Button size="sm">Get started <ArrowRight size={15} /></Button></Link>
        </div>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:pb-28 md:pt-20 lg:px-8">
          <div className="absolute -left-32 top-12 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> YOUR SPACE. YOUR NOTES. YOUR CAMPUS.
            </div>
            <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              A clearer space for <span className="text-blue-600">campus life.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
              Keep your study notes and everyday ideas together in a secure, personal workspace built for university students.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={destination}><Button className="h-12 px-6">Open workspace <ArrowRight size={17} /></Button></Link>
              <Link to="/register"><Button variant="outline" className="h-12 px-6">Create an account</Button></Link>
            </div>
            <div className="mt-8 flex items-center gap-3 text-xs font-medium text-slate-500">
              <ShieldCheck size={17} className="text-emerald-600" /> Available to verified institutional email users
            </div>
          </div>

          <div className="relative z-10">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-indigo-100 blur-3xl" />
            <Card className="relative overflow-hidden rounded-3xl border-0 bg-white p-2 shadow-[0_24px_80px_-30px_rgba(30,64,175,.28)]">
              <div className="rounded-2xl bg-slate-50 p-5 sm:p-7">
                <div className="flex items-center justify-between">
                  <div><p className="text-xs font-semibold text-slate-400">YOUR WORKSPACE</p><h2 className="mt-1 text-xl font-extrabold text-slate-900">A fresh start.</h2></div>
                  <span className="rounded-xl bg-blue-100 p-3 text-blue-700"><BookOpenCheck size={22} /></span>
                </div>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white p-4 shadow-sm"><p className="text-xs text-slate-400">Your notes</p><p className="mt-2 text-3xl font-black text-slate-900">01</p><p className="mt-1 text-xs text-slate-500">Ideas in one place</p></div>
                  <div className="rounded-2xl bg-blue-600 p-4 text-white shadow-sm"><p className="text-xs text-blue-100">Your focus</p><p className="mt-2 text-3xl font-black">100%</p><p className="mt-1 text-xs text-blue-100">One task at a time</p></div>
                </div>
                <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm">
                  <div className="mb-3 flex items-center justify-between"><p className="text-sm font-bold text-slate-800">Recent notes</p><span className="text-xs text-blue-600">Preview</span></div>
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"><span className="rounded-lg bg-amber-100 p-2 text-amber-700"><StickyNote size={17} /></span><div><p className="text-sm font-semibold text-slate-800">Ideas &amp; reminders</p><p className="text-xs text-slate-400">Your personal notes appear here</p></div></div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-9 max-w-xl text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">MADE FOR STUDENTS</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">Everything you need to stay organized</h2></div>
            <div className="grid gap-4 md:grid-cols-3">
              {features.map(({ icon: Icon, title, text }) => <Card key={title} className="border-slate-100 shadow-none"><CardContent className="p-6"><span className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600"><Icon size={21} /></span><h3 className="mt-4 font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></CardContent></Card>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-[#f6f8fc] py-7 text-center text-xs text-slate-400">Campus Workspace · Software Development I · CSE-2340</footer>
    </div>
  );
}
