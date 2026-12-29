import { ActionSheetIOS } from 'react-native'

// No iPhone, escolhas sobre algo que a pessoa acabou de fazer sobem da parte de baixo.
export function confirmarDescarte(aoDescartar: () => void) {
  ActionSheetIOS.showActionSheetWithOptions(
    {
      title: 'O que você escreveu será apagado.',
      options: ['Descartar o aviso', 'Continuar escrevendo'],
      destructiveButtonIndex: 0,
      cancelButtonIndex: 1,
    },
    (indice) => {
      if (indice === 0) aoDescartar()
    },
  )
}
