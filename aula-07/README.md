# Aula 07: iOS por dentro

Gerar o projeto iOS do Avisos do Campus, ler os arquivos dele e montar uma tabela que compara cada coisa com o Android.

<img src="imagens/pergunta.png" width="240" alt="Esquema da pergunta de localização no iPhone, com a frase do app em destaque"> <img src="imagens/estados.png" width="480" alt="Estados do AppState no Android e no iPhone para o mesmo gesto">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | O `app.json` de cada passo e o desafio resolvido |
| [Projeto iOS gerado](exemplos/projeto-ios-gerado) | Os arquivos lidos na aula, para quem está no Windows |
| [Tabela em branco](exemplos/tabela/em-branco.md) e [preenchida](exemplos/tabela/preenchida.md) | Onde fica cada coisa no Android e no iOS |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |

## Executar

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-07/projeto
npm install
npx expo start
```

## Gerar o projeto iOS

Funciona em Linux e em macOS. Não é preciso Xcode para gerar e ler, só para compilar.

```bash
npx expo prebuild --platform ios
```

A mensagem `Skipped installing CocoaPods` é normal fora do Mac. A pasta `ios` é feita a partir do `app.json`: para mudar alguma coisa, mude o `app.json` e gere de novo.

No Windows, a Expo avisa e pula a pasta `ios`. Leia os arquivos de `exemplos/projeto-ios-gerado` ou calcule o `Info.plist` do seu app sem criar a pasta:

```bash
npx expo config --type introspect --json > ficha.json
```

Abra `ficha.json` no VS Code, formate com Shift+Alt+F e procure `infoPlist`.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 6. Copie o `app.json` da etapa por cima do seu.

| Pasta | O que tem |
|---|---|
| `exemplos/1-gerar-ios` | a identidade do app no iOS. É o `app.json` do projeto pronto |
| `exemplos/2-experimento` | cinco campos mudados, para achar o efeito nos dois sistemas. Depois do teste, volte ao anterior |
| `exemplos/desafio-resolvido` | versão 1.1.0 e nenhuma frase em inglês no `Info.plist` |
