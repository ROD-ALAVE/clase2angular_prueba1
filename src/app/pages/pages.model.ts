// En tu componente o servicio
export interface Perfil {
  id: number;
  age: number;
  birthdate: string;
  gender: string;
  name: string;
  occupation: string;
  portrait_path: string;
  phrases: string[];
  status: string;
};

// src/app/models/simpsons-response.interface.ts
export interface SimpsonsResponse {
  count: number;
  next: string | null;
  prev: string | null;
  pages: number;
  results: Character[];
}

// src/app/models/character.interface.ts
export interface Character {
  id: number;
  age: number | null;
  birthdate: string | null;
  gender: string;
  name: string;
  occupation: string;
  portrait_path: string;
  phrases: string[];
  status: string;
}

export interface PaginationInfo {
  count: number;
  next: string | null;
  prev: string | null;
  pages: number;
}