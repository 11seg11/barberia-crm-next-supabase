"use client";

import { useState } from "react";

type Client = {
  name: string;
  age: string;
  whatsapp: string;
};

type Props = {
  onSave: (client: Client) => void;
};

export default function ClientForm({ onSave }: Props) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }

    if (age.trim()) {
      const ageNumber = Number(age);
      if (!Number.isFinite(ageNumber) || ageNumber <= 0) {
        setError("La edad debe ser un número válido (mayor a 0).");
        return;
      }
    }

    if (whatsapp.trim() && whatsapp.trim().length < 7) {
      setError("El WhatsApp parece muy corto. Revisa el número.");
      return;
    }

    onSave({
      name: name.trim(),
      age: age.trim(),
      whatsapp: whatsapp.trim(),
    });

    setName("");
    setAge("");
    setWhatsapp("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ddd",
        padding: 16,
        borderRadius: 8,
        maxWidth: 480,
        display: "grid",
        gap: 10,
      }}
    >
      <h2 style={{ margin: 0 }}>Nuevo cliente</h2>

      <label style={{ display: "grid", gap: 4 }}>
        <span>Nombre *</span>
        <input
          placeholder="Ej: Juan Pérez"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label style={{ display: "grid", gap: 4 }}>
        <span>Edad</span>
        <input
          placeholder="Ej: 26"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </label>

      <label style={{ display: "grid", gap: 4 }}>
        <span>WhatsApp</span>
        <input
          placeholder="Ej: +57 300 123 4567"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
        />
      </label>

      {error ? <p style={{ color: "crimson", margin: 0 }}>{error}</p> : null}

      <button type="submit" style={{ cursor: "pointer" }}>
        Guardar cliente
      </button>
    </form>
  );
}