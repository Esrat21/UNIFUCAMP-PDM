import { useState } from 'react'
import { Alert, ScrollView, StyleSheet } from 'react-native'
import { usePreventRemove, useRouter } from 'expo-router'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { useAvisos } from '../dados/AvisosContexto'
import { ondeEstou } from '../dados/localizacao'
import { Erros, Rascunho } from '../dados/tipos'
import { validar } from '../dados/validar'

export default function Novo() {
  const { publicar } = useAvisos()
  const router = useRouter()
  const [rascunho, setRascunho] = useState<Rascunho>({ titulo: '', local: '', mensagem: '' })
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState(false)

  const temTexto = `${rascunho.titulo}${rascunho.local}${rascunho.mensagem}`.trim() !== ''

  // Vale para o botão voltar do Android, para o gesto e para a seta do cabeçalho.
  const liberarSaida = usePreventRemove(temTexto && !enviado, ({ repeat }) => {
    Alert.alert('Descartar o aviso?', 'O que você escreveu será apagado.', [
      { text: 'Continuar escrevendo', style: 'cancel' },
      { text: 'Descartar', style: 'destructive', onPress: () => { setEnviado(true); repeat() } },
    ])
  })

  function enviar() {
    const encontrados = validar(rascunho)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return
    publicar(rascunho)
    setEnviado(true)
    liberarSaida()
    router.back()
  }

  async function usarLocalizacao() {
    const lugar = await ondeEstou()
    if (lugar !== null) setRascunho((atual) => ({ ...atual, local: lugar }))
  }

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.conteudo}>
      <Campo nome="Título" valor={rascunho.titulo} erro={erros.titulo}
        aoMudar={(titulo) => setRascunho({ ...rascunho, titulo })} />
      <Campo nome="Local e horário" valor={rascunho.local} erro={erros.local}
        aoMudar={(local) => setRascunho({ ...rascunho, local })} />
      <Botao discreto texto="Usar minha localização" aoTocar={usarLocalizacao} />
      <Campo nome="Mensagem" valor={rascunho.mensagem} erro={erros.mensagem} varias
        aoMudar={(mensagem) => setRascunho({ ...rascunho, mensagem })} />
      <Botao texto="Publicar aviso" aoTocar={enviar} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 16 },
})
