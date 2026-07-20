import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin");
    } catch (err) {
      setError("Invalid Email or Password");
    }
  };

  return (
    <section className="min-h-screen bg-[#020617] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#1E293B] rounded-2xl p-8 border border-cyan-500 shadow-lg">

        <h1 className="text-4xl font-bold text-cyan-400 text-center mb-8">
          Admin Login
        </h1>

        {error && (
          <p className="text-red-500 mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-lg bg-[#0F172A] text-white outline-none"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-lg bg-[#0F172A] text-white outline-none"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-lg text-white font-bold duration-300"
          >
            Login
          </button>

        </form>

      </div>
    </section>
  );
}

export default Login;