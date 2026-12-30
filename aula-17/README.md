# Aula 17: Testar antes de entregar

Um plano de testes, um app com defeitos para treinar e os primeiros testes automáticos do Avisos do Campus.

<img src="imagens/lista.png" width="240" alt="Lista de avisos do app de treino">

| Arquivo | O que é |
|---|---|
| [App com defeitos](app-com-defeitos) | App de treino, com dez defeitos para achar usando |
| [Plano de testes](materiais/modelo_plano_de_testes.md) | O que testar, em cinco lugares |
| [Relato de defeito](materiais/modelo_relato_de_defeito.md) | Como contar um defeito para outra pessoa repetir |
| [Ficha de teste entre grupos](materiais/ficha_de_teste_entre_grupos.md) | Para testar o app de outro grupo |
| [Slides](https://docs.google.com/presentation/d/1ot_CTszOuoq_T8bO4ltCzvYftrx7Fk2looHdBcDX63Y/edit) | Apresentação da aula, no Google Slides |

## Procurar os defeitos

Ligue o servidor:

```bash
cd aula-17/app-com-defeitos
npm install
node servidor/servidor.mjs
```

Em outro terminal, na mesma pasta, copie `.env.exemplo` para `.env`, troque o endereço pelo que o servidor mostrou e abra o app:

```bash
npx expo start
```

Faça o plano antes, com o `modelo_plano_de_testes.md`, e escreva um relato para cada defeito. Não compare o código com o da aula 16 antes de terminar a caça.

Para testar com o servidor lento:

```bash
ATRASO=3000 node servidor/servidor.mjs          # Linux
$env:ATRASO=3000; node servidor/servidor.mjs    # Windows, PowerShell
```
