import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { LogIn, Lock } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const loginState = location.state as { from?: string; adminRequired?: boolean } | undefined;
  const from = loginState?.from || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      if (sessionError) {
        setError("Unable to verify your session. Please try again.");
      } else if (data.session?.user.app_metadata?.role === "admin") {
        navigate(from, { replace: true });
      } else if (data.session || loginState?.adminRequired) {
        setError("Use an authorized administrator account to continue.");
      }
    }).catch(() => {
      if (active) setError("Unable to verify your session. Please try again.");
    });
    return () => { active = false; };
  }, [from, navigate, loginState?.adminRequired]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        setError(signInError.message || "Unable to sign in. Please check your details and try again.");
        return;
      }
      if (data.user?.app_metadata?.role !== "admin") {
        setError("This account does not have administrator access.");
        return;
      }
      navigate(from, { replace: true });
    } catch {
      setError("Unable to sign in. Please check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-shell admin-login">
      <div className="admin-login-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-full bg-sky-500/10 flex items-center justify-center">
            <Lock className="h-6 w-6 text-sky-300" />
          </div>
          <div>
            <p className="text-sm text-slate-300">Supabase Auth</p>
            <h1 className="text-2xl font-bold text-white">Admin Sign In</h1>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm text-slate-300 mb-1 block">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              placeholder="admin@email.com"
            />
          </div>
          <div>
            <label className="text-sm text-slate-300 mb-1 block">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              placeholder="••••••••"
            />
            <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                className="h-3 w-3 accent-sky-400"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />
              Show password
            </label>
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
