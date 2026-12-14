# Aula 01 | Fundamentos de Programação Mobile

**Disciplina:** Programação para Dispositivos Móveis

**Formato:** aula expositiva e teórica. Sem código, configuração de ambiente ou atividades práticas.

## Abertura

> O que acontece entre o toque na tela e a resposta do aplicativo?

Um estudante chega à faculdade e abre o celular para conferir a sala da aula. No lugar de uma lista nova, ele vê o aviso de ontem. O aplicativo está sem conexão? A informação veio de uma cópia local? O aviso novo já foi publicado? Para responder, precisamos entender o que o aparelho, o sistema operacional, o aplicativo e o servidor fazem.

**Ao final da aula, a turma deve conseguir**

- Explicar o que muda quando uma aplicação é usada no celular.
- Identificar o papel de Android e iOS no acesso ao hardware e no ciclo de execução.
- Distinguir desenvolvimento nativo, multiplataforma, web responsiva e PWA.
- Descrever como interface, estado, rede e armazenamento aparecem em um mesmo fluxo.
- Reconhecer como acessibilidade, permissões, segurança e privacidade afetam o funcionamento do app.

**Como usar o roteiro:** cada bloco corresponde a um trecho da apresentação. As ideias em negrito servem para o quadro. O parágrafo depois delas é a fala sugerida.

## Exemplo que acompanha a aula

*Slide 03*

### Um app de avisos acadêmicos

**O mesmo exemplo muda de comportamento conforme a situação**

- **Consultar.** O aluno abre o app para ver se a sala da aula mudou.
- **Receber.** Um aviso urgente pode chegar com o aplicativo fora da tela.
- **Enviar.** Um pedido à secretaria pode incluir uma imagem e ficar aguardando conexão.

No cenário fictício, o aluno quer saber onde terá aula. Pode consultar um aviso já salvo, tentar atualizar a lista ou abrir uma notificação. Também pode escrever para a secretaria. Um toque simples, como abrir um aviso, já permite separar interface, conectividade, armazenamento e permissões.

## O contexto móvel

*Slides 04 a 11*

Defina mobilidade pelo contexto de uso. Compare uma tarefa curta no telefone com a mesma tarefa no desktop e explique o que muda sem alterar o objetivo do usuário.

### O que chamamos de computação móvel

**A pessoa leva consigo o dispositivo que executa o software**

- **Mobilidade.** O aparelho acompanha a pessoa em diferentes lugares.
- **Interação.** Toques e gestos substituem ou complementam mouse e teclado.
- **Contexto.** Aparelho, rede, posição e atenção podem mudar durante o uso.

Um celular continua sendo um computador. O que muda é o ambiente de uso. O aluno pode começar a ler um aviso no Wi-Fi de casa e terminar no celular, caminhando com sinal fraco e olhando a tela por poucos segundos.

### Quais dispositivos entram no cenário

**Smartphones são o foco da disciplina**

- **Smartphone.** Uso pessoal, toque, câmera e conectividade móvel.
- **Tablet.** Área de tela maior e possibilidade de uso com teclado.
- **Vestível.** Interações breves, como consultar um lembrete no relógio.

Computação móvel vai além do smartphone. O tamanho e a posição do aparelho mudam o tipo de tarefa que faz sentido. Ver um lembrete em um relógio é diferente de ler um documento no tablet. Neste curso, o foco será o aplicativo para smartphone.

### Do telefone ao smartphone

**A evolução trouxe novas possibilidades para o software**

- **Telefonia móvel.** Chamadas e mensagens como tarefas centrais.
- **Celulares com apps.** Jogos, calendário e utilitários em ambientes variados.
- **Smartphones.** Plataformas integradas com rede, sensores e ecossistemas de apps.

Essa é uma sequência conceitual, não uma cronologia com datas. O ponto de mudança é que o telefone passou a reunir recursos que os desenvolvedores conseguem combinar. A câmera, por exemplo, deixa de ser uma função isolada e passa a integrar uma tarefa como anexar uma foto.

### Mobile e desktop

**O mesmo serviço pode pedir interfaces diferentes**

- **Desktop.** Em geral, mais área de tela e suporte confortável a tarefas longas.
- **Mobile.** Tela disponível menor e contexto mais sujeito a interrupções.
- **Mesmo objetivo.** A informação principal pode ser a mesma nos dois ambientes.

No sistema acadêmico, o desktop pode ser adequado para comparar horários de várias turmas lado a lado. No celular, a consulta mais frequente talvez seja descobrir em segundos em qual sala você tem aula hoje. É a mesma base de informação, apresentada para necessidades diferentes.

### Atenção e interrupções

**O usuário pode sair no meio da tarefa e voltar depois**

