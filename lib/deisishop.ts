// lib/deisishop.ts
// Ligação à API DEISIshop (documentação em https://deisishop.pw.deisi.ulusofona.pt/docs)

export const API_URL = "https://deisishop.pw.deisi.ulusofona.pt";

// fetcher para o useSWR: se a resposta não for ok (por exemplo 404),
// lança um erro para o useSWR devolver `error` em vez de dados inválidos
export async function fetcher(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erro ${res.status} ao pedir ${url}`);
  return res.json();
}

// a API devolve as imagens com caminho relativo: junta-se o URL base
export function imagemProduto(caminho: string) {
  return `${API_URL}${caminho}`;
}

// o preço vem como texto ("22.50"): converte para número e formata em euros
export function formatarPreco(preco: string) {
  return `${Number(preco).toFixed(2).replace(".", ",")} €`;
}
