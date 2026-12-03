import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";

const Ctx = createContext(/** @type {any} */ (null));
export const useAuth = () => useContext(Ctx);

// DEMONSTRAÇÃO: usuários ficam no aparelho (AsyncStorage). Em produção, use seu backend.
const USERS = "agendapro:users", SESSION = "agendapro:session";
const read = async (k, fb) => { try { return JSON.parse(await AsyncStorage.getItem(k)) ?? fb; } catch { return fb; } };
const hash = (t) => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, t);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { read(SESSION, null).then((u) => { setUser(u); setReady(true); }); }, []);
  const start = async (u) => { await AsyncStorage.setItem(SESSION, JSON.stringify(u)); setUser(u); };

  const register = async (d) => {
    const users = await read(USERS, []);
    const email = d.email.trim().toLowerCase();
    if (users.some((u) => u.email === email)) throw new Error("Este e-mail já tem cadastro. Entre com sua senha.");
    const u = { id: Date.now(), name: d.name.trim(), email, phone: d.phone.replace(/\D/g, ""), profession: d.profession };
    await AsyncStorage.setItem(USERS, JSON.stringify([...users, { ...u, pass: await hash(d.password) }]));
    await start(u);
  };
  const login = async (email, password) => {
    const found = (await read(USERS, [])).find((u) => u.email === email.trim().toLowerCase());
    if (!found || found.pass !== (await hash(password))) throw new Error("E-mail ou senha incorretos.");
    const { pass, ...u } = found;
    await start(u);
  };
  const loginDemo = () => start({ id: 0, name: "Marcos Lima", email: "demo@agendapro.app", phone: "81999990000", profession: "barbeiro", demo: true });
  const logout = async () => { await AsyncStorage.removeItem(SESSION); setUser(null); };

  return <Ctx.Provider value={{ user, ready, register, login, loginDemo, logout }}>{children}</Ctx.Provider>;
}
