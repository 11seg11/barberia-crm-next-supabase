"use client";

import { useEffect, useState } from "react";
import ClientsTitle from "./ui/ClientsTitle";
import ClientForm from "./ui/ClientForm";
import { supabase } from "@/lib/supabaseClient";

type Client = {
  id: string;
  name: string;
  age: string | null;
  whatsapp: string | null;
  created_at: string;
};

type NewClient = {
  name: string;
  age: string;
  whatsapp: string;
};

export default function Page() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchClients() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setClients([]);
    } else {
      setClients((data ?? []) as Client[]);
    }

    setLoading(false);
  }

  async function handleAddClient(client: NewClient) {
    setError("");

    const { error } = await supabase.from("clients").insert([
      {
        name: client.name,
        age: client.age || null,
        whatsapp: client.whatsapp || null,
      },
    ]);

    if (error) {
      setError(error.message);
      return;
    }

    fetchClients();
  }

  async function handleDeleteClient(id: string) {
    setError("");

    const { error } = await supabase.from("clients").delete().eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    fetchClients();
  }

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <ClientsTitle />

      <ClientForm onSave={handleAddClient} />

      <hr style={{ margin: "16px 0" }} />

      <h2>Clientes guardados (Supabase)</h2>

      {error ? <p style={{ color: "crimson" }}>Error: {error}</p> : null}

      {loading ? (
        <p>Cargando...</p>
      ) : clients.length === 0 ? (
        <p>No hay clientes aún.</p>
      ) : (
        <div style={{ display: "grid", gap: 8 }}>
          {clients.map((c) => (
            <div
              key={c.id}
              style={{
                border: "1px solid #eee",
                padding: 12,
                borderRadius: 8,
                display: "grid",
                gap: 8,
              }}
            >
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>{c.name}</p>
                <p style={{ margin: 0, opacity: 0.8 }}>
                  {c.age ? `Edad: ${c.age} • ` : ""}
                  {c.whatsapp ? `WhatsApp: ${c.whatsapp}` : ""}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleDeleteClient(c.id)}
                  style={{ cursor: "pointer" }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}