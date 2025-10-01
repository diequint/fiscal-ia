import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useBedrockQA } from "../hooks/useBedrockQA";

const API_BASE =
  import.meta.env.VITE_API_BASE ||
  "https://<tu-api-id>.execute-api.<region>.amazonaws.com";

export default function Chat() {
  const [text, setText] = useState("");
  const { messages, ask, loading, error } = useBedrockQA(API_BASE);

  const send = async () => {
    await ask(text);
    setText("");
  };

  return (
    <div className="h-screen w-screen flex flex-col">
      <div className="bg-gray-100 border-b">
        <Navbar />
      </div>

      <div className="flex-1 flex items-center justify-center py-8">
        <div className="w-11/12 md:w-3/4 h-full flex gap-6">
          {/* Lado izquierdo (estático) */}
          <div className="w-1/3 hidden md:flex flex-col gap-2 rounded bg-gray-100 border p-4 shadow">
            <p className="font-bold text-xl">Asistente fiscal</p>
            <p className="text-gray-600 text-sm">
              Consulta sobre deducciones, declaración y obligaciones
            </p>
            <button className="w-full bg-green-400 py-3 flex justify-center items-center gap-3 rounded">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#000000"
              >
                <path d="M120-120v-560h160v-160h400v320h160v400H520v-160h-80v160H120Zm80-80h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 320h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 480h80v-80h-80v80Zm0-160h80v-80h-80v80Z" />
              </svg>
              Normativa
            </button>
            <button className=" py-3 flex justify-center items-center gap-3 rounded  border-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#000000"
              >
                <path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z" />
              </svg>
              Facturación
            </button>
          </div>

          {/* Chat */}
          <div className="flex-1 flex flex-col rounded bg-gray-100 border shadow">
            {/* Header simple */}
            <div className="p-4 border-b">
              <p className="font-bold">Consultas fiscales</p>
              <p className="text-gray-500 text-sm">
                Pregunta y recibe una respuesta
              </p>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-auto p-4 space-y-3">
              <div className="bg-gray-200 p-3 rounded max-w-[80%]">
                ¡Hola! Soy tu asistente fiscal. ¿En qué puedo ayudarte hoy?
              </div>

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`${
                      m.role === "user" ? "bg-white" : "bg-gray-200"
                    } p-3 rounded max-w-[80%]`}
                  >
                    {/* Texto principal */}
                    <p className="whitespace-pre-wrap">{m.text}</p>

                    {/* Si es del asistente y trae referencias */}
                    {m.role === "assistant" && m.referencias?.length > 0 && (
                      <div className="mt-2 text-sm text-blue-600">
                        <p className="font-bold">Referencias:</p>
                        <ul className="list-disc list-inside">
                          {m.referencias.map((ref, idx) => (
                            <li key={idx}>
                              {/* Si es URL, lo muestro clickeable */}
                              {ref.startsWith("http") ? (
                                <a
                                  href={ref}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="underline"
                                >
                                  {ref}
                                </a>
                              ) : (
                                ref
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {m.role === "assistant" && m.advertencia && (
                      <p className="mt-2 text-xs text-red-500 italic">
                        {m.advertencia}
                      </p>
                    )}

                    {/* Fecha */}
                    {m.role === "assistant" && m.fecha && (
                      <p className="mt-1 text-xs text-gray-500">
                        Consulta realizada: {new Date(m.fecha).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="bg-gray-200 p-3 rounded w-fit animate-pulse">
                  Pensando…
                </div>
              )}

              {error && (
                <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded w-fit">
                  {error}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t flex gap-2">
              <textarea
                className="flex-1 p-2 rounded border h-16"
                placeholder="Escribe tu consulta…"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    send();
                  }
                }}
                disabled={loading}
              />
              <button
                className={`px-4 rounded ${
                  loading || !text.trim()
                    ? "bg-gray-300"
                    : "bg-green-500 text-white"
                }`}
                onClick={send}
                disabled={loading || !text.trim()}
              >
                Enviar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