- **Interrupção externa.** Uma ligação tira o foco da tela de edição.
- **Troca intencional.** O aluno abre o calendário e volta ao formulário.
- **Consequência.** O texto em elaboração precisa ter um comportamento previsível.

Se a pessoa saiu por dez segundos, ela normalmente espera encontrar o que digitou. Isso não garante que o processo continuou rodando. A continuidade que o usuário enxerga pode depender de o app guardar e recuperar a informação em vez de confiar só na memória.

### Conectividade variável

**Aparelho conectado e servidor disponível são situações distintas**

- **Rede lenta.** O pedido pode demorar mesmo com sinal.
- **Sem internet.** O app pode mostrar dados que já guardou.
- **Serviço indisponível.** O acesso à internet pode funcionar enquanto o serviço acadêmico falha.

O ícone de Wi-Fi indica uma condição da conexão local. Ele não confirma que a API da faculdade respondeu. No app de avisos, mostramos a lista anterior quando adequada e deixamos claro se a atualização falhou. Se nada foi salvo, a mensagem precisa ser diferente.

### Bateria, memória e armazenamento

**Recursos finitos afetam a experiência do app**

- **Bateria.** Uso contínuo de localização ou de rede pode aumentar o consumo.
- **Memória.** Várias telas, imagens grandes e dados ativos ocupam RAM.
- **Armazenamento.** Arquivos persistem no dispositivo e também ocupam espaço.

É útil separar memória de armazenamento. Se o sistema encerra um processo, os dados que estavam só em memória podem sumir. Um arquivo já salvo continua no aparelho, sujeito às regras de armazenamento. Uma imagem pode ser pequena como arquivo e exigir mais memória ao ser aberta.

### O aparelho faz parte da experiência

**O app se relaciona com componentes físicos e serviços do sistema**

- **Entrada.** Toque, microfone, câmera e sensores geram sinais.
- **Processamento.** O aparelho transforma eventos e dados em decisões.
- **Saída.** A tela, o áudio e a vibração devolvem informações.

Ao tocar em abrir um aviso, a tela detecta o toque. O sistema encaminha o evento, o código do aplicativo decide o que mostrar e a interface apresenta o conteúdo. Nem toda entrada requer internet, e nem toda resposta precisa sair pela tela.

## Android e iOS

*Slides 12 a 18*

Apresente o sistema operacional como intermediário entre o aplicativo e o aparelho. Passe pelas diferenças de plataforma antes de introduzir ferramentas.

### O papel do sistema operacional

**Android e iOS mediam o acesso do aplicativo ao aparelho**

- **Aplicativo.** Define o que apresentar e como reagir às ações.
- **Sistema operacional.** Oferece serviços e administra recursos e execução.
- **Hardware.** Fornece componentes como câmera, tela, memória e sensores.

Pense na câmera do app de avisos. A aplicação pede ao sistema um recurso de captura ou oferece um seletor de fotos. O sistema controla a interação e as regras de acesso, e o hardware produz os dados da imagem. Esse caminho ajuda a entender por que o mesmo recurso pode se comportar de forma diferente em plataformas distintas.

### O ecossistema Android

**O aplicativo encontra uma ampla variedade de aparelhos**

- **Sistema.** A plataforma fornece APIs, ferramentas e convenções.
- **Dispositivos.** Telas, fabricantes, versões e capacidades podem variar.
- **Ambiente nativo.** Kotlin e Android Studio são referências do ecossistema.

Um app Android pode ser usado em um aparelho simples, em um tablet ou em um dobrável. A diversidade aparece no espaço disponível, na versão do sistema e nas capacidades do dispositivo. Compatibilidade é parte do projeto, não uma consequência automática da palavra Android.

### O ecossistema iOS

**Os apps convivem com serviços e padrões da plataforma Apple**

- **Sistema.** iOS é o sistema do iPhone. O iPad usa iPadOS.
- **Ambiente nativo.** Swift e Xcode são referências de desenvolvimento.
- **Padrões de interação.** Componentes e convenções ajudam o usuário a se orientar.

Quando a aula fala em iOS, pense no iPhone. O iPad tem o próprio sistema, ainda que compartilhe tecnologias. No ambiente Apple, algumas convenções de navegação, permissões e interface são diferentes das do Android. A proposta é conhecer essas diferenças, mesmo usando uma ferramenta comum.

### Uma função, dois ecossistemas

**A tarefa pode ser igual nos dois sistemas, mas a integração varia**

- **Objetivo comum.** Escolher uma imagem para anexá-la à solicitação.
- **Android.** O seletor e as regras disponíveis dependem da plataforma e da versão.
- **iOS.** O fluxo segue os componentes e as políticas definidos pela Apple.

