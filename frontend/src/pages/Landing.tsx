import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* BACKGROUND BLOBS */}
      <motion.div
        className="pointer-events-none absolute -left-40 -top-40 h-80 w-80 rounded-full bg-sky-500/30 blur-3xl"
        animate={{ x: [0, 40, -20, 0], y: [0, 10, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
      />

      <motion.div
        className="pointer-events-none absolute bottom-[-8rem] right-[-6rem] h-96 w-96 rounded-full bg-purple-600/25 blur-3xl"
        animate={{ x: [0, -30, 10, 0], y: [0, -40, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
      />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* TITLE */}
        <h1 className="text-6xl font-extrabold mb-6">
          SkillMatch <span className="text-sky-400">Hub</span>
        </h1>

        <p className="text-slate-300 text-lg max-w-xl text-center mb-10">
          Match your skills, find mentors, and accelerate your growth.
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex gap-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-8 py-3 bg-sky-500 text-black rounded-xl font-semibold"
            onClick={() => navigate("/login")}
          >
            Login
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-8 py-3 bg-emerald-500 text-black rounded-xl font-semibold"
            onClick={() => navigate("/register")}
          >
            Register
          </motion.button>
        </div>
      </main>
    </div>
  );
}
