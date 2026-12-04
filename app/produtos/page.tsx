"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { Product } from "@/models/interfaces";
import { API_URL, fetcher, formatarPreco } from "@/lib/deisishop";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";
import Comprar from "@/components/Comprar/Comprar";
import EstadoPedido from "@/components/EstadoPedido/EstadoPedido";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ProdutosPage() {
  //
  // A. Gestão de Estados
  const [search, setSearch] = useState<string>(""); // texto da pesquisa
  const [sort, setSort] = useState<string>(""); // critério de ordenação
  const [filteredData, setFilteredData] = useState<Product[]>([]); // produtos a mostrar
  const [cart, setCart] = useState<Product[]>([]); // produtos no carrinho
  const [carregado, setCarregado] = useState<boolean>(false); // já leu o carrinho do localStorage?
  const [selecionado, setSelecionado] = useState<Product | null>(null); // produto aberto no modal

  //
  // B. Fetch de dados: GET /products
  const { data, error, isLoading } = useSWR<Product[]>(
    `${API_URL}/products`,
    fetcher,
  );

  //
  // D. Funções utilitárias
  // total do carrinho: o preço vem como texto, por isso converte-se para número
  const total = cart.reduce((soma, product) => soma + Number(product.price), 0);

  //
  // E. Handlers
  function addToCart(product: Product) {
    setCart([...cart, product]);
  }

  // remove pela posição: o mesmo produto pode estar mais do que uma vez no carrinho
  function removeFromCart(indice: number) {
    setCart(cart.filter((_, i) => i !== indice));
  }

  //
  // F. Efeitos
  // 1. pesquisa e ordenação: sempre que os dados, o texto ou o critério mudam,
  //    recalcula a lista filtrada (pedido no enunciado: estado filteredData + useEffect)
  useEffect(() => {
    if (!data) return;

    const texto = search.toLowerCase();
    const filtrados = data.filter((product) =>
      product.title.toLowerCase().includes(texto),
    );

    // sort altera o array, por isso ordena-se a cópia devolvida pelo filter
    if (sort === "nome-asc")
      filtrados.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "nome-desc")
      filtrados.sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "preco-asc")
      filtrados.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "preco-desc")
      filtrados.sort((a, b) => Number(b.price) - Number(a.price));

    // eslint-disable-next-line react-hooks/set-state-in-effect -- filteredData pedido no enunciado
    setFilteredData(filtrados);
  }, [data, search, sort]);

  // 2. ao montar (já no browser), lê o carrinho guardado
  useEffect(() => {
    const guardado = localStorage.getItem("cart");
    /* eslint-disable react-hooks/set-state-in-effect -- sincroniza com o localStorage */
    setCart(guardado ? JSON.parse(guardado) : []);
    setCarregado(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // 3. sempre que o carrinho muda (adicionar ou remover), guarda-o como texto JSON
  useEffect(() => {
    if (!carregado) return;
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, carregado]);

  //
  // G. Renderização
  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h2>DEISI Shop</h2>
        <a
          href="#carrinho"
          className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm"
        >
          🛒 {cart.length} {cart.length === 1 ? "produto" : "produtos"} ·{" "}
          {formatarPreco(String(total))}
        </a>
      </div>

      {/* pesquisa e ordenação */}
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <input
          type="search"
          placeholder="Pesquisar pelo nome..."
          aria-label="Pesquisar produtos pelo nome"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="grow px-3 py-2 border border-slate-300 rounded-lg"
        />
        <select
          aria-label="Ordenar produtos"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg bg-white"
        >
          <option value="">Ordenar por...</option>
          <option value="nome-asc">Nome (A → Z)</option>
          <option value="nome-desc">Nome (Z → A)</option>
          <option value="preco-asc">Preço (crescente)</option>
          <option value="preco-desc">Preço (decrescente)</option>
        </select>
      </div>

      {/* lista de produtos */}
      {error ? (
        <EstadoPedido mensagem="Erro ao carregar os produtos." erro />
      ) : isLoading ? (
        <EstadoPedido mensagem="A carregar produtos..." />
      ) : !data || data.length === 0 ? (
        <EstadoPedido mensagem="Sem produtos." />
      ) : filteredData.length === 0 ? (
        <EstadoPedido mensagem={`Nenhum produto com "${search}".`} />
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {filteredData.map((product) => (
            <ProdutoCard
              key={product.id}
              product={product}
              onOpen={() => setSelecionado(product)}
              onAdd={() => addToCart(product)}
            />
          ))}
        </section>
      )}

      {/* carrinho */}
      <section id="carrinho" className="mt-10 pt-6 border-t border-slate-200">
        <h2>Carrinho</h2>

        {cart.length === 0 ? (
          <p className="text-slate-500">O carrinho está vazio.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {cart.map((product, index) => (
              <ProdutoCard
                key={index}
                product={product}
                onRemove={() => removeFromCart(index)}
              />
            ))}
          </div>
        )}

        <div className="text-lg mt-4">
          Total: <strong>{formatarPreco(String(total))}</strong>
        </div>

        <Comprar cart={cart} onCompraConcluida={() => setCart([])} />
      </section>

      {/* modal com o detalhe do produto clicado */}
      <Dialog
        open={selecionado !== null}
        onOpenChange={(aberto) => {
          if (!aberto) setSelecionado(null);
        }}
      >
        <DialogContent>
          {selecionado && (
            <>
              <DialogTitle>{selecionado.title}</DialogTitle>
              <DialogDescription className="sr-only">
                Detalhes do produto {selecionado.title}
              </DialogDescription>
              <div className="mt-4">
                <ProdutoDetalhe product={selecionado} semTitulo />
              </div>
              <button
                onClick={() => {
                  addToCart(selecionado);
                  setSelecionado(null);
                }}
                className="w-full mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 hover:cursor-pointer"
              >
                Adicionar ao carrinho
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
