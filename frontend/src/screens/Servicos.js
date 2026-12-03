import { useState } from "react";
import { View, TextInput } from "react-native";
import { Screen, T, Muted, Card, Btn, Field } from "../ui";
import { useApp } from "../context/AppContext";
import { fmtMins } from "../lib/format";
import { c } from "../theme";

export default function Servicos() {
  const { services, setServices } = useApp();
  const [f, setF] = useState({ name: "", price: "", mins: "30" });
  const add = () => {
    if (!f.name.trim() || !f.price) return;
    setServices((s) => [...s, { id: Date.now(), name: f.name.trim(), price: Number(f.price.replace(",", ".")), mins: Number(f.mins) || 30 }]);
    setF({ name: "", price: "", mins: "30" });
  };
  const setPrice = (id, v) => setServices((s) => s.map((x) => (x.id === id ? { ...x, price: Number(v.replace(",", ".")) || 0 } : x)));
  return (
    <Screen>
      {services.map((s) => (
        <Card key={s.id} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ flex: 1 }}><T style={{ fontWeight: "700" }}>{s.name}</T><Muted>Duração: {fmtMins(s.mins)}</Muted></View>
          <T style={{ fontWeight: "700" }}>R$</T>
          <TextInput keyboardType="decimal-pad" defaultValue={String(s.price)} onChangeText={(v) => setPrice(s.id, v)} accessibilityLabel={`Preço de ${s.name}`}
            style={{ width: 80, minHeight: 44, borderWidth: 1, borderColor: c.line, borderRadius: 10, paddingHorizontal: 10, fontSize: 16, color: c.ink }} />
        </Card>
      ))}
      <Card style={{ gap: 12 }}>
        <T style={{ fontSize: 18, fontWeight: "800" }}>Novo serviço</T>
        <Field label="Nome do serviço" placeholder="Ex.: Corte + barba" value={f.name} onChangeText={(v) => setF({ ...f, name: v })} />
        <Field label="Preço (R$)" placeholder="Ex.: 60" keyboardType="decimal-pad" value={f.price} onChangeText={(v) => setF({ ...f, price: v })} />
        <Field label="Tempo de duração (em minutos)" placeholder="Ex.: 30" keyboardType="number-pad" value={f.mins}
          hint="Define quanto tempo o atendimento ocupa na agenda." onChangeText={(v) => setF({ ...f, mins: v.replace(/\D/g, "") })} />
        <Btn kind="primary" title="Salvar serviço" onPress={add} />
      </Card>
    </Screen>
  );
}
