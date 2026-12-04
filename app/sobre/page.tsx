import LikesButton from "@/components/LikesButton/LikesButton";

export default function SobrePage() {
  //
  // G. Renderização
  return (
    <>
      <h2>Desenvolvimento Web Moderno</h2>
      <ul>
        <li>
          React é a biblioteca JavaScript mais popular do mundo para criar
          interfaces interativas.
        </li>
        <li>
          React é usado por empresas como Facebook, Netflix e Airbnb para criar
          interfaces modernas.
        </li>
        <li>
          Next.js é a framework React mais usada para criar aplicações web
          modernas, rápidas e escaláveis.
        </li>
        <li>
          <strong>
            Aprender React e Next.js abre portas para oportunidades de trabalho
            em todo o mundo.
          </strong>
        </li>
      </ul>

      <LikesButton storageKey="likes-sobre" />
    </>
  );
}
