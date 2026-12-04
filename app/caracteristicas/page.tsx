"use client";

import { useState } from "react";
import LikesButton from "@/components/LikesButton/LikesButton";

export default function CaracteristicasPage() {
  //
  // A. Gestão de Estados
  const [escolhida, setEscolhida] = useState<string>("");

  //
  // C. Dados
  const caracteristicas = [
    "JSX, sintaxe que mistura HTML e JS.",
    "Componentes, funções que retornam JSX.",
    "Componentes Reutilizáveis e Modulares.",
    "Roteamento Automático e APIs.",
    "Hooks: useState, useEffect e useSWR.",
    "Renderização Rápida e SEO Friendly.",
    "TypeScript Seguro e Escalável.",
    "Comunidade Ativa e Popularidade.",
  ];

  //
  // G. Renderização
  return (
    <>
      <h2>Características do React e Next.js</h2>
      <p className="text-sm text-slate-500">
        Clica numa característica para a destacar.
      </p>

      <ul>
        {caracteristicas.map((caracteristica, index) => (
          <li
            key={index}
            // evento: ao clicar, guarda a característica escolhida no estado
            onClick={() => setEscolhida(caracteristica)}
            className={
              caracteristica === escolhida
                ? "cursor-pointer font-bold text-blue-700"
                : "cursor-pointer hover:text-blue-700"
            }
          >
            {caracteristica}
          </li>
        ))}
      </ul>

      {escolhida !== "" && (
        <p className="bg-blue-100 p-3 rounded-xl">
          Escolheste: <strong>{escolhida}</strong>
        </p>
      )}

      <LikesButton storageKey="likes-caracteristicas" />
    </>
  );
}
