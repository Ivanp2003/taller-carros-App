//Importar Stack desde expo router que defina la navegacion
//Importar QueryClient y QueryClientProvider desde tanstack
//Con esto se puede configurar y proveer el cliente de querys
// y hooks dentro de toda la app

import { Stack } from "expo-router";
import { QueryClient,QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/src/contexts/AuthContext";

const qc = new QueryClient()

export default function Layout(){
  return(
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <Stack />
      </AuthProvider>
    </QueryClientProvider>
  )
}