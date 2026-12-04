import Image from "next/image";
import Link from "next/link";
import { Product } from "@/models/interfaces";
import { formatarPreco, imagemProduto } from "@/lib/deisishop";

interface ProdutoCardProps {
  product: Product;
  onOpen?: () => void; // clicar no cartão (abre o modal com o detalhe)
  onAdd?: () => void; // botão "Adicionar ao carrinho"
  onRemove?: () => void; // botão "Remover" (cartão dentro do carrinho)
}

// cartão de produto: só imagem, nome, categoria e preço.
// A descrição e o rating ficam para o detalhe (página /produtos/[id] e modal).
export default function ProdutoCard({
  product,
  onOpen,
  onAdd,
  onRemove,
}: ProdutoCardProps) {
  //
  // G. Renderização
  const conteudo = (
    <>
      <Image
        src={imagemProduto(product.image)}
        alt={product.title}
        width={300}
        height={300}
        className="w-full h-44 object-contain"
      />
      <h3 className="font-bold">{product.title}</h3>
      <div className="text-sm text-slate-500">{product.category}</div>
      <div className="font-bold text-blue-700">
        {formatarPreco(product.price)}
      </div>
    </>
  );

  return (
    <article className="flex flex-col gap-3 p-4 rounded-2xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-md transition">
      {/* a parte de cima do cartão abre o modal, se a página passar onOpen */}
      {onOpen ? (
        <button
          onClick={onOpen}
          aria-label={`Ver detalhes de ${product.title}`}
          className="flex flex-col gap-2 text-left hover:cursor-pointer"
        >
          {conteudo}
        </button>
      ) : (
        <div className="flex flex-col gap-2">{conteudo}</div>
      )}

      <div className="flex flex-wrap items-center gap-2 mt-auto">
        <Link
          href={`/produtos/${product.id}`}
          className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm hover:bg-slate-100"
        >
          +info
        </Link>
        {onAdd && (
          <button
            onClick={onAdd}
            className="grow px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 hover:cursor-pointer"
          >
            Adicionar ao carrinho
          </button>
        )}
        {onRemove && (
          <button
            onClick={onRemove}
            className="grow px-3 py-1.5 rounded-lg bg-red-600 text-white text-sm hover:bg-red-700 hover:cursor-pointer"
          >
            Remover
          </button>
        )}
      </div>
    </article>
  );
}
