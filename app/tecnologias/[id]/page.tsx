"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import tecnologiasJSON from "@/app/data/tecnologias.json";
import { Tecnologia } from "@/models/interfaces";
import TecnologiaDetailsCard from "@/components/TecnologiaDetailsCard/TecnologiaDetailsCard";

export default function TecnologiaPage() {
  //
  // A. Parâmetros da rota
  // useParams lê o [id] do URL, por exemplo /tecnologias/3 → { id: "3" }
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  //
  // C. Transformação de dados
  const tecnologias: Tecnologia[] = JSON.parse(JSON.stringify(tecnologiasJSON));
  const tecnologia = tecnologias[id]; // undefined se o id não existir

  //
  // G. Renderização
  return (
    <>
      <Link
        href="/tecnologias"
        className="text-sm text-blue-700 hover:underline"
      >
        ← Todas as tecnologias
      </Link>

      {tecnologia ? (
        <div className="mt-4">
          <TecnologiaDetailsCard tecnologia={tecnologia} />
        </div>
      ) : (
        <p>Tecnologia não encontrada.</p>
      )}
    </>
  );
}
