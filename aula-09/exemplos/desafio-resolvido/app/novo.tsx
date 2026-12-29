import { useEffect, useState } from 'react'
import { Alert, Linking, Platform, StyleSheet, Text } from 'react-native'
import { Stack, usePreventRemove, useRouter } from 'expo-router'
import { Botao } from '../componentes/Botao'
import { BotaoCancelar } from '../componentes/BotaoCancelar'
import { Campo } from '../componentes/Campo'
import { Tela } from '../componentes/Tela'
import { useAvisos } from '../dados/AvisosContexto'
import { ondeEstou } from '../dados/localizacao'
import { apagarRascunho, guardarRascunho, lerRascunho, VAZIO } from '../dados/rascunho'
import { Erros, Rascunho } from '../dados/tipos'
import { validar } from '../dados/validar'
import { cores } from '../estilos/cores'

type Recado = { texto: string; ajustes: boolean }

export default function Novo() {
  const { publicar } = useAvisos()
  const router = useRouter()
  const [rascunho, setRascunho] = useState<Rascunho>(VAZIO)
  const [leu, setLeu] = useState(false)
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState(false)
  const [recado, setRecado] = useState<Recado | null>(null)

  useEffect(() => {
    lerRascunho().then((guardado) => {
      setRascunho(guardado)
      setLeu(true)
    })
  }, [])

  // Só depois de ler: antes disso, o rascunho vazio apagaria o que estava guardado.
  useEffect(() => {
    if (leu) guardarRascunho(rascunho)
  }, [leu, rascunho])

  const temTexto = `${rascunho.titulo}${rascunho.local}${rascunho.mensagem}`.trim() !== ''

  // Vale para o botão voltar do Android, para o gesto e para a seta do cabeçalho.
  const liberarSaida = usePreventRemove(temTexto && !enviado, ({ repeat }) => {
    Alert.alert('Descartar o aviso?', 'O que você escreveu será apagado.', [
      { text: 'Continuar escrevendo', style: 'cancel' },
      { text: 'Descartar', style: 'destructive', onPress: () => { apagarRascunho(); setEnviado(true); repeat() } },
    ])
  })

  function enviar() {
    const encontrados = validar(rascunho)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return
    publicar(rascunho)
    apagarRascunho()
    setEnviado(true)
    liberarSaida()
    router.back()
  }

  async function usarLocalizacao() {
    setRecado(null)
    const resultado = await ondeEstou()
    if (resultado.tipo === 'pronto') setRascunho((atual) => ({ ...atual, local: resultado.texto }))
    if (resultado.tipo === 'falhou') setRecado({ texto: 'Não consegui a localização. Escreva o local.', ajustes: false })
    if (resultado.tipo === 'negado') {
      setRecado({ texto: 'Sem a permissão, escreva o local no campo.', ajustes: !resultado.podePerguntarDeNovo })
    }
  }

  return (
    <Tela>
      {Platform.OS === 'ios' && <Stack.Screen options={{ headerLeft: () => <BotaoCancelar /> }} />}
      <Campo nome="Título" valor={rascunho.titulo} erro={erros.titulo}
        aoMudar={(titulo) => setRascunho({ ...rascunho, titulo })} />
      <Campo nome="Local e horário" valor={rascunho.local} erro={erros.local}
        aoMudar={(local) => setRascunho({ ...rascunho, local })} />
      <Botao discreto texto="Usar minha localização" aoTocar={usarLocalizacao} />
      {recado !== null && <Text style={styles.recado}>{recado.texto}</Text>}
      {recado?.ajustes && <Botao discreto texto="Abrir os ajustes do app" aoTocar={() => Linking.openSettings()} />}
      <Campo nome="Mensagem" valor={rascunho.mensagem} erro={erros.mensagem} varias
        aoMudar={(mensagem) => setRascunho({ ...rascunho, mensagem })} />
      <Botao texto="Publicar aviso" aoTocar={enviar} />
    </Tela>
  )
}

const styles = StyleSheet.create({
  recado: { color: cores.texto, fontSize: 16 },
})
