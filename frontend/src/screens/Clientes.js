import { useState } from "react";
import { View, Pressable } from "react-native";
import { Screen, T, Muted, Card, Btn, Field, Sheet } from "../ui";
import { useApp } from "../context/AppContext";
import { brl } from "../lib/format";
import { c } from "../theme";

export default function Clientes() {
  const { clients, setClients, sorted, sv } = useApp();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const [adding, setAdding] = useState(false);
  const [f, setF] = useState({ name: "", phone: "" });
  const shown = clients.filter((x) => x.name.toLowerCase().includes(q.toLowerCase()));
  const add = () => {
    if (!f.name.trim()) return;
    setClients((x) => [...x, { id: Date.now(), name: f.name.trim(), phone: f.phone.replace(/\D/g, "") }]);
    setF({ name: "", phone: "" }); setAdding(false);
  };
  const who = clients.find((x) => x.id === open);
  return (
    <Screen>
      <Field label="Buscar cliente" placeholder="Digite o nome" value={q} onChangeText={setQ} />
      {adding ? (
        <Card style={{ gap: 12 }}>
          <Field label="Nome" value={f.name} onChangeText={(v) => setF({ ...f, name: v })} />
          <Field label="WhatsApp com DDD" keyboardType="phone-pad" value={f.phone} onChangeText={(v) => setF({ ...f, phone: v })} />
          <Btn kind="primary" title="Salvar cliente" onPress={add} />
        </Card>
      ) : <Btn title="Novo cliente" icon="user-plus" onPress={() => setAdding(true)} />}
      {shown.map((x) => (
        <Pressable key={x.id} onPress={() => setOpen(x.id)}>
          <Card style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.saffron, alignItems: "center", justifyContent: "center" }}>
              <T style={{ fontWeight: "800" }}>{x.name[0]}</T>
            </View>
            <View style={{ flex: 1 }}><T style={{ fontWeight: "700" }}>{x.name}</T><Muted>{x.phone || "Sem telefone"}</Muted></View>
            <Muted>{sorted.filter((a) => a.clientId === x.id && a.done).length} visitas</Muted>
          </Card>
        </Pressable>
      ))}
      {who && (
        <Sheet title={`Histórico de ${who.name.split(" ")[0]}`} onClose={() => setOpen(null)}>
          {sorted.filter((a) => a.clientId === who.id).reverse().map((a) => (
            <View key={a.id} style={{ borderTopWidth: 1, borderTopColor: c.line, paddingTop: 10 }}>
              <T style={{ fontWeight: "700" }}>{sv(a.serviceId).name}</T>
              <Muted>{new Date(a.date + "T12:00").toLocaleDateString("pt-BR")} às {a.time} · {brl(sv(a.serviceId).price)} · {a.done ? (a.paid ? "pago" : "a receber") : "agendado"}</Muted>
            </View>
          ))}
        </Sheet>
      )}
    </Screen>
  );
}
