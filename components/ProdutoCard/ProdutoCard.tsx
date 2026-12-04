import Image from "next/image";
import Link from "next/link";
import { Produto } from "@/models/interfaces";
import { formatarPreco, imagemProduto } from "@/lib/deisishop";

interface ProdutoCardProps {
  produto: Produto;
}

export default function ProdutoCard({ produto }: ProdutoCardProps) {
  //
  // G. Renderização
  return (
    <Link
      href={`/produtos/${produto.id}`}
      className="flex flex-col gap-2 p-4 rounded-2xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-md transition"
    >
      <Image
        src={imagemProduto(produto.image)}
        alt={produto.title}
        width={300}
        height={300}
        className="w-full h-48 object-contain"
      />
      <h3 className="font-bold">{produto.title}</h3>
      <div className="text-sm text-slate-500">{produto.category}</div>
      <div className="flex justify-between items-center mt-auto">
        <span className="font-bold text-blue-700">
          {formatarPreco(produto.price)}
        </span>
        <span className="text-sm text-amber-500">★ {produto.rating.rate}</span>
      </div>
    </Link>
  );
}
