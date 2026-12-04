"use client";

import { useEffect, useState } from "react";

interface ContadorPersonalizadoProps {
  title: string; // título da tecnologia: dá nome à chave no localStorage
}

export default function ContadorPersonalizado({
  title,
}: ContadorPersonalizadoProps) {
  //
  // A. Gestão de Estados
  const [likes, setLikes] = useState<number>(0);
  const [carregado, setCarregado] = useState<boolean>(false);

  //
  // C. Dados
  // a mesma tecnologia usa sempre a mesma chave, no cartão e na página de detalhe
  const chave = `likes-${title}`;

  //
  // F. Efeitos
  // 1. ao montar (já no browser), lê os likes guardados para esta tecnologia
  useEffect(() => {
    const guardado = localStorage.getItem(chave);
    /* eslint-disable react-hooks/set-state-in-effect -- sincroniza com o localStorage */
    setLikes(guardado ? Number(guardado) : 0);
    setCarregado(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [chave]);

  // 2. sempre que os likes mudam, guarda-os
  useEffect(() => {
    if (!carregado) return;
    localStorage.setItem(chave, String(likes));
  }, [likes, carregado, chave]);

  //
  // G. Renderização
  return (
    <button
      onClick={() => setLikes(likes + 1)}
      aria-label={`Dar like a ${title}`}
      className="px-3 py-1 rounded-full border border-red-200 text-red-600 text-sm hover:bg-red-50 hover:cursor-pointer transition"
    >
      ❤️ {likes}
    </button>
  );
}
