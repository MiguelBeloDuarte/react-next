"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { Categoria, Produto } from "@/models/interfaces";
import {
  API_URL,
  fetcher,
  formatarPreco,
  imagemProduto,
} from "@/lib/deisishop";
import EstadoPedido from "@/components/EstadoPedido/EstadoPedido";

export default function ProdutoPage() {
  //
  // A. Parâmetros da rota
  const params = useParams<{ id: string }>();

  //
  // B. Fetch de dados
  const { data, error, isLoading } = useSWR<Produto>(
    `${API_URL}/products/${params.id}`,
    fetcher,
  );
  // as categorias servem para ligar o nome da categoria à sua página
  const { data: categorias } = useSWR<Categoria[]>(
    `${API_URL}/categories`,
    fetcher,
  );

  //
  // C. Transformação de dados
  const categoria = categorias?.find((c) => c.name === data?.category);

  //
  // G. Renderização
  return (
    <>
      <Link href="/produtos" className="text-sm text-blue-700 hover:underline">
        ← Todos os produtos
      </Link>

      <div className="mt-4">
        {error ? (
          <EstadoPedido mensagem="Produto não encontrado." erro />
        ) : isLoading || !data ? (
          <EstadoPedido mensagem="A carregar produto..." />
        ) : (
          <article className="flex flex-col md:flex-row gap-6">
            <Image
              src={imagemProduto(data.image)}
              alt={data.title}
              width={400}
              height={400}
              className="w-full md:w-80 h-80 object-contain bg-slate-50 rounded-2xl"
            />

            <div className="flex flex-col gap-3">
              <h2>{data.title}</h2>
              {categoria ? (
                <Link
                  href={`/categorias/${categoria.id}`}
                  className="text-sm text-blue-700 hover:underline"
                >
                  {data.category}
                </Link>
              ) : (
                <span className="text-sm text-slate-500">{data.category}</span>
              )}
              <div className="text-2xl font-bold text-blue-700">
                {formatarPreco(data.price)}
              </div>
              <div className="text-amber-500">
                ★ {data.rating.rate}{" "}
                <span className="text-sm text-slate-500">
                  ({data.rating.count} avaliações)
                </span>
              </div>
              <div className="text-slate-700">{data.description}</div>
            </div>
          </article>
        )}
      </div>
    </>
  );
}
