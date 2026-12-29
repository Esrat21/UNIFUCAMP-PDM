import { useState } from 'react'
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AvisoCard } from '../componentes/AvisoCard'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { useAvisos } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'

export default function Lista() {
  const { avisos, carregando } = useAvisos()
  const router = useRouter()
  const { bottom } = useSafeAreaInsets()
  // A busca só interessa a esta tela, então fica nela.
  const [busca, setBusca] = useState('')

  const procurado = busca.trim().toLowerCase()
  const visiveis = avisos.filter((a) => `${a.titulo} ${a.local} ${a.mensagem}`.toLowerCase().includes(procurado))
  const novos = avisos.filter((a) => !a.lido).length

  // Sem isto, todos os avisos apareceriam como novos por um instante.
  if (carregando) return <ActivityIndicator accessibilityLabel="Carregando" size="large" color={cores.verde} style={styles.espera} />

  return (
    <FlatList
      data={visiveis}
      keyExtractor={(aviso) => aviso.id}
      renderItem={({ item }) => <AvisoCard aviso={item} aoTocar={() => router.push(`/aviso/${item.id}`)} />}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.conteudo, { paddingBottom: 24 + bottom }]}
      ListHeaderComponent={
        <View style={styles.cabecalho}>
          <Text style={styles.contagem}>{novos === 1 ? '1 aviso novo' : `${novos} avisos novos`}</Text>
          <Campo nome="Buscar" valor={busca} aoMudar={setBusca} />
          <Botao texto="Novo aviso" aoTocar={() => router.push('/novo')} />
        </View>
      }
      ListFooterComponent={<Botao discreto texto="Ver o ciclo de vida" aoTocar={() => router.push('/ciclo')} />}
      ListEmptyComponent={<Text style={styles.contagem}>Nenhum aviso encontrado.</Text>}
    />
  )
}

const styles = StyleSheet.create({
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 12 },
  espera: { flex: 1 },
  cabecalho: { gap: 12 },
  contagem: { color: cores.texto, fontSize: 16 },
})
