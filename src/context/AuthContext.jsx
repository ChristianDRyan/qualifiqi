import { createContext, useState } from 'react';
import axios from 'axios';
import { API } from '../config';

const AuthContext = createContext();
const CHAVE = 'qualifi_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const salvo = localStorage.getItem(CHAVE);
    return salvo ? JSON.parse(salvo) : null;
  });
  const [loading] = useState(false);

  const login = async (email, password) => {
    try {
      const res = await axios.post(
        `${API}/users/login`,
        { email, password },
        { headers: { 'ngrok-skip-browser-warning': 'true' } }
      );
      const logado = res.data;

      if (typeof logado !== 'object' || !logado || !logado.id) {
        console.error('Resposta inesperada:', res.status, logado);
        return 'erro-servidor';
      }

      localStorage.setItem(CHAVE, JSON.stringify(logado));
      setUser(logado);
      return true;
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) return 'senha-errada';
      return 'erro-servidor';
    }
  };

  const logout = () => {
    localStorage.removeItem(CHAVE);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;