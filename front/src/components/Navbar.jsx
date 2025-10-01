import React from "react";

export default function Navbar() {
  return (
    <div className="py-5 px-16 flex justify-between">
      <h1 className="font-bold  text-xl">
        <span>IA</span>BOT
      </h1>
      <div className="flex gap-10">
        <button className="">Chat</button>
        <button className="">Mi información</button>
      </div>
    </div>
  );
}
