export interface Paciente {
  id: number;
  nome: string;
  cpf: string;
  idade: number;
  email?: string;    // O ponto de interrogação significa que é opcional
  telefone?: string; // Opcional também
}