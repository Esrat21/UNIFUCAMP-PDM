import * as Location from 'expo-location'

// Devolve o lugar como texto, ou null quando não deu certo.
export async function ondeEstou(): Promise<string | null> {
  const permissao = await Location.requestForegroundPermissionsAsync()
  if (!permissao.granted) return null

  const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced })
  return `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`
}
