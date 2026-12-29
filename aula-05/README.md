# Aula 05: Android por dentro

Gerar o projeto Android do Avisos do Campus, aprender a ler os arquivos dele e fazer o app anotar quando sai da tela e quando volta.

<img src="imagens/ciclo.png" width="240" alt="Tela Ciclo de vida, com a hora de cada saída e de cada volta"> <img src="imagens/icone.png" width="240" alt="Ícone do app com o nome Avisos do Campus embaixo">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |

## Executar

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-05/projeto
npm install
npx expo start
```

Leia o QR code com o Expo Go, ou tecle `w` para abrir no navegador.

## Gerar o projeto Android

Funciona em Windows e Linux, sem Android Studio.

```bash
npx expo prebuild --platform android
```

O comando cria a pasta `android`. Ela é feita a partir do `app.json`: para mudar alguma coisa, mude o `app.json` e execute o comando de novo. O que você escrever direto na pasta se perde.

| O que procurar | Onde está |
|---|---|
| nome do app | `android/app/src/main/res/values/strings.xml` |
| ícones | `android/app/src/main/res/mipmap-*` |
| permissões e janela | `android/app/src/main/AndroidManifest.xml` |
| identidade e versão | `android/app/build.gradle` |
| código da janela | `MainActivity.kt`, dentro de `android/app/src/main/java` |

O aviso `userInterfaceStyle: Install expo-system-ui` pode aparecer e não atrapalha.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 4. Copie os arquivos da etapa por cima dos seus, na mesma pasta, em ordem. Cada etapa conta com as anteriores.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-gerar-android` | `app.json` com a identidade do app no Android |
| `exemplos/2-nome-e-icone` | ícone próprio, com frente e fundo |
| `exemplos/3-permissao` | a câmera declarada no manifesto |
| `exemplos/4-ouvir-o-app` | a tela Ciclo de vida anota enquanto está aberta |
| `exemplos/5-anotar-sempre` | as anotações continuam em qualquer tela |
| `exemplos/desafio-resolvido` | contagem de saídas, tempo fora, versão 1.1.0 e ícone sem corte |

## Antes da próxima aula

Instale o JDK 17 e o Android Studio, com o Android SDK Platform 37.0 e o emulador. O passo a passo está em [docs.expo.dev](https://docs.expo.dev/workflow/android-studio-emulator/).
