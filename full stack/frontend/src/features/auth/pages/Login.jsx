import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/userAuth";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginHandler } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const user = useSelector(state=>state.auth.user)
  const loadings = useSelector(state=>state.auth.loading)
  const navigate = useNavigate();

  const submitControl = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      email,
      password,
    };
    console.log(payload);
    try {
      const res = await loginHandler(payload);

      if (res?.success) {
        navigate("/");
      } else {
        setError(res?.message || "Invalid credentials");
      }
      setLoading(false);
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  if(!user && loadings){
   return <Navigate to="/" replace />;

  }

  return (
    <div className=" bg-[#1a1a1a] w-full h-screen flex items-center justify-center">
      <form
        onSubmit={submitControl}
        className=" bg-[#222222]  px-8 py-11 rounded-2xl shadow-sm shadow-[#29a8a8]  flex flex-col items-start justify-center gap-5"
      >
        <h1 className=" text-3xl text-[#29a8a8]  ">Login</h1>
        <p className=" text-red-500">{error}</p>

        <input
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          className=" w-[19vw] outline-1 outline-[#29a8a8] rounded text-white px-2 py-1"
          type="text"
          placeholder="Email"
        />
        <input
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          className=" w-[19vw] outline-1 outline-[#29a8a8] rounded text-white w-full px-2 py-1"
          type="text"
          placeholder="Password"
        />
        <div className=" w-full">
          <button
            type="submit"
            disabled={loading}
            className=" bg-[#29a8a8] text-white w-full rounded mb-1.5 py-1 active:scale-95"
          >
            {" "}
            {loading ? "Loading..." : "Login"}
          </button>
          <div className=" flex gap-1.5 ">
            <p className=" text-white capitalize ">Don't have an account?</p>{" "}
            <Link to="/register" className="text-[#29a8a8]">
              Register
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
