import * as Location from 'expo-location'

// Os três finais possíveis. A tela decide o que fazer com cada um.
export type Resultado =
  | { tipo: 'pronto'; texto: string }
  | { tipo: 'negado'; podePerguntarDeNovo: boolean }
  | { tipo: 'falhou' }

export async function ondeEstou(): Promise<Resultado> {
  // Só aparece uma pergunta na tela se a pessoa ainda não respondeu.
  const permissao = await Location.requestForegroundPermissionsAsync()
  if (!permissao.granted) return { tipo: 'negado', podePerguntarDeNovo: permissao.canAskAgain }

  try {
    const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced })
    return { tipo: 'pronto', texto: `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}` }
  } catch {
    // Permissão dada, mas a localização do aparelho pode estar desligada.
    return { tipo: 'falhou' }
  }
}
