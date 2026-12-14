import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, LockKeyhole, UserPlus } from "lucide-react";
import Logo from "../components/Logo";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Alert } from "../components/ui/alert";
import { Card, CardContent } from "../components/ui/card";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (password.length < 6) {
      setError("Your password must contain at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      await register(email, password);
      setSuccess("Your account was created. A verification link has been sent to your institutional inbox. Verify your email before signing in.");
      setTimeout(() => navigate("/login", { state: { message: "Verify your institutional email first, then sign in." } }), 3500);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-blue-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />
        <Logo light />
        <div className="relative max-w-lg pb-10">
          <p className="text-xs font-bold tracking-[.2em] text-blue-100">GET STARTED</p>
          <h1 className="mt-4 text-5xl font-black leading-tight">Make room for your best ideas.</h1>
          <p className="mt-5 leading-8 text-blue-100">Create your personal campus workspace and keep your notes close, organized and private.</p>
        </div>
        <p className="text-xs text-blue-200">Campus Workspace · CSE-2340</p>
      </aside>
      <main className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"><ArrowLeft size={16} /> Back to home</Link>
          <div className="mb-9 lg:hidden"><Logo /></div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">CREATE YOUR ACCOUNT</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Join Campus Workspace</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Register using your university's institutional email.</p>
          {error && <Alert variant="destructive" className="mt-5">{error}</Alert>}
          {success && <Alert className="mt-5">{success}</Alert>}
          <Card className="mt-6 border-0 shadow-none">
            <CardContent className="p-0">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label htmlFor="register-email" className="mb-2 block text-sm font-semibold text-slate-700">Institutional email</label><div className="relative"><Mail size={17} className="absolute left-3.5 top-3.5 text-slate-400" /><Input id="register-email" type="email" className="pl-10" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></div><p className="mt-1.5 text-xs text-slate-400">Accepted domain: @ac.bd and institutional subdomains such as @iiuc.ac.bd.</p></div>
                <div><label htmlFor="register-password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label><div className="relative"><LockKeyhole size={17} className="absolute left-3.5 top-3.5 text-slate-400" /><Input id="register-password" type="password" className="pl-10" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" /></div></div>
                <div><label htmlFor="confirm-password" className="mb-2 block text-sm font-semibold text-slate-700">Confirm password</label><Input id="confirm-password" type="password" placeholder="Re-enter your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required autoComplete="new-password" /></div>
                <Button type="submit" block className="w-full" disabled={busy || Boolean(success)}><UserPlus size={16} /> {busy ? "Creating account…" : "Create account"}</Button>
              </form>
            </CardContent>
          </Card>
          <p className="mt-7 text-center text-sm text-slate-500">Already registered? <Link to="/login" className="font-bold text-blue-600 hover:text-blue-700">Sign in</Link></p>
        </div>
      </main>
    </div>
  );
}
