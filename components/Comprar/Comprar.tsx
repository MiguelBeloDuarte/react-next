"use client";

import { useState } from "react";
import { BuyResponse, Product } from "@/models/interfaces";
import { API_URL, formatarPreco } from "@/lib/deisishop";

interface ComprarProps {
  cart: Product[];
  onCompraConcluida: () => void; // a página esvazia o carrinho depois de uma compra com sucesso
}

export default function Comprar({ cart, onCompraConcluida }: ComprarProps) {
  //
  // A. Gestão de Estados
  const [student, setStudent] = useState<boolean>(false); // estudante DEISI (25% de desconto)
  const [coupon, setCoupon] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [aComprar, setAComprar] = useState<boolean>(false); // pedido em curso
  const [resposta, setResposta] = useState<BuyResponse | null>(null);
  const [comprados, setComprados] = useState<Product[]>([]); // cópia do carrinho no momento da compra
  const [erro, setErro] = useState<string>("");

  //
  // E. Handlers
  // POST /buy com os ids dos produtos do carrinho
  async function buy() {
    setAComprar(true);
    setErro("");
    setResposta(null);

    try {
      const res = await fetch(`${API_URL}/buy`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          products: cart.map((product) => product.id),
          student: student,
          coupon: coupon.trim(),
          name: name.trim(),
        }),
      });
      const data = await res.json();

      // erros da API (400/404) vêm como { error: "..." }
      if (!res.ok) {
        setErro(data.error || `Erro ${res.status} ao fazer a compra.`);
        return;
      }

      setResposta(data);
      setComprados(cart);
      setCoupon("");
      onCompraConcluida();
    } catch {
      setErro("Não foi possível contactar a DEISI Shop. Tenta outra vez.");
    } finally {
      setAComprar(false);
    }
  }

  //
  // G. Renderização
  return (
    <section className="flex flex-col gap-3 mt-4 p-4 rounded-xl bg-slate-50">
      <h3 className="font-bold">Finalizar compra</h3>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={student}
          onChange={(event) => setStudent(event.target.checked)}
          className="w-4 h-4"
        />
        Sou estudante DEISI
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-sm">
          Cupão de desconto
          <input
            type="text"
            placeholder="ex.: black-friday"
            value={coupon}
            onChange={(event) => setCoupon(event.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg bg-white text-base"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Nome (opcional)
          <input
            type="text"
            placeholder="O teu nome"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg bg-white text-base"
          />
        </label>
      </div>

      <button
        onClick={buy}
        disabled={cart.length === 0 || aComprar}
        className="px-4 py-2 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700 hover:cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {aComprar ? "A comprar..." : "Comprar"}
      </button>

      {erro !== "" && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700">{erro}</div>
      )}

      {resposta && (
        <div className="flex flex-col gap-2 p-4 rounded-lg bg-green-50 border border-green-200">
          <strong className="text-green-800">{resposta.message}</strong>
          <div>
            Referência de pagamento: <strong>{resposta.reference}</strong>
          </div>
          <div>
            Total a pagar: <strong>{formatarPreco(resposta.totalCost)}</strong>
          </div>
          <div className="text-sm text-slate-600">Produtos comprados:</div>
          <ul className="text-sm">
            {comprados.map((product, index) => (
              <li key={index}>{product.title}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
