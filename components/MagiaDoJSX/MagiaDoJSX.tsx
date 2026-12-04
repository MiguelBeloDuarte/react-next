export default function MagiaDoJSX() {
  //
  // A. Variáveis
  const magia = <strong>HTML dentro do JavaScript!</strong>; // variável com JSX
  const frase = "Um componente é modular e reutilizável."; // variável com uma string

  //
  // G. Renderização
  return (
    <div className="bg-purple-500 text-white p-4 rounded-2xl">
      <p>Um componente é uma função que retorna JSX - {magia}</p>
      <p>{frase}</p>
    </div>
  );
}