O requisito pode ser o mesmo: anexar somente uma imagem escolhida. O aplicativo não precisa necessariamente ter acesso amplo à galeria para isso. Em cada plataforma, um seletor do sistema pode ser uma opção adequada. A forma de integração é uma decisão separada da necessidade do usuário.

### Vocabulário das plataformas

**API, biblioteca, SDK e framework têm papéis diferentes**

- **API.** Contrato para acessar uma funcionalidade ou trocar informações.
- **Biblioteca.** Código reutilizável que o aplicativo seleciona e chama.
- **SDK e framework.** O SDK reúne ferramentas. O framework estrutura parte da aplicação.

API também pode ser uma interface dentro do aparelho, por exemplo para obter localização. A API de um servidor é outro uso do mesmo termo. Um SDK inclui recursos de desenvolvimento para uma plataforma. Um framework oferece estrutura para organizar o app. Não precisamos saber instalar nenhum deles hoje.

### Do código à distribuição

**Ferramentas de desenvolvimento e canais de entrega têm papéis próprios**

- **Ambiente de desenvolvimento.** Reúne edição, execução e depuração.
- **Ambiente de teste.** Dispositivo físico ou simulado para observar o comportamento.
- **Distribuição.** Canais como Google Play e App Store entregam versões aos usuários.

Uma coisa é executar uma versão para desenvolvimento. Outra é empacotar uma versão adequada para distribuição, respeitando o canal e as regras da plataforma. O dispositivo real continua importante para avaliar fatores físicos e condições como rede e bateria.

### Dois sentidos de ciclo de vida

**A palavra ciclo pode apontar para duas coisas diferentes**

- **Produto.** Planejar, desenvolver, testar, distribuir e manter versões.
- **Execução.** O app é iniciado, perde foco, volta ou tem seu processo encerrado.
- **Diferença.** Um ciclo trata da evolução do produto. O outro trata do uso no aparelho.

Uma atualização pode corrigir um problema que ocorre quando o usuário troca de aplicativo. A entrega da correção pertence ao ciclo do produto. Já a troca em si provoca eventos no ciclo de execução. São perspectivas diferentes sobre o mesmo software.

## Abordagens de desenvolvimento

*Slides 19 a 26*

Compare os ambientes de execução antes de nomear React Native e Expo. A mesma ideia de produto pode ser distribuída de diferentes modos.

### Quatro abordagens de desenvolvimento

**Como o aplicativo chega ao usuário?**

- **Nativo.** Desenvolvimento voltado diretamente para uma plataforma.
- **Multiplataforma.** Partes do código são compartilhadas entre plataformas.
- **Web e PWA.** A web roda no ambiente do navegador. Uma PWA adiciona capacidades conforme o suporte.

As quatro categorias são uma classificação didática. PWA continua sendo web. Além disso, existem arquiteturas híbridas e combinações na prática. O critério aqui é o ambiente principal que executa a interface e a forma de integração do app com o dispositivo.

### Aplicativo nativo

**O desenvolvimento usa diretamente as ferramentas da plataforma**

- **Android.** Exemplo de combinação nativa com Kotlin e ferramentas Android.
- **iOS.** Exemplo de combinação nativa com Swift e ferramentas Apple.
- **Contrapartida.** Cobrir as duas plataformas pode exigir mais trabalho específico.

Na abordagem nativa, a equipe usa a linguagem e as APIs do ecossistema diretamente. Isso costuma facilitar o alinhamento com particularidades do sistema. Também pode significar duas implementações de interface. Regras de negócio e serviços ainda podem ser compartilhados de outras maneiras.

### Aplicativo multiplataforma

**Parte da implementação atende mais de um sistema**

- **Código em comum.** Regras, telas ou integrações podem ser reaproveitadas.
- **Código específico.** Algumas experiências precisam de adaptação por plataforma.
- **Validação.** O comportamento precisa ser verificado em cada ambiente.

Compartilhar código pode reduzir duplicação, mas os sistemas continuam sendo distintos. A mesma tela, por exemplo, pode lidar de modo diferente com o botão de voltar ou com uma permissão. O ganho depende de quanto o produto exige da plataforma e de como a equipe mantém o projeto.

### Web responsiva

**A interface se adapta ao tamanho disponível no navegador**

- **Acesso.** O usuário geralmente chega pela URL.
- **Responsividade.** Layout e conteúdo mudam conforme o espaço da janela.
- **Exemplo.** Uma lista de avisos vira uma coluna em telas estreitas.

Responsividade descreve o comportamento do layout. Um site pode ser responsivo e exigir conexão para abrir. Também pode não oferecer instalação. A adaptação ao tamanho de tela e a estratégia para funcionar sem internet são decisões independentes.

