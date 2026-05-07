//Importar los hooks de tanstack query
// useQuery para consultas get
// useMutation para operaciones Post/put/delete
// useQueryClient para interactuar con la cache

import{useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
//Importa el servicio carrosService que contiene las funciones de API

import{carrosService} from '../api/carros.service';
import { use } from 'react';
//Definimos una constante key que va a servir como id para todas las querys relacionadas con el recurso carro

const KEY = ['carros']

//Hook Personalizado useCarros
//Para encapsular la lógica de obtenet carros desde la API
// Utilizar useQuery que reemplazara al usseEffect y al UseState con queryKey 'carros'
//queryFn ejecuta carrosService.getAll() y muestra yn console.log
//staleTime define que los datos se mantengan cacheados por n minutos

export function useCarros(){
    return useQuery({
        queryKey:['carros'],
        queryFn:()=>{
            console.log('🌎 Get ejecutado se fue a la red')
            return carrosService.getAll()
        },
        staleTime: 1000*60*5 //Cache valido por 5 min
    })
}
//Hook personalizado
//Encapsular la lógica de agregar un carro nuevo
//Usar useMutation para llamar a carrosService.add()
//Relacionado con onSucess: invalida la query carros para regresar la lista 
// automaticamente cuando haya cambiado
export function useAgregarCarro(){
    const qc = useQueryClient()
    return useMutation({
        mutationFn:(marca:string) => carrosService.add(marca),
        onSuccess:()=> qc.invalidateQueries({queryKey:KEY}),
    })
}
