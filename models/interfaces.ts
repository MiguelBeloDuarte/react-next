// models/interfaces.ts

// estrutura de cada objeto do ficheiro app/data/tecnologias.json
export interface Tecnologia {
  title: string;
  image: string; // nome do ficheiro do logótipo, em public/tecnologias/
  description: string;
  rating: number; // de 1 a 5
}

// API DEISIshop: GET /products e GET /products/{id}
export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: string; // a API envia o preço como texto, por exemplo "22.50"
  description: string;
  category: string; // nome da categoria, por exemplo "Canecas"
  image: string; // caminho relativo, por exemplo /media/produto_imagens/...
  rating: Rating;
}

// API DEISIshop: resposta de POST /buy (status 200)
export interface BuyResponse {
  totalCost: string; // total já com descontos, como texto
  reference: string; // referência de pagamento
  message: string;
  error: string;
}

// API DEISIshop: GET /categories
export interface Categoria {
  id: number;
  name: string;
}
