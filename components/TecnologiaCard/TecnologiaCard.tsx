import Image from "next/image";
import Link from "next/link";
import { Tecnologia } from "@/models/interfaces";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaCardProps {
  tecnologia: Tecnologia;
  index: number; // posição no array: usada na rota dinâmica /tecnologias/[id]
}

export default function TecnologiaCard({
  tecnologia,
  index,
}: TecnologiaCardProps) {
  //
  // C. Transformação de dados
  const estrelas =
    "★".repeat(tecnologia.rating) + "☆".repeat(5 - tecnologia.rating);
  const favorita = tecnologia.rating === 5; // destaca as preferidas

  //
  // G. Renderização
  return (
    <article
      className={`flex flex-col items-center text-center gap-2 p-4 rounded-2xl border bg-white ${
        favorita ? "border-blue-500 shadow-md" : "border-slate-200"
      }`}
    >
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logótipo de ${tecnologia.title}`}
        width={56}
        height={56}
      />
      <h3 className="font-bold">{tecnologia.title}</h3>
      {/* div em vez de p: a regra global de p (margin) ganharia às classes do Tailwind */}
      <div className="text-sm text-slate-600 grow">
        {tecnologia.description}
      </div>
      <div
        className="text-amber-500"
        aria-label={`Avaliação ${tecnologia.rating} em 5`}
      >
        {estrelas}
      </div>
      {favorita && (
        <span className="text-xs font-semibold text-white bg-blue-600 px-2 py-1 rounded-full">
          Favorita
        </span>
      )}

      <div className="flex items-center gap-3 mt-1">
        <ContadorPersonalizado title={tecnologia.title} />
        <Link
          href={`/tecnologias/${index}`}
          className="text-sm text-blue-700 hover:underline"
        >
          Ver detalhes
        </Link>
      </div>
    </article>
  );
}