### Progressive Web App

**Uma aplicação web pode incorporar capacidades de app**

- **Base.** Continua apoiada nas tecnologias e nas regras da web.
- **Instalação.** Pode ganhar um ícone quando o ambiente oferece suporte.
- **Uso offline.** Depende de implementação e do que o navegador permite.

A sigla PWA ajuda a separar web responsiva de uma experiência web ampliada. O que acontece na prática depende do navegador, do sistema e dos recursos implementados. Ter um ícone não torna todos os fluxos disponíveis offline.

### Abordagens lado a lado

**A escolha muda execução, acesso e integração**

- **Nativo.** APIs diretas da plataforma. Instalação típica por canal do sistema.
- **Multiplataforma.** Código compartilhado. Instalação típica como app do sistema.
- **Web responsiva.** Execução no navegador. Acesso típico por link.
- **PWA.** Base web. Pode oferecer instalação, conforme o ambiente.

Nenhuma opção ganha em todos os cenários. Um mural público com links compartilháveis pode funcionar bem na web. Já um app que depende de integrações específicas precisa validar a disponibilidade desses recursos para o público. A classificação compara abordagens, não qualidade garantida.

### React Native na disciplina

**React Native combina React com componentes de interface nativos**

- **React.** Forma de organizar a interface em componentes e descrever seus estados.
- **JavaScript e TypeScript.** JavaScript é a linguagem. TypeScript adiciona tipagem estática ao código.
- **React Native.** Framework que integra componentes e APIs nativas ao projeto.

A diferença para um site comum aparece na interface. Um componente de texto em React Native pode corresponder a um elemento nativo em Android ou iOS, em vez de ser uma página HTML renderizada no navegador. Dependendo da necessidade, um app ainda pode incorporar conteúdo web em uma tela específica.

### O papel do Expo

**O Expo oferece ferramentas e bibliotecas no ecossistema React Native**

- **React Native.** Base para construir a interface e integrar as plataformas.
- **Expo.** Framework e conjunto de ferramentas para trabalhar com projetos React Native.
- **Projeto da disciplina.** A adoção do Expo ajuda a manter um ponto de partida comum.

Expo não é uma linguagem e não substitui o React Native. Ele organiza um conjunto de ferramentas e bibliotecas. A escolha é didática e não dispensa entender Android, iOS, permissões e distribuição. Hoje basta saber como os nomes se relacionam.

## Interface, arquitetura e dados

*Slides 27 a 34*

Siga o caminho do toque até os dados. Separe o que a interface mostra, o que a lógica decide e onde a informação é consultada ou guardada.

### A interface que o aluno vê

**Uma tela é composta de elementos com responsabilidades próprias**

- **Tela.** Reúne informações e ações ligadas a uma tarefa.
- **Componente.** Unidade reutilizável, como o item que representa um aviso.
- **Interação.** Toques e gestos podem disparar eventos.

A lista de avisos é uma tela. Cada entrada da lista pode ter um componente de resumo. A diferença importa porque o mesmo item pode aparecer em outra tela, sem repetir toda a lógica visual. Já navegar para o detalhe é responsabilidade de um fluxo maior.

### Estado, evento e interface

**A interface muda quando o estado relevante muda**

- **Evento.** O aluno toca em atualizar a lista.
- **Estado.** O app registra que aguarda uma resposta.
- **Interface.** A tela mostra carregamento até haver resposta ou falha.

Estado é a informação atual que influencia o que aparece ou o que o app faz. Uma lista em memória e o indicador de carregamento são exemplos. A resposta do servidor também é um evento. Em seguida, o estado muda de carregando para sucesso ou falha.

### Um modelo simples de arquitetura

**Interface, lógica e dados respondem a perguntas diferentes**

- **Interface.** O que a pessoa vê e consegue fazer?
- **Lógica.** Quais regras orientam o comportamento?
- **Dados.** Onde as informações são obtidas ou guardadas?

Na atualização de avisos, a interface recebe o toque e dá retorno. A lógica decide se já existe uma atualização em andamento e como tratar a resposta. A camada de dados consulta a fonte local ou remota. Essa separação é conceitual e não prescreve uma estrutura de pastas.

### Cliente, API e servidor

**Quando precisa de dados remotos, o app atua como cliente**

- **Cliente.** O aplicativo solicita os avisos da turma.
- **API.** Define o pedido que pode ser feito e o formato esperado.
- **Servidor.** Processa a solicitação, aplica regras e devolve uma resposta.

Para o usuário, basta abrir a lista. Por trás, o app pode enviar uma solicitação identificando a turma. O servidor verifica as regras de acesso e devolve os avisos permitidos. A API é o contrato de comunicação, não o banco de dados nem o nome do computador onde tudo roda.

