"use client";

import { useEffect, useState } from "react";

export default function Relogio() {
  //
  // A. Gestão de Estados
  // começa vazio: a hora só é lida no browser, para não diferir da página gerada no servidor
  const [hora, setHora] = useState<string>("");

  //
  // F. Efeitos
  // cria um temporizador que atualiza a hora a cada segundo
  useEffect(() => {
    const atualizar = () => setHora(new Date().toLocaleTimeString("pt-PT"));
    const primeira = setTimeout(atualizar, 0); // mostra logo a hora, sem esperar 1 s
    const id = setInterval(atualizar, 1000);

    // cleanup: pára os temporizadores quando o componente é desmontado
    return () => {
      clearTimeout(primeira);
      clearInterval(id);
    };
  }, []);

  //
  // G. Renderização
  return <time className="font-mono tabular-nums">{hora || "--:--:--"}</time>;
}
