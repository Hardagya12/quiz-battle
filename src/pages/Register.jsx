import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RetroBackground from "../components/RetroBackground";
import Sidebar from "../components/Sidebar";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    const result = await register(username, email, password);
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
          <h2 className="text-neo-black text-lg sm:text-xl font-mono font-bold uppercase tracking-widest">Register</h2>
        </header>
        
        {error &&
          <div className="bg-neo-primary text-neo-white font-mono text-sm p-3 mb-4 border-2 border-neo-black text-center animate-shake">
            {error}
          </div>
        }
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="font-mono uppercase text-xs font-bold mb-1 block">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
              maxLength={20}
              disabled={loading}
              className="neo-input"
              placeholder="Player123"
            />
          </div>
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
              minLength={6}
              disabled={loading}
              className="neo-input"
              placeholder="Min. 6 characters"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="font-mono uppercase text-xs font-bold mb-1 block">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={loading}
              className="neo-input"
              placeholder="Re-enter password"
            />
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "CREATING..." : "CREATE ACCOUNT"}
          </button>
        </form>
        
        <p className="text-center mt-6 text-neo-black font-mono text-xs">
          ALREADY A PLAYER? <Link to="/login" className="text-neo-primary font-bold underline hover:text-neo-secondary">LOGIN</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