### Memória, cache e persistência

**Os dados podem ter expectativas diferentes de duração**

- **Estado em memória.** Exemplo de filtro que vale enquanto a tela está ativa.
- **Cache.** Cópia reutilizável de avisos para reduzir espera ou permitir leitura offline.
- **Persistência intencional.** Rascunho salvo para ser recuperado após fechar e reabrir o app.

Cache descreve o propósito de uma cópia, não seu suporte físico. Ele pode estar em memória ou sobreviver ao fechamento do app. Persistir um rascunho é uma decisão de produto com expectativa de recuperação. Um cache pode perder validade e ser descartado.

### Três formas usuais de guardar dados

**A estrutura da informação orienta a escolha**

- **Chave e valor.** Preferências simples, como o tema escolhido.
- **Arquivo.** Documento ou imagem que o usuário precisa manter.
- **Banco local.** Conjunto estruturado de registros, como avisos por turma.

Nenhuma dessas formas é, por si só, sinônimo de armazenamento seguro. A escolha para a lista de avisos pode ser diferente da escolha para uma credencial. Também é importante decidir o que o app pode descartar e quais dados precisam continuar disponíveis.

### Leitura offline e sincronização

**O app pode consultar o que guardou e atualizar quando houver conexão**

- **Leitura local.** A pessoa consulta os avisos salvos.
- **Sincronização.** O app troca dados com a fonte remota quando possível.
- **Conflito.** Mudanças feitas em mais de um lugar exigem uma regra de resolução.

Imagine duas alterações no mesmo rascunho em dispositivos diferentes. Só restabelecer a rede não decide qual versão usar. Para avisos publicados pela secretaria, o servidor pode ser a fonte oficial. Para rascunhos editáveis em mais de um aparelho, a política precisa ser definida de acordo com o produto.

### O que a tela comunica quando a rede falha

**Falhas diferentes pedem mensagens diferentes**

- **Sem conexão.** A lista salva aparece com a data da última atualização.
- **Aguardando envio.** O rascunho permanece registrado como pendente.
- **Servidor confirmou.** O app pode mostrar que o pedido foi recebido.

Em envio, há diferença entre salvar no dispositivo e concluir no servidor. A mensagem “enviado” deve representar a confirmação prometida pela experiência. Se a conexão cair na hora da resposta, o servidor pode até ter recebido. O app precisa de mecanismos para confirmar antes de mostrar um estado definitivo.

## Ciclo de vida e recursos

*Slides 35 a 41*

Mostre que sair da tela muda as condições de execução. Depois associe recursos do dispositivo a permissões, consumo e experiência de uso.

### O ciclo de vida muda durante o uso

**Abrir, sair e voltar são eventos esperados**

- **Em primeiro plano.** A interface está em uso ou em condição de interação.
- **Em segundo plano.** O usuário saiu da interface e o sistema impõe limites.
- **Retorno.** O app pode retomar a execução ou recompor a experiência.

Esses são nomes didáticos. Android e iOS têm modelos próprios e estados mais específicos. Ao sair para atender uma ligação, a tela anterior deixa de ter o mesmo foco. O erro de projeto seria assumir que tudo permanecerá ativo como antes.

### Segundo plano tem limites

**O sistema controla quanto trabalho pode continuar sem a tela**

- **Restrições.** Plataforma, versão e tipo de tarefa influenciam a execução.
- **Exceções.** Música e outras funções elegíveis podem usar mecanismos próprios.
- **Consequência.** Uma sincronização pode ficar pendente até uma ocasião adequada.

É natural imaginar que minimizar o app só esconde a tela. No celular, isso muda as condições para execução. Cada sistema oferece mecanismos e limites para certas tarefas. Um app acadêmico deve diferenciar tentativa de envio, adiamento e envio confirmado.

### Retomada e preservação da tarefa

**Dados importantes podem precisar sobreviver ao processo**

- **Situação.** O aluno alterna para outro app com um texto pela metade.
- **Risco.** O sistema pode encerrar o processo enquanto ele está fora.
- **Continuidade.** Um rascunho salvo pode ser recuperado na volta.

Um indicador de carregamento, uma posição de rolagem e o texto de uma solicitação têm importância diferente. Preservar tudo tem custo. O projeto decide quais dados a pessoa espera encontrar quando volta e por quanto tempo faz sentido guardá-los.

### Recursos do dispositivo

**O app consulta as possibilidades que a plataforma oferece**

- **Câmera e microfone.** Capturam imagem e som para uma função declarada.
- **Localização e movimento.** Fornecem contexto, quando necessários ao produto.
- **Vibração e áudio.** Também podem funcionar como sinais de retorno.

