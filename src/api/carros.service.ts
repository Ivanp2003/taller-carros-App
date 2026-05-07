// importar el cliente axios configurado en client.ts
// Importamos el tipo Carro para tipar la respuesta de la API

import { client } from "./client";
import { Carro } from "../types/carro";

// Definir el servicio carrosService
// Este servicio centraliza las operaciones relacionadas con la entidad carro

export const carrosService = {

    // Método GET: obtiene todos los carros del backend
    // Retorna una promesa con un arreglo de carros
    getAll: async (): Promise<Carro[]> => {
        const { data } = await client.get<Carro[]>('/carros');
        return data;
    },
    // Método POST: agregar un nuevo carro
    // Retorna el objeto recién creado
    add: async (marca: string): Promise<Carro> => {
        const { data } = await client.post<Carro>('/carros', { marca });
        return data;
    },

}