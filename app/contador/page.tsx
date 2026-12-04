import Contador from "@/components/Contador/Contador";

export default function ContadorPage() {
  //
  // G. Renderização
  return (
    <>
      <h2>Contador</h2>
      <p>
        Um contador com useState e useEffect: o valor e o histórico ficam
        guardados no localStorage.
      </p>

      <Contador />
    </>
  );
}
