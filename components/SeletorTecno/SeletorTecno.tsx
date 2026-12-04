"use client";

import { useState } from "react";
import tecnologiasJSON from "@/app/data/tecnologias.json";
import { Tecnologia } from "@/models/interfaces";

export default function SeletorTecno() {
  //
  // A. Gestão de Estados
  const [opcao, setOpcao] = useState<string>("");

  //
  // C. Transformação de dados
  const tecnologias: Tecnologia[] = JSON.parse(JSON.stringify(tecnologiasJSON));
  const escolhida = tecnologias.find(
    (tecnologia) => tecnologia.title === opcao,
  );

  //
  // G. Renderização
  return (
    <section className="bg-slate-50 p-4 rounded-xl">
      <h3 className="font-bold">Seletor de tecnologias</h3>

      <select
        value={opcao}
        onChange={(event) => setOpcao(event.target.value)}
        className="w-full mt-2 px-3 py-2 border border-slate-300 rounded-lg bg-white"
      >
        <option value="">Seleciona uma tecnologia</option>
        {tecnologias.map((tecnologia, index) => (
          <option key={index} value={tecnologia.title}>
            {tecnologia.title}
          </option>
        ))}
      </select>

      {escolhida ? (
        <p>
          Tecnologia escolhida: <strong>{escolhida.title}</strong> —{" "}
          {escolhida.description}
        </p>
      ) : (
        <p className="text-sm text-slate-500">Nenhuma tecnologia escolhida.</p>
      )}
    </section>
  );
}
