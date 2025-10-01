import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const navigate = useNavigate();
  return (
    <div
      className="w-screen h-screen flex flex-col bg-gradient-to-b from-green-800 to-green-700 "
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 30% 20%, #c8f0b4 0%, #7ecf74 25%, #355d2f 70%, #121b12 100%)",
      }}
    >
      <div className=" w-full">
        <Navbar />
      </div>

      <div className="flex flex-1 flex-col gap-3 justify-center items-center w-[70%] mx-auto">
        <span className="text-lg text-white">Bienvenido</span>
        <h1 className="text-8xl text-center">
          Creación <span>rápida</span> y <span>eficaz</span> de escritos IA
        </h1>
        <button
          onClick={() => navigate("chat")}
          className="
    relative inline-flex gap-3 items-center justify-center
    px-8 py-3 rounded-xl font-semibold text-white
  bg-white/10 backdrop-blur-md shadow
    hover:bg-white/15 transition
  "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#e8eaed"
          >
            <path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z" />
          </svg>
          Comenzar
          <span className="pointer-events-none absolute -inset-px">
            <span className="absolute right-1 to-1 w-5 h-5 border-t-2 border-r-2 border-white/60 rounded-tr-md"></span>
            <span className="absolute left-1 bottom-1 w-5 h-5 border-b-2 border-l-2 border-white/60 rounded-bl-md"></span>
          </span>
        </button>
      </div>
    </div>
  );
}
