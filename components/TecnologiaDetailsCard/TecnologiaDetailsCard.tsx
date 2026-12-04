import Image from "next/image";
import { Tecnologia } from "@/models/interfaces";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaDetailsCardProps {
  tecnologia: Tecnologia;
}

export default function TecnologiaDetailsCard({
  tecnologia,
}: TecnologiaDetailsCardProps) {
  //
  // C. Transformação de dados
  const estrelas =
    "★".repeat(tecnologia.rating) + "☆".repeat(5 - tecnologia.rating);

  //
  // G. Renderização
  return (
    <article className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl border border-slate-200 bg-slate-50">
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logótipo de ${tecnologia.title}`}
        width={120}
        height={120}
      />

      <div className="flex flex-col gap-2 text-center sm:text-left">
        <h3 className="text-2xl font-bold">{tecnologia.title}</h3>
        <div className="text-slate-700">{tecnologia.description}</div>
        <div
          className="text-amber-500 text-xl"
          aria-label={`Avaliação ${tecnologia.rating} em 5`}
        >
          {estrelas}{" "}
          <span className="text-sm text-slate-500">
            ({tecnologia.rating}/5)
          </span>
        </div>
        <div>
          <ContadorPersonalizado title={tecnologia.title} />
        </div>
      </div>
    </article>
  );
}
