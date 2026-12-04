"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { Categoria, Produto } from "@/models/interfaces";
import { API_URL, fetcher } from "@/lib/deisishop";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";
import EstadoPedido from "@/components/EstadoPedido/EstadoPedido";

export default function CategoriaPage() {
  //
  // A. Parâmetros da rota
  const params = useParams<{ id: string }>();

  //
  // B. Fetch de dados
  // a API filtra os produtos por categoria com ?category_id=
  const { data, error, isLoading } = useSWR<Produto[]>(
    `${API_URL}/products?category_id=${params.id}`,
    fetcher,
  );
  const { data: categorias } = useSWR<Categoria[]>(
    `${API_URL}/categories`,
    fetcher,
  );

  //
  // C. Transformação de dados
  const categoria = categorias?.find((c) => c.id === Number(params.id));

  //
  // G. Renderização
  return (
    <>
      <Link
        href="/categorias"
        className="text-sm text-blue-700 hover:underline"
      >
        ← Todas as categorias
      </Link>

      <h2 className="mt-4">{categoria ? categoria.name : "Categoria"}</h2>

      {error ? (
        <EstadoPedido
          mensagem="Erro ao carregar os produtos desta categoria."
          erro
        />
      ) : isLoading ? (
        <EstadoPedido mensagem="A carregar produtos..." />
      ) : !data || data.length === 0 ? (
        <EstadoPedido mensagem="Esta categoria não tem produtos." />
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {data.map((produto) => (
            <ProdutoCard key={produto.id} produto={produto} />
          ))}
        </section>
      )}
    </>
  );
}
