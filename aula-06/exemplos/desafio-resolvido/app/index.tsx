import { useCallback, useState } from 'react'
import { BackHandler, FlatList, StyleSheet, Text, View } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { AvisoCard } from '../componentes/AvisoCard'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { useAvisos } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'

export default function Lista() {
  const { avisos } = useAvisos()
  const router = useRouter()
  // A busca só interessa a esta tela, então fica nela.
  const [busca, setBusca] = useState('')

  // Com busca digitada, o voltar do Android limpa a busca em vez de sair do app.
  // useFocusEffect: a lista continua montada por baixo das outras telas e não pode responder por elas.
  useFocusEffect(
    useCallback(() => {
      if (busca === '') return
      const inscricao = BackHandler.addEventListener('hardwareBackPress', () => {
        setBusca('')
        return true // já resolvi: o sistema não faz mais nada
      })
      return () => inscricao.remove()
    }, [busca]),
  )

  const procurado = busca.trim().toLowerCase()
  const visiveis = avisos.filter((a) => `${a.titulo} ${a.local} ${a.mensagem}`.toLowerCase().includes(procurado))
  const novos = avisos.filter((a) => !a.lido).length

  return (
    <FlatList
      data={visiveis}
      keyExtractor={(aviso) => aviso.id}
      renderItem={({ item }) => <AvisoCard aviso={item} aoTocar={() => router.push(`/aviso/${item.id}`)} />}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.conteudo}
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
  cabecalho: { gap: 12 },
  contagem: { color: cores.texto, fontSize: 16 },
})
