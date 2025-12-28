import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import RetroBackground from "../components/RetroBackground";
import Sidebar from "../components/Sidebar";
import { TIERS } from "../utils/constants";
import { IoPersonCircleOutline, IoStatsChart, IoMedalOutline } from "react-icons/io5";

const Profile = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userTier = TIERS.find(t => t.name === (user?.stats?.rating?.tier || "Bronze")) || TIERS[0];

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const response = await api.get("/progression/history");
        setHistory(response.data.history || []);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch game history.");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <RetroBackground />
        <Sidebar />
        <div className="relative z-10 text-neo-black font-pixel text-2xl animate-pulse">
          LOADING PROFILE...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-neo-bg">
      <RetroBackground />
      <Sidebar />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-shadow-hard mb-2">My Profile</h1>
          <p className="font-mono text-neo-black sm:text-lg">
            Welcome back, <span className="text-neo-primary font-bold">{user.username}</span>.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left Column: User Info & Stats */}
          <aside className="lg:col-span-1 space-y-6 sm:space-y-8">
            <section className="neo-card p-4 sm:p-6 text-center">
              <IoPersonCircleOutline className="text-6xl mx-auto mb-4 text-neo-black" />
              <h2 className="text-2xl font-pixel">{user.username}</h2>
              <p className="font-mono text-sm text-gray-500">{user.email}</p>

              <div className="mt-4 pt-4 border-t-2 border-neo-black">
                <div
                  className="px-4 py-2 border-2 border-neo-black text-lg font-bold text-neo-black inline-block"
                  style={{ backgroundColor: userTier.color }}
                >
                  {userTier.name} Tier
                </div>
                <p className="font-mono mt-2">{user.stats.rating.overall} MMR</p>
              </div>
            </section>

            <section className="neo-card p-4 sm:p-6">
              <h3 className="font-pixel text-xl mb-4 flex items-center gap-2">
                <IoStatsChart className="text-neo-secondary" />
                Battle Stats
              </h3>
              <div className="space-y-2 font-mono text-sm">
                <div className="flex justify-between"><span>Total Matches:</span> <span className="font-bold">{user.stats.totalGames}</span></div>
                <div className="flex justify-between"><span>Wins:</span> <span className="font-bold text-neo-green">{user.stats.wins}</span></div>
                <div className="flex justify-between"><span>Win Rate:</span> <span className="font-bold">{((user.stats.wins / user.stats.totalGames) * 100).toFixed(1)}%</span></div>
                <div className="flex justify-between"><span>Average Score:</span> <span className="font-bold">{Math.round(user.stats.averageScore)}</span></div>
              </div>
            </section>
          </aside>

          {/* Right Column: Game History */}
          <div className="lg:col-span-2">
            <section className="neo-card p-4 sm:p-6">
              <h3 className="font-pixel text-xl mb-4 flex items-center gap-2">
                <IoMedalOutline className="text-neo-primary" />
                Match History
              </h3>
              {error && <p className="text-neo-primary font-bold text-center">{error}</p>}
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 -mr-2">
                {history.length > 0 ? (
                  history.map((game) => (
                    <div key={game._id} className="border-2 border-neo-black p-3 bg-neo-bg flex justify-between items-center">
                      <div>
                        <p className="font-bold text-sm sm:text-base">
                          vs {game.players.find(p => p.user._id !== user.id)?.user.username || 'Unknown'}
                          <span className="ml-2 px-2 py-0.5 bg-neo-accent border border-neo-black text-xs font-bold uppercase">{game.category}</span>
                        </p>
                        <p className="text-xs text-gray-600 font-mono">{new Date(game.finishedAt).toLocaleString()}</p>
                      </div>
                      <div className={`text-lg font-pixel ${game.players.find(p => p.user._id === user.id)?.isWinner ? 'text-neo-green' : 'text-neo-primary'}`}>
                        {game.players.find(p => p.user._id === user.id)?.isWinner ? 'WIN' : 'LOSS'}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center font-mono text-gray-500">No matches played yet. Go fight!</p>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
