import InputEcho from "@/components/InputEcho/InputEcho";
import SeletorTecno from "@/components/SeletorTecno/SeletorTecno";
import Tarefas from "@/components/Tarefas/Tarefas";

export default function InputPage() {
  //
  // G. Renderização
  return (
    <>
      <h2>Input</h2>
      <p>
        Componentes com useState que reagem ao que o utilizador escreve e
        escolhe.
      </p>

      <div className="flex flex-col gap-4 mt-4">
        <InputEcho />
        <SeletorTecno />
        <Tarefas />
      </div>
    </>
  );
}
