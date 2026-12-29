# Aula 13: Câmera e imagens

O aviso ganha uma foto, tirada na hora ou escolhida da galeria. Ela é reduzida, fica guardada no aparelho e sai junto quando o aviso é apagado.

<img src="imagens/detalhe.png" width="240" alt="Aviso aberto com a foto de uma fonte na praça"> <img src="imagens/bloqueada.png" width="240" alt="Formulário avisando que está sem acesso à câmera, com os botões de galeria e de ajustes">

| Arquivo | O que é |
|---|---|
| [projeto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [projeto/dados/fotos.ts](projeto/dados/fotos.ts) | Fotografar, reduzir, guardar e apagar |
| [exemplos](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [apresentacao.pdf](apresentacao.pdf) | Slides da aula |

## Executar o app

É preciso ter o Node.js 22 ou mais novo.

1. Ligue o servidor em um terminal, na pasta `projeto`, e deixe aberto:

```bash
node servidor/servidor.mjs
```

2. Copie `.env.exemplo` para `.env` e troque o endereço pelo que o servidor mostrou. No emulador Android, use `http://10.0.2.2:3333`.
3. Em outro terminal, na mesma pasta:

```bash
npm install
npx expo start
```

Sem o servidor o app também abre: a foto e o aviso ficam no aparelho, esperando o envio.

## Sem celular

No emulador Android, use Escolher da galeria. Para pôr uma imagem lá dentro, arraste o arquivo do computador para a janela do emulador. A câmera do emulador mostra uma cena inventada ou a webcam, conforme a configuração.

## Testar o não

Nos ajustes do celular, abra as permissões do Expo Go e tire a da câmera. Depois toque em Tirar foto e negue. O app precisa continuar publicando.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 12. Copie o conteúdo da pasta por cima do seu projeto. As pastas têm só os arquivos que mudam, por isso use uma depois da outra, na ordem.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-galeria` | escolher uma foto e ver no formulário |
| `exemplos/2-camera` | tirar foto, com o caminho de quem não permite a câmera |
| `exemplos/3-reduzir` | a foto fica com no máximo 1200 pixels no maior lado; o terminal mostra o antes e o depois |
| `exemplos/4-guardar` | a foto fica guardada e aparece no aviso; o terminal lista os arquivos |
| `exemplos/5-apagar` | o arquivo sai junto com o aviso; é o app do fim da aula |
| `exemplos/desafio-servidor` | só o servidor, que agora aceita fotos |
| `exemplos/desafio-resolvido` | a foto vai para o servidor e chega aos outros celulares |

As bibliotecas entram em dois momentos:

```bash
npx expo install expo-image-picker                              # passo 1
npx expo install expo-image-manipulator expo-file-system        # passo 3
```

Quem usa o app compilado, e não o Expo Go, precisa compilar de novo depois de cada instalação.

A foto existe só no aparelho de quem publicou, a não ser que você faça o desafio. O servidor da aula guarda tudo na memória: se ele for desligado e ligado de novo, os avisos enviados somem dos celulares na próxima atualização, com as fotos.