A disponibilidade depende de hardware, regras do sistema e permissões quando aplicáveis. Localização merece uma distinção: é um serviço que pode reunir vários sinais, não simplesmente outro nome para GPS. O app de avisos pode funcionar bem sem saber onde o aluno está.

### Permissões solicitadas no contexto

**O pedido faz mais sentido quando o usuário reconhece a função**

- **Momento.** A captura começa quando a pessoa escolhe tirar uma foto.
- **Escolha.** O usuário pode negar o acesso solicitado.
- **Alternativa.** O app pode manter a solicitação sem anexo ou oferecer outra forma de anexar.

Não faz sentido pedir câmera ao abrir a lista de avisos. Quando o aluno toca em tirar foto, ele entende a relação entre acesso e tarefa. Se negar, as funções que não dependem da câmera devem continuar, quando possível. Dependendo da integração, um seletor do sistema já atende sem acesso amplo.

### Multimídia tem custo

**Imagem, áudio e vídeo pesam no aparelho e na rede**

- **Captura.** A qualidade escolhida altera o volume de dados.
- **Prévia.** A pessoa pode conferir o anexo antes do envio.
- **Transferência.** Tamanho e conexão afetam espera, armazenamento e consumo.

Uma foto para comprovar um documento não precisa necessariamente ter a maior resolução do aparelho. O ganho de qualidade precisa ser avaliado contra custo de rede, tempo de envio e legibilidade. Mesmo quando a captura funciona sem rede, enviar a imagem ainda é uma operação diferente.

### Notificações locais e push

**O aviso pode ser gerado no aparelho ou chegar de um serviço remoto**

- **Local.** O dispositivo pode agendar um lembrete já conhecido.
- **Push.** Uma infraestrutura de notificação entrega um evento remoto.
- **Abertura.** O toque pode levar à tela do aviso correspondente.

Um lembrete de prazo já conhecido pode ser agendado no aparelho. Uma mudança de sala ocorrida depois pode ser comunicada por um serviço remoto. A notificação não garante entrega imediata e não deve carregar mais informação do que precisa mostrar em uma tela bloqueada.

## Experiência e acessibilidade

*Slides 42 a 47*

Diferencie aparência e experiência completa. Explique como navegação, retorno de ações e acessibilidade ajudam a fazer a mesma tarefa em situações distintas.

### UI e UX

**A interface é parte da experiência de uso**

- **UI.** Elementos visíveis, como texto, botões e navegação.
- **UX.** O que a pessoa percebe ao realizar a tarefa de ponta a ponta.
- **Exemplo.** Um botão claro ajuda. Recuperar uma solicitação em caso de falha também.

Um app pode ser bonito e frustrante se não disser se o pedido foi recebido. O problema não está apenas na aparência da tela. A experiência inclui a resposta da rede, a clareza da mensagem e a facilidade de retomar a tarefa.

### Toque, áreas de ação e retorno

**No celular, é preciso acertar o alvo e entender o que ocorreu**

- **Área de toque.** Controles devem ter área suficiente e separação.
- **Rótulo.** O texto ou nome acessível descreve a ação.
- **Retorno.** O app sinaliza que recebeu o toque e o que está fazendo.

O ícone visível pode ser pequeno, mas a área que recebe toque também precisa ser considerada. Se a pessoa tocar duas vezes porque nada mudou, a interface falhou em dar retorno. Feedback não precisa depender só de cor, som ou vibração.

### Navegação entre telas

**Cada padrão organiza um tipo de movimento**

- **Pilha.** Abrir o detalhe de um aviso e depois voltar à lista.
- **Abas.** Alternar entre áreas principais, como Avisos e Horários.
- **Modal.** Apresentar uma ação transitória, como confirmar o descarte de um rascunho.

Navegação é o conjunto de caminhos da aplicação. O aluno deve conseguir prever como voltou e onde está. Um modal não precisa virar o padrão para entrar em telas principais. As convenções específicas de voltar podem variar entre plataformas.

### Layout adaptável

**O espaço da janela pode mudar sem o conteúdo mudar**

- **Telas.** Um mesmo produto pode usar uma coluna ou duas.
- **Orientação.** Girar o aparelho pode alterar a região útil.
- **Tipografia.** O texto maior pode exigir quebra de linha e nova disposição.

Pense na lista de avisos. Em uma janela estreita, a lista leva a outra tela para detalhes. Em uma janela ampla, ela pode conviver com os detalhes ao lado. Ao aumentar a fonte, a interface precisa continuar legível e permitir chegar às ações.

### Acessibilidade no mobile

**Pessoas têm formas diferentes de perceber e operar a tela**

