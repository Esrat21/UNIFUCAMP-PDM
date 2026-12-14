# Aula 02 · Primeiro app com React Native

A prática acompanha o app **Avisos do Campus**. Você começa com uma tela de texto, cria um cartão com props e usa `useState` para alternar entre lido e não lido. Os avisos são fictícios e não dependem de API, login ou banco de dados.

## Materiais

- [Roteiro para o Notion](roteiro.md)
- [Apresentação em PowerPoint](apresentacao.pptx)
- [Primeira tela em TypeScript](exemplos/primeira-tela/App.tsx)
- [App final comentado](projeto/App.tsx)

## Execute o projeto

Use uma versão LTS do Node.js compatível com o Expo SDK indicado em `projeto/package.json`. No terminal, entre na pasta `aula-02/projeto` e execute:

```bash
npm ci
npm run web
```

Para rodar no celular, de dentro da mesma pasta execute `npx expo start --go` e use um Expo Go compatível com o SDK do projeto. Se não houver um dispositivo compatível no laboratório, a versão web permite fazer a prática de componentes, props e estado.

Para acompanhar do começo, use o código de [primeira tela](exemplos/primeira-tela/App.tsx) temporariamente em `projeto/App.tsx`. Depois, retome a versão final e siga a atividade no roteiro.

## O que conferir

- O cartão abre com o rótulo **NOVO AVISO**.
- Um toque muda o cartão para **LIDO**. Outro toque volta ao estado anterior.
- Cada cartão tem estado próprio quando você adiciona uma segunda instância de `AvisoCard`.
- Os avisos voltam ao estado inicial ao reiniciar o app, pois esta aula não usa persistência.
