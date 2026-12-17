import { getAccount } from "../api/getApi";
import { postLogin, postLogout } from "../api/postApi";
import { useNavigate, useLocation } from "react-router-dom";
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const res = await getAccount();

      if (res.data.loggedIn) {
        setUser(res.data.user);
        setRole(res.data.user.role);

        if (res.data) navigate(location.pathname);
      } else {
        setUser(null);
        setRole(null);
      }
    };
    fetchData();
  }, []);

  const login = async (email, password) => {
    const res = await postLogin(email, password);

    if (res.data.success) {
      setUser(res.data.user);
      setRole(res.data.user.role);
    } else return res.data.err;
  };

  const logout = async () => {
    const res = await postLogout();

    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
