# Aula 06: O app no Android

Compilar e instalar o Avisos do Campus em um Android, perguntar antes de descartar um aviso e pedir a localização na hora certa.

<img src="imagens/descartar.png" width="240" alt="O app pergunta se é para descartar o aviso"> <img src="imagens/bloqueado.png" width="240" alt="Recado de permissão negada com botão para abrir os ajustes">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |

## Executar no Expo Go

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-06/projeto
npm install
npx expo start
```

Leia o QR code com o Expo Go. Use um celular ou emulador: no navegador, a pergunta "Descartar o aviso?" não aparece.

## Compilar e instalar

Funciona em Windows e Linux, com o JDK 17 e o Android Studio. Instale nele o Android SDK Platform 37.0, o Build-Tools e o Emulator, e crie a variável `ANDROID_HOME` com o caminho do SDK.

```bash
npx expo run:android                     # desenvolvimento, com o emulador ou o celular ligado
npx expo run:android --device            # escolher o aparelho
npx expo run:android --variant release   # leva o JavaScript dentro do APK
```

A primeira compilação baixa bastante coisa e demora. As próximas são mais rápidas.

Mudou o `app.json` ou instalou uma biblioteca com código nativo? Refaça a pasta `android` e compile de novo:

```bash
npx expo prebuild --clean --platform android
npx expo run:android
```

O release gerado assim é assinado com a chave de debug. Serve para testar, não para publicar em loja.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 5. Copie os arquivos da etapa por cima dos seus, na mesma pasta, em ordem. Cada etapa conta com as anteriores.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-compilar` | `app.json` só com o que o app usa, pronto para compilar |
| `exemplos/2-botao-voltar` | o app pergunta antes de descartar um aviso escrito |
| `exemplos/3-pedir-localizacao` | o botão pede a permissão e preenche o local. Execute `npm install` |
| `exemplos/4-tratar-recusa` | recado para permissão negada, bloqueada e falha |
| `exemplos/desafio-resolvido` | o botão voltar limpa a busca antes de sair do app |
