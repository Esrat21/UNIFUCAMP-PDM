import { useCallback, useEffect, useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { apagar, buscar, Recado } from '../dados/api'
import { esquecerSessao, Sessao } from '../dados/sessao'
import { cores } from '../estilos/cores'

export function Recados({ sessao, aoSair }: { sessao: Sessao; aoSair: () => void }) {
  const [recados, setRecados] = useState<Recado[]>([])
  const [termo, setTermo] = useState('')
  const [erro, setErro] = useState('')

  const carregar = useCallback(async () => {
    try {
      setRecados(await buscar(sessao, termo))
      setErro('')
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não consegui buscar.')
    }
  }, [sessao, termo])

  useEffect(() => {
    carregar()
  }, [carregar])

  async function remover(id: number) {
    try {
      await apagar(sessao, id)
      await carregar()
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não consegui apagar.')
    }
  }

  async function sair() {
    await esquecerSessao()
    aoSair()
  }

  return (
    <FlatList
      data={recados}
      keyExtractor={(r) => String(r.id)}
      contentContainerStyle={styles.lista}
      ListHeaderComponent={
        <View style={styles.cabecalho}>
          <Text accessibilityRole="header" style={styles.titulo}>Olá, {sessao.nome}</Text>
          <Campo nome="Buscar" valor={termo} aoMudar={setTermo} />
          {erro !== '' && <Text accessibilityLiveRegion="polite" style={styles.erro}>{erro}</Text>}
        </View>
      }
      ListEmptyComponent={<Text style={styles.texto}>Nenhum recado encontrado.</Text>}
      ListFooterComponent={<Botao discreto texto="Sair" aoTocar={sair} />}
      renderItem={({ item }) => (
        <View style={styles.cartao}>
          <Text style={styles.nome}>{item.titulo}</Text>
          <Text style={styles.texto}>{item.texto}</Text>
          <Text style={styles.autor}>Enviado por {item.autor}</Text>
          {/* Só a secretaria vê este botão. */}
          {sessao.perfil === 'secretaria' && <Botao discreto texto={`Apagar ${item.titulo}`} aoTocar={() => remover(item.id)} />}
        </View>
      )}
    />
  )
}

const styles = StyleSheet.create({
  lista: { padding: 24, gap: 16, width: '100%', maxWidth: 560, alignSelf: 'center' },
  cabecalho: { gap: 16 },
  titulo: { color: cores.titulo, fontSize: 28, fontWeight: '700' },
  cartao: { backgroundColor: cores.papel, borderRadius: 12, padding: 20, gap: 8 },
  nome: { color: cores.titulo, fontSize: 18, fontWeight: '700' },
  texto: { color: cores.texto, fontSize: 16, lineHeight: 22 },
  autor: { color: cores.texto, fontSize: 14 },
  erro: { color: cores.erro, fontSize: 16 },
})
