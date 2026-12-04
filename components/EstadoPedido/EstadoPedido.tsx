interface EstadoPedidoProps {
  mensagem: string;
  erro?: boolean; // true para mostrar a mensagem como erro
}

// mensagem de "a carregar", de erro ou de lista vazia, enquanto os dados não chegam
export default function EstadoPedido({
  mensagem,
  erro = false,
}: EstadoPedidoProps) {
  return (
    <p
      className={`p-4 rounded-xl ${erro ? "bg-red-50 text-red-700" : "bg-slate-50 text-slate-600"}`}
    >
      {mensagem}
    </p>
  );
}
