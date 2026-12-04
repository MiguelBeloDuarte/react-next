import Image from "next/image";
import { Product } from "@/models/interfaces";
import { formatarPreco, imagemProduto } from "@/lib/deisishop";

interface ProdutoDetalheProps {
  product: Product;
  semTitulo?: boolean; // no modal, o título é o DialogTitle (evita títulos repetidos)
}

// todos os detalhes de um produto: usado na página /produtos/[id] e no modal
export default function ProdutoDetalhe({
  product,
  semTitulo = false,
}: ProdutoDetalheProps) {
  //
  // C. Transformação de dados
  const estrelasCheias = Math.round(product.rating.rate);
  const estrelas = "★".repeat(estrelasCheias) + "☆".repeat(5 - estrelasCheias);

  //
  // G. Renderização
  return (
    <article className="flex flex-col md:flex-row gap-6 m-1 p-5 bg-slate-50 rounded-2xl">
      <Image
        src={imagemProduto(product.image)}
        alt={product.title}
        width={400}
        height={400}
        className="w-full md:w-72 h-72 object-contain bg-white rounded-xl"
      />

      <div className="flex flex-col gap-3">
        {!semTitulo && <h2>{product.title}</h2>}
        <div className="text-sm text-slate-500">{product.category}</div>
        <div className="text-2xl font-bold text-blue-700">
          {formatarPreco(product.price)}
        </div>
        <div
          className="text-amber-500"
          aria-label={`Avaliação ${product.rating.rate} em 5`}
        >
          {estrelas}{" "}
          <span className="text-sm text-slate-500">
            {product.rating.rate} ({product.rating.count} avaliações)
          </span>
        </div>
        <div className="text-slate-700">{product.description}</div>
      </div>
    </article>
  );
}
