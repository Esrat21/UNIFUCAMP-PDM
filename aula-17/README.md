# Aula 17: Testar antes de entregar

Um plano de testes, um app com defeitos para treinar e os primeiros testes automáticos do Avisos do Campus.

| Arquivo | O que é |
|---|---|
| [app-com-defeitos](app-com-defeitos) | App de treino, com dez defeitos para achar usando |
| [materiais](materiais) | Modelos do plano de testes, do relato, da ficha entre grupos e do relatório do trabalho |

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

## Depois da aula

Os slides, as respostas, o Avisos do Campus com testes e os exemplos de cada passo entram nesta pasta.
