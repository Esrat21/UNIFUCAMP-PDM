import { Platform } from 'react-native'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { AvisosProvider } from '../dados/AvisosContexto'
import { CicloProvider } from '../dados/CicloContexto'
import { cores } from '../estilos/cores'

// Esta é a moldura do app: o que está aqui vale para todas as telas.
export default function Layout() {
  return (
    <CicloProvider>
      <AvisosProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: cores.verde },
            headerTintColor: '#FFFFFF',
            contentStyle: { backgroundColor: cores.fundo },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Avisos do Campus' }} />
          <Stack.Screen name="aviso/[id]" options={{ title: 'Aviso' }} />
          <Stack.Screen name="novo" options={{ title: 'Novo aviso', presentation: Platform.OS === 'ios' ? 'modal' : 'card' }} />
          <Stack.Screen name="ciclo" options={{ title: 'Ciclo de vida' }} />
        </Stack>
      </AvisosProvider>
    </CicloProvider>
  )
}
