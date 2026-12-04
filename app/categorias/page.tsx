"use client";

import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import { Categoria, Produto } from "@/models/interfaces";
import { API_URL, fetcher, imagemProduto } from "@/lib/deisishop";
import EstadoPedido from "@/components/EstadoPedido/EstadoPedido";

export default function CategoriasPage() {
  //
  // B. Fetch de dados
  const {
    data: categorias,
    error,
    isLoading,
  } = useSWR<Categoria[]>(`${API_URL}/categories`, fetcher);
  // os produtos dão a imagem e o número de produtos de cada categoria
  const { data: produtos } = useSWR<Produto[]>(`${API_URL}/products`, fetcher);

  //
  // D. Funções utilitárias
  function produtosDaCategoria(categoria: Categoria) {
    return produtos
      ? produtos.filter((p) => p.category === categoria.name)
      : [];
  }

  //
  // G. Renderização
  return (
    <>
      <h2>Categorias DEISIshop</h2>
      <p>Escolhe uma categoria para ver os seus produtos.</p>

      {error ? (
        <EstadoPedido mensagem="Erro ao carregar as categorias." erro />
      ) : isLoading ? (
        <EstadoPedido mensagem="A carregar categorias..." />
      ) : !categorias || categorias.length === 0 ? (
        <EstadoPedido mensagem="Sem categorias." />
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {categorias.map((categoria) => {
            const lista = produtosDaCategoria(categoria);
            return (
              <Link
                key={categoria.id}
                href={`/categorias/${categoria.id}`}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-md transition"
              >
                {/* imagem da categoria: a do seu primeiro produto */}
                {lista.length > 0 ? (
                  <Image
                    src={imagemProduto(lista[0].image)}
                    alt={categoria.name}
                    width={200}
                    height={200}
                    className="w-32 h-32 object-contain"
                  />
                ) : (
                  <div className="w-32 h-32 bg-slate-100 rounded-xl" />
                )}
                <h3 className="font-bold text-lg">{categoria.name}</h3>
                {produtos && (
                  <span className="text-sm text-slate-500">
                    {lista.length} {lista.length === 1 ? "produto" : "produtos"}
                  </span>
                )}
              </Link>
            );
          })}
        </section>
      )}
    </>
  );
}
