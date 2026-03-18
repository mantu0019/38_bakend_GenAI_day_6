import { useDispatch } from "react-redux";
import { login, register, getMe } from "../services/auth.api";
import { setUser, setError, setLoading } from "../auth.slices";

export function useAuth() {
  const dispatch = useDispatch();


  async function handleRegister({ email, username, password }) {
    try {
      dispatch(setLoading(true));
      const data = await register({ email, username, password });
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "register failed"));
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function loginHandler({ email, password }) {
    try {
      dispatch(setLoading(true));
      const data = await login({ email, password });
        dispatch(setUser(data.user));
        return data
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "login failed"));
    } finally {
      dispatch(setLoading(false));
    }
  }



  //  async function getMeHandler() {
  //   try {
  //     dispatch(setLoading(true));
  //     const data = await getMe()
  //        dispatch(setUser(data.user))
  //        return data
  //   } catch (err) {
  //     dispatch(setError(err.response?.data?.message || "register failed"));
  //   } finally {
  //     dispatch(setLoading(false))
  //     console.log("getme going on....")
 
  //   }
     
  //  }
   

async function getMeHandler() {
  try {
    dispatch(setLoading(true));

    const data = await getMe();

    dispatch(setUser(data.user));

  } catch (err) {
    dispatch(setUser(null)); // 🔥 ADD THIS
  } finally {
    dispatch(setLoading(false)); // 🔥 MUST
  }
}

   return {
  handleRegister,
  loginHandler,
  getMeHandler
}



}


 
