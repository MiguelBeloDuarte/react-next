import Link from "next/link";

export default function Header() {
  //
  // G. Renderização
  return (
    <header className="flex flex-col items-center gap-3">
      <h1>React & Next.js</h1>

      {/* menu de navegação: um Link por cada rota da aplicação */}
      <nav className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="text-blue-700 hover:underline">
          Intro
        </Link>
        <Link href="/sobre" className="text-blue-700 hover:underline">
          Sobre
        </Link>
        <Link href="/caracteristicas" className="text-blue-700 hover:underline">
          Características
        </Link>
        <Link href="/tecnologias" className="text-blue-700 hover:underline">
          Tecnologias
        </Link>
      </nav>
    </header>
  );
}
