import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, Mail } from "lucide-react";
import Logo from "../components/Logo";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Alert } from "../components/ui/alert";
import { Card, CardContent } from "../components/ui/card";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const notice = location.state?.message;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Check your details and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
        <Logo light />
        <div className="relative max-w-lg pb-10">
          <p className="text-xs font-bold tracking-[.2em] text-blue-300">WELCOME BACK</p>
          <h1 className="mt-4 text-5xl font-black leading-tight">Your campus work, right where you left it.</h1>
          <p className="mt-5 leading-8 text-slate-300">Sign in with your verified institutional email to access your private notes and workspace.</p>
        </div>
        <p className="text-xs text-slate-500">Campus Workspace · CSE-2340</p>
      </aside>
      <main className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"><ArrowLeft size={16} /> Back to home</Link>
          <div className="mb-7 lg:hidden"><Logo /></div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">PRIVATE WORKSPACE</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Sign in to your account</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Use your verified institutional email address.</p>
          {notice && <Alert className="mt-5">{notice}</Alert>}
          {error && <Alert variant="destructive" className="mt-5">{error}</Alert>}
          <Card className="mt-6 border-0 shadow-none">
            <CardContent className="p-0">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div><label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Institutional email</label><div className="relative"><Mail size={17} className="absolute left-3.5 top-3.5 text-slate-400" /><Input id="email" type="email" className="pl-10" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></div></div>
                <div><label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label><div className="relative"><LockKeyhole size={17} className="absolute left-3.5 top-3.5 text-slate-400" /><Input id="password" type="password" className="pl-10" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></div></div>
                <Button type="submit" block className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in securely"}</Button>
              </form>
            </CardContent>
          </Card>
          <p className="mt-7 text-center text-sm text-slate-500">New to Campus Workspace? <Link to="/register" className="font-bold text-blue-600 hover:text-blue-700">Create an account</Link></p>
          <p className="mt-5 text-center text-xs leading-5 text-slate-400">Only verified email addresses under the ac.bd institutional domain can enter the workspace.</p>
        </div>
      </main>
    </div>
  );
}