- **Leitores de tela.** Precisam de rótulos e ordem de leitura coerente.
- **Texto e contraste.** Devem permitir leitura em diferentes condições.
- **Sinais redundantes.** Um estado importante precisa de algo além da cor.

Um botão com apenas um desenho de clipe deve ter um nome que o leitor de tela consiga anunciar, como “Anexar arquivo”. Um aviso com erro não deveria depender de uma borda vermelha. O problema precisa aparecer também em texto e estar associado ao elemento relevante.

### Estados visíveis da interface

**Uma lista precisa comunicar mais do que “tem dados”**

- **Carregando.** A consulta está em andamento.
- **Vazio.** A consulta funcionou, mas não encontrou avisos.
- **Erro.** A consulta falhou. Quando possível, o app oferece recuperação.

Uma lista vazia pode parecer exatamente igual a uma lista que falhou se as duas mostrarem uma tela em branco. O texto muda a interpretação. Existe ainda o estado de sucesso com dados, e os dados anteriores podem continuar disponíveis durante uma tentativa de atualização.

## Segurança e privacidade

*Slides 48 a 52*

Separe quem é o usuário, o que ele pode fazer e quais dados o app realmente precisa. Use o perfil de aluno e o da secretaria para dar concretude.

### Segurança e privacidade

**Proteger os dados e decidir quais recolher são decisões distintas**

- **Segurança.** Restringe acesso, protege dados e reduz alterações indevidas.
- **Privacidade.** Trata de finalidade, necessidade e uso das informações.
- **Exemplo.** Um mural acadêmico pode exigir login e dispensar a localização.

Um sistema seguro pode coletar mais dados do que precisa. Por isso, privacidade também exige justificar cada coleta. Para avisos por turma, identificar o aluno e sua turma pode ser necessário. Saber sua localização em tempo real provavelmente não é, nesse cenário.

### Autenticação e autorização

**Identificar o usuário e permitir uma ação são passos diferentes**

- **Autenticação.** Confirma com qual identidade a pessoa está acessando.
- **Autorização.** Define o que essa identidade pode consultar ou publicar.
- **Exemplo.** Aluno lê os avisos da turma. A secretaria pode publicar.

Ocultar um botão é uma decisão da interface. A API ainda precisa validar a permissão quando recebe uma solicitação de publicação. Assim, a regra de negócio não depende só do que o aplicativo escolheu mostrar.

### Isolamento e armazenamento sensível

**O aparelho oferece proteções que a aplicação precisa usar corretamente**

- **Isolamento.** O sistema separa, por padrão, áreas e processos entre apps.
- **Armazenamento seguro.** Credenciais exigem mecanismos apropriados da plataforma.
- **Comunicação.** Proteção no transporte e no armazenamento tratam de riscos distintos.

O isolamento entre apps reduz o acesso direto a dados de outros aplicativos, mas não protege contra todos os erros do próprio app. Guardar uma credencial como preferência comum ou escrevê-la em registros de depuração pode expô-la. Para o curso, o ponto é separar dados comuns, informações sensíveis e os canais por onde circulam.

### Menos dados, responsabilidades mais claras

**O projeto deve justificar o que coleta e por quanto tempo**

- **Minimização.** Usar apenas a informação necessária à tarefa.
- **Finalidade.** Explicar por que o recurso ou o dado foi solicitado.
- **Retenção.** Definir o que permanece salvo e o que pode ser descartado.

Se uma foto é necessária para um atendimento, isso não autoriza usar todas as fotos da galeria nem manter o anexo indefinidamente. Também é diferente pedir uma permissão do sistema e explicar em que contexto o conteúdo será usado. São decisões complementares do projeto.

### Qualidade fora da situação ideal

**O comportamento precisa fazer sentido fora da situação ideal**

- **Compatibilidade.** Modelos, tamanhos de janela e versões diferentes.
- **Resiliência.** Conexão instável, retorno do segundo plano e permissão negada.
- **Identidades.** Cada perfil consegue acessar somente o que deve.

Apresente esses cenários como propriedades de qualidade, não como exercícios. Um teste feliz confirma que o aviso abre com rede estável. A análise de qualidade também considera rede lenta, app retomado e texto grande, porque é nesses casos que o modelo mental ajuda a localizar o problema.

## Síntese e continuidade

*Slides 53 a 56*

Retome o caso inteiro e conecte cada parte aos temas previstos na ementa. Feche com a ideia de que o comportamento do app depende da plataforma e do contexto.

### O caso completo do aviso acadêmico

**O estado do serviço aparece na experiência do aluno**

- **Lista.** A tela começa pelos avisos que já tem disponíveis.
- **Atualização.** A API consulta o servidor, que responde se estiver acessível.
- **Aviso novo.** Uma notificação pode levar à tela de detalhes.
- **Solicitação.** Um rascunho salvo pode esperar confirmação de envio.

