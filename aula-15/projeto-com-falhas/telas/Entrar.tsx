import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { entrar } from '../dados/api'
import { guardarSessao, Sessao } from '../dados/sessao'
import { cores } from '../estilos/cores'

export function Entrar({ aoEntrar }: { aoEntrar: (sessao: Sessao) => void }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  async function enviar() {
    setErro('')
    try {
      const sessao = await entrar(usuario, senha)
      await guardarSessao(sessao)
      aoEntrar(sessao)
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não consegui entrar.')
    }
  }

  return (
    <View style={styles.tela}>
      <Text accessibilityRole="header" style={styles.titulo}>Recados da Secretaria</Text>
      <Campo nome="Usuário" valor={usuario} aoMudar={setUsuario} />
      <Campo nome="Senha" valor={senha} aoMudar={setSenha} secreto />
      {erro !== '' && <Text accessibilityLiveRegion="polite" style={styles.erro}>{erro}</Text>}
      <Botao texto="Entrar" aoTocar={enviar} />
    </View>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1, padding: 24, gap: 16, justifyContent: 'center', width: '100%', maxWidth: 560, alignSelf: 'center' },
  titulo: { color: cores.titulo, fontSize: 28, fontWeight: '700' },
  erro: { color: cores.erro, fontSize: 16 },
})
