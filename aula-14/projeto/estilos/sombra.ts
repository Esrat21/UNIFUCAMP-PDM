import { Platform } from 'react-native'

// Android usa elevação; iOS usa cor, deslocamento, opacidade e raio.
export const sombra = Platform.select({
  android: { elevation: 2 },
  ios: { shadowColor: '#000000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.12, shadowRadius: 4 },
  default: {},
})
