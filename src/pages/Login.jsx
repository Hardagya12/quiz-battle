import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RetroBackground from "../components/RetroBackground";
import Sidebar from "../components/Sidebar";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      <RetroBackground />
      <Sidebar />
      
      <div className="neo-card w-full max-w-sm sm:max-w-md relative z-10 animate-fade-in">
        <header className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl text-shadow-hard mb-2">Quiz Battle</h1>
          <h2 className="text-neo-black text-lg sm:text-xl font-mono font-bold uppercase tracking-widest">Login</h2>
        </header>
        
        {error &&
          <div className="bg-neo-primary text-neo-white font-mono text-sm p-3 mb-4 border-2 border-neo-black text-center animate-shake">
            {error}
          </div>
        }
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="font-mono uppercase text-xs font-bold mb-1 block">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className="neo-input"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="font-mono uppercase text-xs font-bold mb-1 block">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              className="neo-input"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "ENTERING..." : "ENTER THE ARENA"}
          </button>
        </form>
        
        <p className="text-center mt-6 text-neo-black font-mono text-xs">
          NO ACCOUNT? <Link to="/register" className="text-neo-primary font-bold underline hover:text-neo-secondary">CREATE ONE</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
