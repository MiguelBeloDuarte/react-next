"use client";

import { useState } from "react";

export default function InputEcho() {
  //
  // A. Gestão de Estados
  const [texto, setTexto] = useState<string>("");

  //
  // G. Renderização
  return (
    <section className="bg-slate-50 p-4 rounded-xl">
      <h3 className="font-bold">Eco do input</h3>

      <input
        type="text"
        placeholder="Escreve algo..."
        value={texto}
        onChange={(event) => setTexto(event.target.value)}
        className="w-full mt-2 px-3 py-2 border border-slate-300 rounded-lg bg-white"
      />

      <p>
        Texto digitado: <strong>{texto}</strong>
      </p>
    </section>
  );
}
