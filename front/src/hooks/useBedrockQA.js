import { useState } from "react";

export function useBedrockQA(apiBase) {
  const [messages, setMessages] = useState([]); // {role:'user'|'assistant', text}
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function ask(question) {
    if (!question?.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${apiBase}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: question }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.respuesta || "Sin respuesta",
          referencias: data.referencias || [],
          advertencia: data.advertencia || "",
          fecha: data.fecha_consulta || null,
        },
      ]);
    } catch (e) {
      setError("Ocurrio un error, intentelo de nuevo");
    } finally {
      setLoading(false);
    }
  }

  return { messages, ask, loading, error };
}
