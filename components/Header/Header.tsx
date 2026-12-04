import Link from "next/link";

export default function Header() {
  //
  // C. Dados
  // rotas do menu de navegação
  const links = [
    { href: "/", nome: "Intro" },
    { href: "/sobre", nome: "Sobre" },
    { href: "/caracteristicas", nome: "Características" },
    { href: "/tecnologias", nome: "Tecnologias" },
    { href: "/contador", nome: "Contador" },
    { href: "/input", nome: "Input" },
    { href: "/produtos", nome: "Produtos" },
    { href: "/categorias", nome: "Categorias" },
  ];

  //
  // G. Renderização
  return (
    <header className="flex flex-col items-center gap-3">
      <h1>React & Next.js</h1>

      {/* menu de navegação: um Link por cada rota da aplicação */}
      <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-blue-700 hover:underline"
          >
            {link.nome}
          </Link>
        ))}
      </nav>
    </header>
  );
}
