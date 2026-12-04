"use client";

import { useEffect, useState } from "react";

// limites do contador
const MINIMO = 0;
const MAXIMO = 10;

export default function Contador() {
  //
  // A. Gestão de Estados
  const [count, setCount] = useState<number>(0);
  const [historico, setHistorico] = useState<number[]>([]);
  const [carregado, setCarregado] = useState<boolean>(false); // já leu o localStorage?

  //
  // D. Funções utilitárias
  // cor do número: vermelho de 0 a 3, amarelo de 4 a 7, verde de 8 a 10
  function corDoValor(valor: number) {
    if (valor <= 3) return "text-red-600";
    if (valor <= 7) return "text-yellow-500";
    return "text-green-600";
  }

  // muda o valor (só se ficar dentro dos limites) e junta-o ao histórico
  function mudarValor(novo: number) {
    if (novo < MINIMO || novo > MAXIMO) return;
    setCount(novo);
    setHistorico([...historico, novo]);
  }

  //
  // E. Handlers
  function incrementar() {
    mudarValor(count + 1);
  }

  function decrementar() {
    mudarValor(count - 1);
  }

  function reset() {
    mudarValor(0);
  }

  function limparHistorico() {
    setHistorico([]);
  }

  //
  // F. Efeitos
  // 1. ao montar (já no browser), lê o valor e o histórico guardados
  useEffect(() => {
    const countGuardado = localStorage.getItem("contador");
    const historicoGuardado = localStorage.getItem("contador-historico");
    /* eslint-disable react-hooks/set-state-in-effect -- sincroniza com o localStorage */
    setCount(countGuardado ? Number(countGuardado) : 0);
    setHistorico(historicoGuardado ? JSON.parse(historicoGuardado) : []);
    setCarregado(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // 2. sempre que o valor ou o histórico mudam, guarda-os no localStorage
  useEffect(() => {
    if (!carregado) return; // não escreve por cima do que está guardado antes de o ler
    localStorage.setItem("contador", String(count));
    localStorage.setItem("contador-historico", JSON.stringify(historico));
  }, [count, historico, carregado]);

  //
  // G. Renderização
  return (
    <section className="flex flex-col items-center gap-4 mt-4">
      <div className={`text-7xl font-bold ${corDoValor(count)}`}>{count}</div>
      <div className="text-sm text-slate-500">
        Valor entre {MINIMO} e {MAXIMO}
      </div>

      <div className="flex gap-3">
        <button
          onClick={decrementar}
          disabled={count === MINIMO}
          className="px-4 py-2 rounded-xl bg-slate-200 font-bold hover:bg-slate-300 hover:cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          −1
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 hover:cursor-pointer"
        >
          Reset
        </button>
        <button
          onClick={incrementar}
          disabled={count === MAXIMO}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 hover:cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          +1
        </button>
      </div>

      <div className="w-full max-w-md bg-slate-50 p-4 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="font-bold">Histórico</h3>
          {historico.length > 0 && (
            <button
              onClick={limparHistorico}
              className="text-sm text-blue-700 hover:underline hover:cursor-pointer"
            >
              Limpar
            </button>
          )}
        </div>

        {historico.length === 0 ? (
          <p className="text-sm text-slate-500">Ainda sem valores.</p>
        ) : (
          <ul>
            {historico.map((valor, index) => (
              <li key={index} className={corDoValor(valor)}>
                {valor}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
