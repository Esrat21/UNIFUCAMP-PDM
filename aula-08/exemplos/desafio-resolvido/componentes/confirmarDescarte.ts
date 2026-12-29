import { Alert } from 'react-native'

// No Android, a pergunta é uma caixa no meio da tela.
export function confirmarDescarte(aoDescartar: () => void) {
  Alert.alert('Descartar o aviso?', 'O que você escreveu será apagado.', [
    { text: 'Continuar escrevendo', style: 'cancel' },
    { text: 'Descartar', style: 'destructive', onPress: aoDescartar },
  ])
}
