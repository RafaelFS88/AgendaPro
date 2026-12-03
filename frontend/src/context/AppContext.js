import { createContext, useContext, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";
import { CLIENTS, SERVICES, APPTS } from "../data/sample";
import { dayLong } from "../lib/format";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

// Dados em memória. Troque por chamadas à sua API (ex.: TanStack Query).
export function AppProvider({ children }) {
  const { user } = useAuth();
  const [clients, setClients] = useState(user?.demo ? CLIENTS : []);
  const [services, setServices] = useState(user?.demo ? SERVICES : []);
  const [appts, setAppts] = useState(user?.demo ? APPTS : []);

  const cl = (id) => clients.find((c) => c.id === id);
  const sv = (id) => services.find((s) => s.id === id);
  const patch = (id, p) => setAppts((a) => a.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const addAppt = (a) => setAppts((x) => [...x, { ...a, id: Date.now(), done: false, paid: false, sent: false }]);
  const message = (a) =>
    `Olá, ${cl(a.clientId).name.split(" ")[0]}! Seu atendimento (${sv(a.serviceId).name}) está marcado para ${dayLong(a.date)} às ${a.time}.`;
  const sorted = useMemo(() => [...appts].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), [appts]);

  return (
    <Ctx.Provider value={{ clients, setClients, services, setServices, sorted, cl, sv, patch, addAppt, message }}>
      {children}
    </Ctx.Provider>
  );
}
