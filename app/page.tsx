import MagiaDoJSX from "@/components/MagiaDoJSX/MagiaDoJSX";
import LikesButton from "@/components/LikesButton/LikesButton";

export default function HomePage() {
  //
  // G. Renderização
  return (
    <>
      <h2>Interfaces Web Modernas!</h2>
      <p>
        O que aprendeste até agora (HTML, CSS, JavaScript...) é potenciado aqui.
      </p>
      <p>Cria aplicações web modernas com React e Next.js.</p>

      <MagiaDoJSX />

      <LikesButton storageKey="likes-inicio" />
    </>
  );
}
