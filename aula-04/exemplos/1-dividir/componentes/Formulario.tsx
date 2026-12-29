import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Erros, Rascunho } from '../dados/tipos'
import { validar } from '../dados/validar'
import { cores } from '../estilos/cores'
import { Botao } from './Botao'
import { Campo } from './Campo'

const RASCUNHO_VAZIO: Rascunho = { titulo: '', local: '', mensagem: '' }

type FormularioProps = { aoPublicar: (rascunho: Rascunho) => void }

export function Formulario({ aoPublicar }: FormularioProps) {
  const [rascunho, setRascunho] = useState(RASCUNHO_VAZIO)
  const [erros, setErros] = useState<Erros>({})

  function publicar() {
    const encontrados = validar(rascunho)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return
    aoPublicar(rascunho)
    setRascunho(RASCUNHO_VAZIO)
  }

  return (
    <View style={styles.cartao}>
      <Text accessibilityRole="header" style={styles.titulo}>Novo aviso</Text>
      <Campo nome="Título" valor={rascunho.titulo} erro={erros.titulo}
        aoMudar={(titulo) => setRascunho({ ...rascunho, titulo })} />
      <Campo nome="Local e horário" valor={rascunho.local} erro={erros.local}
        aoMudar={(local) => setRascunho({ ...rascunho, local })} />
      <Campo nome="Mensagem" valor={rascunho.mensagem} erro={erros.mensagem} varias
        aoMudar={(mensagem) => setRascunho({ ...rascunho, mensagem })} />
      <Botao texto="Publicar aviso" aoTocar={publicar} />
    </View>
  )
}

const styles = StyleSheet.create({
  cartao: { backgroundColor: cores.papel, borderRadius: 8, padding: 20, gap: 10 },
  titulo: { color: cores.titulo, fontSize: 22, fontWeight: '700' },
})
