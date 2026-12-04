"use client";

import { useParams, useRouter } from "next/navigation";
import useSWR from "swr";
import { Product } from "@/models/interfaces";
import { API_URL, fetcher } from "@/lib/deisishop";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";
import EstadoPedido from "@/components/EstadoPedido/EstadoPedido";

export default function ProdutoPage() {
  //
  // A. Parâmetros da rota e navegação
  const params = useParams<{ id: string }>(); // /produtos/9 → { id: "9" }
  const router = useRouter();

  //
  // B. Fetch de dados: GET /products/{id}
  const { data, error, isLoading } = useSWR<Product>(
    `${API_URL}/products/${params.id}`,
    fetcher,
  );

  //
  // G. Renderização
  return (
    <>
      <button
        onClick={() => router.push("/produtos")}
        className="px-4 py-2 rounded-lg border border-slate-300 text-sm hover:bg-slate-100 hover:cursor-pointer"
      >
        ← Voltar aos produtos
      </button>

      <div className="mt-4">
        {error ? (
          <EstadoPedido mensagem="Produto não encontrado." erro />
        ) : isLoading || !data ? (
          <EstadoPedido mensagem="A carregar produto..." />
        ) : (
          <ProdutoDetalhe product={data} />
        )}
      </div>
    </>
  );
}
