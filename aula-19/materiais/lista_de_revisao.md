# Lista de revisão: aulas 11 a 19

São 24 questões para estudar. Elas foram escritas para esta revisão e não são da avaliação. Responda primeiro sem consultar, marque o que travou e volte à aula indicada.

O app das questões é o **Achados e Perdidos**, inventado para esta lista. Quem acha um objeto registra o nome, o lugar e uma foto. Quem perdeu procura na lista e combina a devolução.

## Banco no aparelho (aula 11)

Use esta tabela, `itens`:

| id | nome | devolvido | achado_em |
|---|---|---|---|
| 1 | chave | 0 | 10 |
| 2 | casaco | 1 | 20 |
| 3 | garrafa | 0 | 30 |
| 4 | guarda-chuva | 0 | 25 |

1. O que a consulta mostra, e em que ordem?

   ```sql
   SELECT nome FROM itens WHERE devolvido = 0 ORDER BY achado_em DESC;
   ```

2. Alguém executou `UPDATE itens SET devolvido = 1;` para marcar a garrafa. Quantas linhas mudaram? Escreva o comando certo.
3. A busca foi escrita assim. O que acontece se a pessoa digitar `copo d'água`? Reescreva.

   ```ts
   db.getAllAsync(`SELECT * FROM itens WHERE nome LIKE '%${busca}%'`)
   ```

4. A versão nova do app precisa da coluna `cor`. Quem já tem o app instalado tem dados guardados. O que o app faz ao abrir, e por que não basta mudar o `CREATE TABLE`?

## Rede e uso sem conexão (aula 12)

5. Um item espera na fila. Diga se o app tenta de novo, desiste ou marca como enviado: (a) não houve resposta; (b) resposta 400; (c) resposta 500; (d) resposta 200.
6. O envio usa `PUT /itens/ID`, com o id criado no celular. A resposta se perdeu no caminho, e o app mandou outra vez. Quantos itens existem no servidor? E se fosse um `POST` em que o servidor cria o id?
7. A tela mostra "Atualizado às 14:10", mas o servidor está desligado desde as 14:00. Que erro de código costuma causar isso?

## Foto, áudio e vídeo (aulas 13 e 14)

Considere 4 bytes por pixel na memória e 1 MB como um milhão de bytes.

8. Uma foto tem 4000 × 2000 pixels. O app reduz a largura para 1000. Qual é a nova altura? Quanta memória ela ocupava e quanto ocupa agora?
9. A câmera devolve o endereço de um arquivo temporário. O que o app faz antes de gravar no banco, e o que vai para a coluna `foto`?
10. O item foi apagado do banco. O que pode ter sobrado no aparelho? Quem devia ter tirado?
11. A pessoa negou a câmera duas vezes, e o sistema não pergunta mais. O que a tela precisa ter?
12. Durante a gravação de um recado, chega uma ligação. Cite duas coisas que o app precisa cuidar.
13. Dê dois exemplos de pessoas que usam legenda sem ter deficiência auditiva.

## Segurança (aula 15)

14. Ana está com a conta aberta e pede `GET /itens/41/contato`. O item é do Bruno, e o servidor devolve o telefone dele. Falhou a autenticação ou a autorização? Que código seria o certo?
15. Um colega esconde o botão Ver contato para quem não é dono e diz que resolveu. Explique em duas frases por que não.
16. Onde guardar, no aparelho: (a) a escolha de ordenar por data; (b) a lista de itens; (c) o token de quem entrou; (d) a senha?
17. O app tem `EXPO_PUBLIC_CHAVE=...` no `.env`, e o arquivo não vai para o repositório. A chave está protegida?
18. Diga uma coisa que o `https` resolve e uma que não resolve.

## Privacidade (aula 16)

19. O cadastro pede CPF, localização o tempo todo, foto do objeto e telefone. Para cada um, diga se fica ou sai, e por quê.
20. O item foi devolvido. O que fazer com o telefone de quem achou? Proponha um prazo.
21. A pessoa tocou em Apagar meus dados sem conexão. O que o app apaga agora e o que precisa esperar? O que a tela diz?

## Tendências (aula 19)

22. O app vai sugerir o nome do objeto a partir da foto, com um modelo que roda no aparelho. O que acontece em um celular sem o modelo? E quando a sugestão está errada?
23. Em uma tela larga, a lista ocupa duas colunas. Por que decidir pela largura da janela, e não pelo modelo do aparelho?

## Completar um app

24. Complete as quatro lacunas. Depois explique por que a terceira fica dentro do `try`.

   ```tsx
   async function salvar() {
     const erros = validar({ nome, local })
     if (Object.keys(erros).length > 0) return setErros(erros)
     try {
       await db.runAsync(
         'INSERT INTO itens (nome, local) VALUES (__1__)', [__2__])
       __3__
     } catch {
       __4__
     }
   }
   ```

## Depois de responder

Refaça no computador as questões 1 a 3, com o laboratório da aula 11. Para a 24, crie a tela em uma cópia do projeto da aula 16, com a tabela `itens`, e provoque a falha: escreva o nome da tabela errado de propósito e veja o que a tela mostra.
