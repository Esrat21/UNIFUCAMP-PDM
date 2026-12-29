# Aula 08: O mesmo app nos dois sistemas

Área segura, teclado, sombra e a tela de escrever com o jeito de cada sistema, no Android e no iPhone.

<img src="imagens/and-novo.png" width="240" alt="Novo aviso no Android, com seta de voltar"> <img src="imagens/ios-modal.png" width="240" alt="Novo aviso no iPhone, como folha com botão Cancelar">

As imagens são desenhadas a partir do código do app.

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [Lista de diferenças](lista-de-diferencas.md) | Tabela para preencher em dupla |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |

## Executar

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-08/projeto
npm install
npx expo start
```

**No Android:** leia o QR code com o Expo Go. Se ele disser que o projeto é de outra versão, instale o Expo Go da SDK 58 por [expo.dev/go](https://expo.dev/go).

**No iPhone:** execute `npx expo login` no computador, entre com a mesma conta no Expo Go e leia o QR code com a câmera. O Expo Go da App Store só abre projetos da versão mais recente da Expo.

O navegador não mostra teclado, folha nem a pergunta de descartar. Teste no celular.

## Onde está o código de cada sistema

| Arquivo | O que muda |
|---|---|
| `componentes/Tela.tsx` | como a tela reage ao teclado |
| `estilos/sombra.ts` | `elevation` no Android, `shadow` no iPhone |
| `app/_layout.tsx` | Novo aviso entra como tela ou sobe como folha |
| `componentes/BotaoCancelar.ios.tsx` | só existe no iPhone |

Para conferir se tudo está certo sem abrir o app: `npx tsc --noEmit`.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 7. Copie os arquivos da etapa por cima dos seus, na mesma pasta, em ordem. Cada etapa conta com as anteriores.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-area-segura` | o último botão da lista fica acima da barra de gestos |
| `exemplos/2-teclado` | dá para publicar com o teclado aberto |
| `exemplos/3-sombra` | cartão com sombra nos dois sistemas |
| `exemplos/4-modal` | no iPhone, Novo aviso é uma folha com Cancelar |
| `exemplos/desafio-resolvido` | no iPhone, a pergunta de descartar vem na folha de ações |
