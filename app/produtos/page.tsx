"use client";

import useSWR from "swr";
import { Produto } from "@/models/interfaces";
import { API_URL, fetcher } from "@/lib/deisishop";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";
import EstadoPedido from "@/components/EstadoPedido/EstadoPedido";

export default function ProdutosPage() {
  //
  // B. Fetch de dados
  const { data, error, isLoading } = useSWR<Produto[]>(
    `${API_URL}/products`,
    fetcher,
  );

  //
  // G. Renderização
  return (
    <>
      <h2>Produtos DEISIshop</h2>
      <p>Produtos obtidos da API DEISIshop com o hook useSWR.</p>

      {error ? (
        <EstadoPedido mensagem="Erro ao carregar os produtos." erro />
      ) : isLoading ? (
        <EstadoPedido mensagem="A carregar produtos..." />
      ) : !data || data.length === 0 ? (
        <EstadoPedido mensagem="Sem produtos." />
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
