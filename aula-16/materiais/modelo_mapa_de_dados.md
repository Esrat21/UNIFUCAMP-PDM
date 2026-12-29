# Mapa de dados do app

**App e grupo:**

Uma linha para cada dado que o app guarda ou pede. Coluna vazia é decisão que ninguém tomou. Se não houver resposta para "para quê", o dado sai do app. Este modelo é orientação de aula, e não parecer jurídico.

| Dado (P pessoal, S sensível) | Para quê | Onde fica | Quem vê | Até quando | Como a pessoa apaga | Permissão |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |

**O que tiramos do app, e por quê:**

**Em que tela a pessoa vê o que é dela e apaga:**

**O que o botão de apagar não alcança, e como avisamos:**

## Exemplo: Avisos do Campus

| Dado | Para quê | Onde fica | Quem vê | Até quando | Como a pessoa apaga | Permissão |
|---|---|---|---|---|---|---|
| Título, local e mensagem (P, pode ser S) | avisar o campus | banco dos aparelhos e servidor | todos | 30 dias | Apagar aviso ou Meus dados | nenhuma |
| Categoria e data | separar os assuntos e contar o prazo | os mesmos lugares | todos | 30 dias | junto com o aviso | nenhuma |
| Foto (P se aparece alguém) | mostrar o que o aviso descreve | pasta `fotos` deste aparelho | quem usa o aparelho | enquanto o aviso existir | Apagar aviso ou Meus dados | câmera, só em Tirar foto |
| Recado de voz (P) | contar o aviso com a voz | pasta `voz` deste aparelho | quem usa o aparelho | enquanto o aviso existir | Apagar aviso ou Meus dados | microfone, só ao gravar |
| Marca de lido (P) | separar o novo do antigo | banco deste aparelho | quem usa o aparelho | enquanto o aviso existir | Meus dados | nenhuma |

**O que tiramos:** a localização. Servia para preencher o local, ia para todos com precisão de 11 metros, e "Cantina, 20h" diz melhor onde é.

**Tela:** Meus dados, no fim da lista de avisos.

**O que o botão não alcança:** o celular de quem já recebeu o aviso, até a próxima atualização, e capturas de tela.
