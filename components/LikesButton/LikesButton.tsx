"use client";

import { useEffect, useState } from "react";

interface LikesButtonProps {
  storageKey: string; // chave própria no localStorage, para cada botão ter a sua contagem
}

export default function LikesButton({ storageKey }: LikesButtonProps) {
  //
  // A. Gestão de Estados
  const [count, setCount] = useState<number>(0);
  const [carregado, setCarregado] = useState<boolean>(false); // já leu o localStorage?

  //
  // E. Handlers
  function darLike() {
    setCount(count + 1);
  }

  //
  // F. Efeitos
  // 1. depois da primeira renderização (já no browser), lê o valor guardado.
  // O localStorage só existe no browser: lê-lo no useState daria erro quando o
  // Next renderiza a página no servidor, por isso a leitura é feita neste efeito.
  useEffect(() => {
    const guardado = localStorage.getItem(storageKey);
    /* eslint-disable react-hooks/set-state-in-effect -- sincroniza com o localStorage */
    setCount(guardado ? Number(guardado) : 0);
    setCarregado(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [storageKey]);

  // 2. sempre que o contador muda, mostra-o na consola e guarda-o no localStorage
  useEffect(() => {
    if (!carregado) return; // não escreve por cima do valor guardado antes de o ler
    console.log(`${storageKey}: ${count}`);
    localStorage.setItem(storageKey, String(count));
  }, [count, carregado, storageKey]);

  //
  // G. Renderização
  return (
    <section className="mt-6">
      <button
        onClick={darLike}
        className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 hover:cursor-pointer transition"
      >
        ❤️ {count} {count === 1 ? "like" : "likes"}
      </button>
    </section>
  );
}
