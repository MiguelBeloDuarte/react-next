"use client";

import { useState } from "react";

export default function Tarefas() {
  //
  // A. Gestão de Estados
  const [tarefas, setTarefas] = useState<string[]>([]);
  const [novaTarefa, setNovaTarefa] = useState<string>("");
  const [indiceEmEdicao, setIndiceEmEdicao] = useState<number>(-1); // -1 = nenhuma em edição
  const [textoEditado, setTextoEditado] = useState<string>("");

  //
  // E. Handlers
  function adicionarTarefa() {
    if (novaTarefa.trim() === "") return; // não adiciona tarefas vazias
    setTarefas([...tarefas, novaTarefa.trim()]);
    setNovaTarefa("");
  }

  function apagarTarefa(indice: number) {
    setTarefas(tarefas.filter((_, i) => i !== indice));
    if (indice === indiceEmEdicao) setIndiceEmEdicao(-1);
  }

  function comecarEdicao(indice: number) {
    setIndiceEmEdicao(indice);
    setTextoEditado(tarefas[indice]);
  }

  function guardarEdicao() {
    if (textoEditado.trim() === "") return;
    setTarefas(
      tarefas.map((tarefa, i) =>
        i === indiceEmEdicao ? textoEditado.trim() : tarefa,
      ),
    );
    setIndiceEmEdicao(-1);
  }

  function cancelarEdicao() {
    setIndiceEmEdicao(-1);
  }

  //
  // G. Renderização
  return (
    <section className="bg-slate-50 p-4 rounded-xl">
      <h3 className="font-bold">Lista de tarefas</h3>

      <div className="flex gap-2 mt-2">
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={novaTarefa}
          onChange={(event) => setNovaTarefa(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") adicionarTarefa();
          }}
          className="grow px-3 py-2 border border-slate-300 rounded-lg bg-white"
        />
        <button
          onClick={adicionarTarefa}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 hover:cursor-pointer"
        >
          Adicionar
        </button>
      </div>

      {tarefas.length === 0 ? (
        <p className="text-sm text-slate-500">Ainda não há tarefas.</p>
      ) : (
        <div className="flex flex-col gap-2 mt-3">
          {tarefas.map((tarefa, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-slate-200"
            >
              {index === indiceEmEdicao ? (
                <>
                  <input
                    type="text"
                    value={textoEditado}
                    onChange={(event) => setTextoEditado(event.target.value)}
                    aria-label="Editar tarefa"
                    className="grow px-2 py-1 border border-slate-300 rounded"
                  />
                  <button
                    onClick={guardarEdicao}
                    className="text-sm text-green-700 hover:underline hover:cursor-pointer"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={cancelarEdicao}
                    className="text-sm text-slate-500 hover:underline hover:cursor-pointer"
                  >
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <span className="grow">{tarefa}</span>
                  <button
                    onClick={() => comecarEdicao(index)}
                    className="text-sm text-blue-700 hover:underline hover:cursor-pointer"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => apagarTarefa(index)}
                    className="text-sm text-red-600 hover:underline hover:cursor-pointer"
                  >
                    Apagar
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
