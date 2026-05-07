import { Header } from '@react-navigation/elements'
import axios from 'axios'
//Cliente de axios configurado con: baseUl(URL de la api del archivo env)
// Headers: indicar que el contenido va a ser json

export const client = axios.create({
    baseURL:process.env.EXPO_PUBLIC_API_URL,
    headers:{'Content-Type':'application/json'},
})