import { useState } from 'react'
import { ActivityIndicator, FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AvisoCard } from '../componentes/AvisoCard'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { Escolha } from '../componentes/Escolha'
import { FaixaDeRede } from '../componentes/FaixaDeRede'
import { useAvisos, useLista } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'

const MOSTRAR = ['todos', 'só novos'] as const

export default function Lista() {
  const router = useRouter()
  const { sinal, atualizar } = useAvisos()
  const { bottom } = useSafeAreaInsets()
  const colunas = useWindowDimensions().width >= 600 ? 2 : 1
  const [busca, setBusca] = useState('')
  const [mostrar, setMostrar] = useState<(typeof MOSTRAR)[number]>('todos')
  const { avisos, novos } = useLista({ busca, soNovos: mostrar === 'só novos' })

  // null: o banco ainda não respondeu. É diferente de lista vazia.
  if (avisos === null) return <ActivityIndicator accessibilityLabel="Carregando" size="large" color={cores.verde} style={styles.espera} />

  return (
    <FlatList
      key={colunas} // a FlatList não troca o número de colunas em uso: a chave nova monta outra
      numColumns={colunas}
      columnWrapperStyle={colunas > 1 ? styles.fileira : undefined}
      data={avisos}
      keyExtractor={(aviso) => aviso.id}
      renderItem={({ item }) => (
        <View style={colunas > 1 && styles.vaga}>
          <AvisoCard aviso={item} aoTocar={() => router.push(`/aviso/${item.id}`)} />
        </View>
      )}
      refreshing={sinal.tipo === 'atualizando'}
      onRefresh={atualizar}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.conteudo, { paddingBottom: 24 + bottom }]}
      ListHeaderComponent={
        <View style={styles.cabecalho}>
          <FaixaDeRede />
          <Text style={styles.contagem}>{novos === 1 ? '1 aviso novo' : `${novos} avisos novos`}</Text>
          <Campo nome="Buscar" valor={busca} aoMudar={setBusca} />
          <Escolha nome="Mostrar" opcoes={MOSTRAR} valor={mostrar} aoEscolher={setMostrar} />
          <Botao texto="Novo aviso" aoTocar={() => router.push('/novo')} />
        </View>
      }
      ListFooterComponent={
        <View style={styles.cabecalho}>
          <Botao discreto texto="Como usar" aoTocar={() => router.push('/ajuda')} />
          <Botao discreto texto="Meus dados" aoTocar={() => router.push('/meus-dados')} />
        </View>
      }
      ListEmptyComponent={<Text style={styles.contagem}>Nenhum aviso encontrado.</Text>}
    />
  )
}

const styles = StyleSheet.create({
  conteudo: { width: '100%', maxWidth: 960, alignSelf: 'center', padding: 24, gap: 12 },
  fileira: { gap: 12 },
  vaga: { flex: 1 },
  espera: { flex: 1 },
  cabecalho: { gap: 12 },
  contagem: { color: cores.texto, fontSize: 16 },
})
