import tecnologiasJSON from "@/app/data/tecnologias.json";
import { Tecnologia } from "@/models/interfaces";
import TecnologiaCard from "@/components/TecnologiaCard/TecnologiaCard";
import LikesButton from "@/components/LikesButton/LikesButton";

export default function TecnologiasPage() {
  //
  // C. Transformação de dados
  // converte o conteúdo do JSON num array de objetos Tecnologia
  const tecnologias: Tecnologia[] = JSON.parse(JSON.stringify(tecnologiasJSON));

  //
  // G. Renderização
  return (
    <>
      <h2>Tecnologias Exploradas</h2>
      <p>
        As tecnologias usadas ao longo de Desenvolvimento de Interfaces Web.
      </p>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {tecnologias.map((tecnologia, index) => (
          <TecnologiaCard key={index} tecnologia={tecnologia} index={index} />
        ))}
      </section>

      <LikesButton storageKey="likes-tecnologias" />
    </>
  );
}