Feche o caso voltando à mudança de sala. O app pode abrir com informação antiga, solicitar atualização, receber o aviso e indicar se a lista é recente. Se o aluno enviar uma mensagem à secretaria, guardar o rascunho e confirmar o envio são ações distintas. A experiência resulta da cooperação entre interface, dados, sistema e rede.

### O que estudaremos ao longo da disciplina

**Os fundamentos reaparecem em cada parte da ementa**

- **Plataformas.** Fundamentos Android e desenvolvimento para iOS.
- **Recursos e dados.** Persistência local, consulta remota e multimídia.
- **Qualidade e evolução.** Segurança, privacidade e tendências de desenvolvimento móvel.

Hoje conhecemos o vocabulário em nível conceitual. Vamos reencontrá-lo nas próximas aulas ao tratar das plataformas e dos dados com mais profundidade. React Native e Expo serão referências do percurso, sem transformar os conceitos da disciplina em particularidades de uma ferramenta.

### Tendências para acompanhar

**Novas capacidades aumentam as decisões que o app precisa tomar**

- **IA no dispositivo.** Parte do processamento pode ocorrer localmente, com custo de bateria e memória.
- **Formatos de tela.** Dobráveis e tablets ampliam as possibilidades de layout.
- **Computação distribuída.** A tarefa pode atravessar celular, relógio e serviços remotos.

Esses pontos são temas de estudo, sem previsão de mercado nem promessa de suporte universal. Se uma função de IA roda no aparelho, por exemplo, ela pode depender menos da rede para aquela etapa, mas continua limitada pelos recursos locais. O modo de uso muda e os fundamentos seguem úteis.

### Síntese da aula

**Um app móvel depende do dispositivo e do contexto de uso**

- **Plataforma.** Medeia hardware, execução e permissões.
- **Aplicativo.** Apresenta a tarefa, organiza estado e decide como tratar os dados.
- **Contexto.** Rede, atenção, uso em segundo plano e necessidades de acesso variam.

Se a turma levar uma ideia, é esta: o toque é apenas a parte visível. Para explicar o que acontece depois, pense em quem recebeu o evento, onde a informação está e o que muda se a pessoa ficar sem internet ou mudar de aplicativo. Esse modelo serve ao Android, ao iOS e a outras formas de entregar a mesma tarefa.

## Referências

**Bibliografia básica da ementa**

- OLIVEIRA, Diego Bittencourt de et al. *Desenvolvimento para dispositivos móveis*. Volume 1. Porto Alegre, SAGAH, 2019.
- OLIVEIRA, Cláudio Luís Vieira e ZANETTI, Humberto Augusto Piovesana. *JavaScript descomplicado*. São Paulo, Érica, 2020.
- ALVES, W. P. *HTML & CSS*. São Paulo, Saraiva, 2021.

**Documentação de apoio**

- [Ementa revisada de Programação para Dispositivos Móveis](https://chatgpt.com/library?file_id=libfile_ff6a68efb6b88191a5a25b3519e238b0&account_id=personal)
- [Android Developers, Application fundamentals](https://developer.android.com/guide/components/fundamentals)
- [Android Developers, The activity lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle)
- [Apple Human Interface Guidelines, Designing for iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios)
- [Apple Developer, Managing your app’s life cycle](https://developer.apple.com/documentation/uikit/managing-your-app-s-life-cycle)
- [Android Developers, Make your app fold aware](https://developer.android.com/develop/adaptive-apps/guides/foldables/make-your-app-fold-aware)
- [React Native, Core Components and Native Components](https://reactnative.dev/docs/intro-react-native-components)
- [Expo, Core concepts](https://docs.expo.dev/core-concepts/)
- [MDN, Progressive web applications](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_web_apps)
- [Android Developers, Build an offline-first app](https://developer.android.com/topic/architecture/data-layer/offline-first)
- [Android Developers, Request runtime permissions](https://developer.android.com/training/permissions/requesting)
- [Apple Human Interface Guidelines, VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover)
- [Apple Developer, Scheduling a notification locally from your app](https://developer.apple.com/documentation/usernotifications/scheduling-a-notification-locally-from-your-app)
- [Apple Developer, Sending notification requests to APNs](https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns)
- [OWASP, Mobile Application Security Verification Standard](https://mas.owasp.org/MASVS/)
- [Android Developers, Meet Android Studio](https://developer.android.com/studio/intro)
- [Apple Developer, Xcode](https://developer.apple.com/xcode/)
- [Apple Developer, iPadOS](https://developer.apple.com/ipados/)
