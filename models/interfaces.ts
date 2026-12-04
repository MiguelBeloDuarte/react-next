// models/interfaces.ts

// estrutura de cada objeto do ficheiro app/data/tecnologias.json
export interface Tecnologia {
  title: string;
  image: string; // nome do ficheiro do logótipo, em public/tecnologias/
  description: string;
  rating: number; // de 1 a 5
}
