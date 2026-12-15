export type RuleChapterIcon =
  | 'compass'
  | 'list-checks'
  | 'shield'
  | 'footprints'
  | 'dices'
  | 'swords'
  | 'zap'
  | 'heart-pulse'
  | 'flame'
  | 'backpack'
  | 'crown'
  | 'flask';

export type RuleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'steps'; items: { title?: string; text: string }[] }
  | {
      type: 'callout';
      tone: 'warning' | 'tip' | 'rule';
      title: string;
      text: string;
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
    };

export interface RuleSubsection {
  id: string;
  title: string;
  badge?: string;
  blocks: RuleBlock[];
}

export interface RuleChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: RuleChapterIcon;
  accent?: 'default' | 'crimson' | 'purple';
  subsections: RuleSubsection[];
}

/**
 * Texto suporta marcações inline leves:
 * - **negrito**
 * - {{icon:id}} -> renderiza o ícone oficial correspondente de ICON_MAP (ex: {{icon:attr_health}})
 */
export const QUICK_REFERENCE_CARDS: {
  title: string;
  icon: RuleChapterIcon;
  items: string[];
}[] = [
  {
    title: 'Ordem do Seu Turno',
    icon: 'shield',
    items: [
      'Em qualquer ordem (nenhuma é obrigatória): **Mover-se**, **1 Ação Heroica** {{icon:action_any}} e **quantas Ações Livres** {{icon:free_action}} quiser.',
      '**Atenção:** realizar uma Ação Heroica **encerra** o seu movimento do turno.',
      '**Fim do Turno (obrigatório):** desça a Tocha {{icon:torch_down}} 1 espaço e resolva o espaço onde ela parar.',
    ],
  },
  {
    title: 'Condições de Derrota',
    icon: 'flame',
    items: [
      'Precisar colocar um **5º Goblin** quando já existem 4 Goblins no Calabouço.',
      'A Tocha chegar ao espaço de **Caveira** {{icon:dungeon_skull}} no final da trilha.',
      'Não haver mais corredores abertos para explorar e a **Porta do Covil** não ter sido revelada.',
    ],
  },
  {
    title: 'Ativação de Inimigos',
    icon: 'swords',
    items: [
      '**1º Goblins** (na ordem de 1 a 4): resolvem *Mover OU Atacar* (ou *Mover E Atacar*).',
      '**2º Lacaios** (da esquerda para a direita) no Ato 1 ou o **Chefe** no Ato 2: *Mover E Atacar*.',
      '**Regra crítica:** {{icon:attr_defense}} **Defesa e habilidades NÃO bloqueiam** dano de Ação de Inimigo! Inconscientes são ignorados.',
    ],
  },
  {
    title: 'Limites no Tabuleiro',
    icon: 'backpack',
    items: [
      '{{icon:equip_hand}} **Mãos:** máx. **2** (cobrem habilidades da base do Herói).',
      '{{icon:equip_garb}} **Traje:** máx. **1** • {{icon:equip_trinket}} **Acessórios:** máx. **2**.',
      '{{icon:equip_spell}} **Feitiços / Poções:** máx. **2** no total (Poções ocupam espaço de Feitiço).',
      '**Perícias:** sempre entre **1 e 3 dados** (nunca menos de 1, nunca mais de 3).',
    ],
  },
];

export const RULES_CHAPTERS: RuleChapter[] = [
  {
    id: 'visao-geral',
    number: '01',
    title: 'Visão Geral, Vitória e Derrota',
    shortTitle: 'Visão Geral',
    subtitle: 'Objetivo do jogo, os 2 Atos, ordem dos turnos e condições de fim de partida',
    icon: 'compass',
    subsections: [
      {
        id: 'dois-atos',
        title: 'Estrutura Cooperativa em 2 Atos',
        blocks: [
          {
            type: 'paragraph',
            text: '**Tiny Epic Dungeons** é um jogo totalmente cooperativo em que os jogadores correm contra o tempo, guiados pela luz de uma **Tocha** que diminui a cada turno. A ordem dos turnos segue sempre o **sentido horário**.',
          },
          {
            type: 'bullets',
            items: [
              '**Ato 1 — Exploração do Calabouço:** explorem as salas, enfrentem Goblins, desativem armadilhas, equipem Espólios/Feitiços e derrotem **todos os Lacaios** (1 por Herói) para destrancar a **Porta do Covil**.',
              '**Ato 2 — O Confronto Final:** entrem no **Covil do Chefe**, atraiam o Chefe para os **Altares** do calabouço para quebrar suas proteções e reduzam todos os seus marcadores de Vida a zero.',
            ],
          },
        ],
      },
      {
        id: 'vitoria-derrota',
        title: 'Condições de Vitória e Derrota',
        blocks: [
          {
            type: 'callout',
            tone: 'tip',
            title: 'Como Vencer',
            text: 'Todos os jogadores vencem juntos assim que reduzirem **todos os Marcadores de Vida do Chefe a 0** no Ato 2.',
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Os 3 Modos de Perder Imediatamente',
            text: '1) Precisar colocar um **5º Goblin** quando já há 4 no Calabouço. 2) A Tocha atingir a **Caveira** {{icon:dungeon_skull}} no final da trilha (no Ato 1 ou Ato 2). 3) Não restarem corredores abertos para explorar e a **Porta do Covil** ainda não tiver sido revelada.',
          },
        ],
      },
      {
        id: 'componentes-solo',
        title: 'Modo Solo (1 Jogador)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Para jogar sozinho, controle **pelo menos 2 Heróis** (você também pode controlar 3 ou 4 Heróis se quiser). Controle os atributos, equipamentos e posição de cada Herói separadamente. Independentemente da quantidade de pessoas na mesa, **o número de Heróis em jogo sempre define o número de jogadores** para toda a preparação.',
          },
        ],
      },
    ],
  },

  {
    id: 'preparacao',
    number: '02',
    title: 'Preparação da Partida (Setup)',
    shortTitle: 'Preparação',
    subtitle: 'Montagem do Baralho de Calabouço (A/B/C), tabuleiro e preparo dos Heróis',
    icon: 'list-checks',
    subsections: [
      {
        id: 'baralho-calabouco',
        title: '1. Montar o Baralho de Calabouço (A, B e C)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Separe as Cartas de Calabouço por símbolo: **Entrada**, **Sala**, **Encontro com Lacaio** e **Porta do Covil**, embaralhando cada pilha separadamente. Monte os 3 montes conforme o número de Heróis:',
          },
          {
            type: 'table',
            headers: ['Monte', '2 Heróis', '3 Heróis', '4 Heróis'],
            rows: [
              ['**Baralho A (Topo)**', '9 Salas', '7 Salas', '5 Salas'],
              [
                '**Baralho B (Meio)**',
                '2 Encontros + 6 Salas (embaralhados)',
                '3 Encontros + 9 Salas (embaralhados)',
                '4 Encontros + 12 Salas (embaralhados)',
              ],
              [
                '**Baralho C (Fundo)**',
                '3 Salas + Porta do Covil (embaralhados)',
                '3 Salas + Porta do Covil (embaralhados)',
                '3 Salas + Porta do Covil (embaralhados)',
              ],
            ],
          },
          {
            type: 'bullets',
            items: [
              'Empilhe virados para baixo: **Baralho C no fundo**, **Baralho B no meio** e **Baralho A no topo**.',
              'Devolva para a caixa todas as cartas de Sala e Encontro não utilizadas.',
              '*(Se estiver usando a expansão **Potions & Perils**, veja o capítulo 12 para incluir o Laboratório de Alquimia no topo do Baralho B.)*',
            ],
          },
        ],
      },
      {
        id: 'mesa-e-herois',
        title: '2. Preparar a Mesa, Inimigos e Heróis',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Entrada e Matriz 7×7',
                text: 'Coloque a **Carta de Entrada** virada para cima no centro da mesa (deixe espaço para uma grade de **7×7 cartas**). Compre **4 cartas do topo** do Baralho de Calabouço e coloque-as viradas para baixo nos 4 lados da Entrada.',
              },
              {
                title: 'Marcadores de Altar',
                text: 'Coloque **1 Marcador de Altar** na Entrada. Separe mais Marcadores de Altar em quantidade igual ao **número de Heróis** (devolva os extras para a caixa).',
              },
              {
                title: 'Tabuleiro de Tocha (Ato 1)',
                text: 'Posicione o Tabuleiro de Tocha com o lado **Ato 1** para cima fora da matriz e coloque o Marcador de Tocha no número igual ao de Heróis (**2**, **3** ou **4**).',
              },
              {
                title: 'Goblins, Lacaios e Chefe',
                text: 'Embaralhe os baralhos de **Goblin** e **Lacaio** perto da Tocha. Coloque as **4 Fichas de Goblin** nos números 1 a 4 da Tocha e separe **Marcadores de Vida de Inimigo** igual ao número de Heróis. Escolha **1 Tabuleiro de Chefe** aleatório sem olhar, colocando-o com o lado **Ato 1** para cima, com a Ficha do Chefe ao lado.',
              },
              {
                title: 'Espólios, Feitiços e Desativação',
                text: 'Embaralhe **Espólios** e **Feitiços** em dois baralhos separados fora da matriz (deixando espaço ao lado para formar fileiras de descarte abertas). Deixe os **7 Marcadores de Desativação** ao alcance de todos.',
              },
              {
                title: 'Heróis e Jogador Inicial',
                text: 'Cada jogador escolhe seu **Tabuleiro de Herói**, coloca sua miniatura na **Entrada** e posiciona seus marcadores de {{icon:attr_health}} **Vida** e {{icon:attr_focus}} **Foco** nos **maiores números** das trilhas. Entregue os **3 Dados de Herói** e o **1 Dado de Inimigo** ao jogador mais novo (ou quem o grupo escolher) para começar!',
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'heroi-e-turno',
    number: '03',
    title: 'Atributos do Herói e Estrutura do Turno',
    shortTitle: 'Herói & Turno',
    subtitle: 'Vida, Foco, Defesa, Velocidade, Perícias e o fluxo completo de cada turno',
    icon: 'shield',
    subsections: [
      {
        id: 'atributos',
        title: 'Atributos e Perícias do Herói',
        blocks: [
          {
            type: 'bullets',
            items: [
              '{{icon:attr_health}} **Vida:** registra o dano sofrido. Ao chegar a **0** (ou menos), coloque o marcador no 0 — seu Herói fica **Inconsciente**.',
              '{{icon:attr_focus}} **Foco:** energia usada para habilidades especiais, feitiços, salas, portais e modificar dados. Ficar com **0 de Foco** não causa penalidade direta, apenas limita suas habilidades até recuperar Foco.',
              '{{icon:attr_speed}} **Velocidade:** número máximo de salas para as quais você pode se mover no seu turno.',
              '{{icon:attr_defense}} **Defesa:** quantidade máxima de dano que você anula em **Contra-Ataques** de inimigos (não reduz dano de Ações de Inimigos da Tocha!).',
              '{{icon:skill_strength}} **Força**, {{icon:skill_agility}} **Agilidade** e {{icon:skill_intellect}} **Intelecto:** determinam quantos **Dados de Herói** (cubos) você rola em Testes de Perícia. Você **nunca rola mais de 3 dados nem menos de 1** em uma perícia.',
            ],
          },
        ],
      },
      {
        id: 'no-seu-turno',
        title: 'O que Fazer no Seu Turno',
        blocks: [
          {
            type: 'paragraph',
            text: 'No seu turno, você pode fazer qualquer combinação das ações abaixo **em qualquer ordem** (nenhuma delas é obrigatória):',
          },
          {
            type: 'steps',
            items: [
              {
                title: 'Mover-se',
                text: 'Gaste até sua {{icon:attr_speed}} **Velocidade** movendo-se por corredores conectados ou revelando salas viradas para baixo.',
              },
              {
                title: 'Realizar 1 Ação Heroica',
                text: 'Execute **uma** ação de placa azul {{icon:action_any}} (Atacar, Conjurar Feitiço, Vasculhar Sala, Desativar Armadilha ou Descansar).',
              },
              {
                title: 'Realizar Quantas Ações Livres Quiser',
                text: 'Execute qualquer número de ações de placa laranja {{icon:free_action}} antes, durante ou depois de movimentos e ações.',
              },
              {
                title: 'Fim do Turno (Obrigatório)',
                text: 'Mesmo que você não faça nada no turno, **desça a Tocha 1 espaço** {{icon:torch_down}} e resolva imediatamente qualquer efeito do espaço onde ela parar. Depois, passa o turno ao próximo jogador no sentido horário.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Regra de Ouro do Movimento',
            text: 'Realizar uma **Ação Heroica encerra imediatamente o seu movimento** naquele turno (ou seja, você não pode andar, atacar e continuar andando — salvo se uma carta/poção conceder movimento extra). Já **Ações Livres NÃO encerram** seu movimento!',
          },
        ],
      },
    ],
  },

  {
    id: 'movimento-exploracao',
    number: '04',
    title: 'Movimento, Exploração e Perigos',
    shortTitle: 'Exploração',
    subtitle: 'Como revelar salas, limite 7×7, Encontros, Armadilhas, Furtividade e Portais',
    icon: 'footprints',
    subsections: [
      {
        id: 'revelar-salas',
        title: 'Mover e Descobrir Novas Salas',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Mover-se para uma sala conectada por corredor custa **1** {{icon:attr_speed}} **Velocidade**.',
              'Para explorar uma **carta virada para baixo** adjacente, gaste **1** {{icon:attr_speed}}, vire-a e gire-a em incrementos de **90°** como preferir, **desde que conecte um corredor à sala de onde você veio**.',
              'Em seguida, compre novas cartas do Baralho de Calabouço e coloque-as **viradas para baixo** em todos os corredores abertos da nova sala que apontem para espaços vazios dentro da matriz **7×7** (se o baralho acabou, ignore).',
              'Entre na sala revelada e resolva **Procurar Perigo** imediatamente. Se não encontrou inimigo e ainda tem {{icon:attr_speed}}, você pode continuar se movendo e explorando!',
            ],
          },
          {
            type: 'callout',
            tone: 'rule',
            title: 'Limite da Matriz 7×7',
            text: 'O Calabouço nunca pode ultrapassar **3 cartas de distância em qualquer direção** a partir da Entrada (formando uma grade máxima de 7×7 com a Entrada no centro). Corredores que apontam para fora desse limite não recebem novas cartas.',
          },
        ],
      },
      {
        id: 'procurar-perigo',
        title: 'Procurar Perigo (Ao Entrar na Sala)',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Encontro com Goblin',
                text: '{{icon:dungeon_add_goblin}} **(A)** Sofra **1 de dano** (apenas se você entrou na sala) e seu movimento **termina imediatamente**. **(B)** Compre 1 carta do Baralho de Goblin e coloque no menor espaço livre (1–4) da Tocha. **(C)** Coloque a Ficha de Goblin correspondente na sala. *(Se o baralho acabar, embaralhe o descarte. Se precisar colocar o 5º Goblin, vocês perdem!)*',
              },
              {
                title: 'Encontro com Lacaio',
                text: '{{icon:dungeon_add_minion}} **(A)** Sofra **2 de dano** (apenas se você entrou na sala) e seu movimento **termina imediatamente**. **(B)** Compre 1 carta do Baralho de Lacaio e coloque à direita da Tocha. **(C)** Coloque 1 Marcador de Vida no maior valor da carta do Lacaio. **(D)** Coloque a ficha do Lacaio na sala revelada.',
              },
              {
                title: 'Armadilha (Toda vez que entrar!)',
                text: '{{icon:dungeon_trap}} Se a armadilha **não** tiver um Marcador de Desativação, faça imediatamente o **Teste de Perícia de Evasão** (lado esquerdo da carta). **Sucesso:** nada acontece. **Falha:** sofra o dano/efeito da caixa de falha. Independentemente do resultado, você pode continuar se movendo ou tentar **Desativar a Armadilha**.',
              },
            ],
          },
        ],
      },
      {
        id: 'regras-especiais-movimento',
        title: 'Inimigos, Aliados, Furtividade e Portais',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**Inimigos bloqueiam passagem:** entrar em uma sala com qualquer inimigo **encerra seu movimento** na hora. Você não pode atravessar salas com inimigos, **a menos que use Furtividade** {{icon:ability_stealth}}.',
              '**Heróis não bloqueiam:** qualquer quantidade de Heróis e inimigos podem ocupar a mesma sala do calabouço.',
              '{{icon:ability_portal}} **Portal (Ação Livre):** estando em uma sala com ícone de Portal, gaste **2** {{icon:attr_focus}} para se teletransportar para **qualquer Carta de Calabouço já revelada**. Por ser Ação Livre, você pode continuar se movendo depois se tiver {{icon:attr_speed}} sobrando. **Restrições:** não pode usar Portal se um inimigo estiver bloqueando seu movimento na sala, e **não pode** teletransportar direto para o Tabuleiro de Chefe (mas pode ir até a Carta de Porta do Covil!).',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'testes-dados',
    number: '05',
    title: 'Testes de Perícia e Dados',
    shortTitle: 'Testes & Dados',
    subtitle: 'Como rolar, somar dados +1/+2, ganhar Foco/Vida com sobras e usar modificadores',
    icon: 'dices',
    subsections: [
      {
        id: 'como-funciona-teste',
        title: 'Resolvendo um Teste de Perícia',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sempre que um ícone de Perícia ({{icon:skill_strength}}, {{icon:skill_agility}}, {{icon:skill_intellect}} ou {{icon:skill_any}}) apontar para um número (ou contra a {{icon:attr_defense}} de um inimigo), role a quantidade de **Dados de Herói** {{icon:die_any}} indicada no seu Tabuleiro (sempre entre **1 e 3 dados**).',
          },
          {
            type: 'bullets',
            items: [
              '**Escolha 1 dado principal** como resultado base do teste.',
              '**Some dados "+1" ou "+2":** se outros dados rolarem as faces **+1** ou **+2**, você pode somá-los ao dado principal para aumentar seu resultado! (Você também pode usar um dado "+1" ou "+2" como dado principal valendo 1 ou 2.)',
              '**Aplique modificadores** {{icon:mod_skill_check}} de armas, armaduras, habilidades e espaços do Chefe (+X ou -X).',
              '**Sucesso vs Falha:** para testes de sala/armadilha/feitiço, você precisa **igualar ou superar** o número alvo. Para ataques contra inimigos, precisa **superar** a {{icon:attr_defense}} do inimigo. Se a caixa de sucesso tiver um custo (como Foco), você precisa pagá-lo para receber o efeito; caso não possa, nada acontece.',
            ],
          },
        ],
      },
      {
        id: 'faces-dado-heroi',
        title: 'Tabela das Faces do Dado de Herói (Sobras)',
        blocks: [
          {
            type: 'table',
            headers: ['Face Rolada', 'Uso no Resultado', 'Se NÃO for usada no Teste (apenas em Sucesso!)'],
            rows: [
              ['**+1**', 'Vale 1 ou soma **+1** ao dado principal', 'Ganha {{icon:attr_focus}} **Foco** igual aos raios desenhados na face'],
              ['**+2**', 'Vale 2 ou soma **+2** ao dado principal', 'Ganha {{icon:attr_focus}} **Foco** igual aos raios desenhados na face'],
              ['**3 ou 4**', 'Valor base 3 ou 4', 'Ganha {{icon:attr_focus}} **Foco** igual aos raios desenhados na face'],
              ['**5**', 'Valor base 5', 'Sem bônus de sobra'],
              ['**6**', 'Valor base 6', 'Ganha **+1** {{icon:attr_health}} **Vida** (em vez de Foco!)'],
            ],
          },
          {
            type: 'callout',
            tone: 'tip',
            title: 'Timing do Foco/Vida das Sobras',
            text: 'Você **só ganha Foco/Vida de dados não usados quando tem SUCESSO no teste**. Em **Feitiços**, você recebe esse Foco **antes** de pagar o custo do feitiço (ajudando a pagá-lo!). Em todos os outros testes, você recebe após resolver o teste.',
          },
        ],
      },
    ],
  },

  {
    id: 'acoes-heroicas',
    number: '06',
    title: 'Ações Heroicas (Placas Azuis)',
    shortTitle: 'Ações Heroicas',
    subtitle: 'Descansar, Vasculhar, Desativar Armadilha, Conjurar Feitiço, Atacar e Alcance',
    icon: 'swords',
    subsections: [
      {
        id: 'cinco-acoes',
        title: 'Todas as Ações Heroicas (1 por turno)',
        blocks: [
          {
            type: 'bullets',
            items: [
              '{{icon:action_rest}} **Descansar:** ganhe **+3** {{icon:attr_health}} **Vida** e **+5** {{icon:attr_focus}} **Foco** imediatamente (até seu máximo). Se você começou o turno **Inconsciente**, é obrigado a realizar esta ação.',
              '{{icon:action_search}} **Vasculhar uma Sala:** ative o efeito especial da sala (baú, alavanca, altar, laboratório), fazendo o teste ou pagando o custo indicado. **Restrição:** você não pode Vasculhar se houver inimigos na sala, **exceto** se houver pelo menos **1 outro Herói consciente** lá com você.',
              '{{icon:action_disarm}} **Desativar uma Armadilha:** estando na sala da armadilha (após já ter feito o teste de evasão ao entrar), realize o teste do **lado direito** da carta. **Sucesso:** coloque um Marcador de Desativação (a sala fica inofensiva pelo resto do jogo) e **Descubra 1 Espólio ou Feitiço** {{icon:dungeon_discover_card}}. **Falha:** nada acontece. Mesma restrição de inimigos que Vasculhar.',
              '{{icon:action_cast_spell}} **Conjurar um Feitiço:** o(s) alvo(s) devem estar no alcance. Faça o Teste de Perícia do feitiço. Se tiver sucesso, primeiro ganhe o {{icon:attr_focus}} de dados não usados, depois pague o custo de Foco do feitiço e aplique o efeito. **Dano de Feitiço ignora a Defesa do inimigo!**',
              '{{icon:action_melee}} / {{icon:action_missile}} **Atacar (Corpo a Corpo ou À Distância):** use uma arma do seu Tabuleiro ou Espólio equipado. Faça o Teste de Perícia indicado contra a {{icon:attr_defense}} do inimigo (rolando também o {{icon:enemy_die}} Dado de Inimigo se o inimigo puder contra-atacar).',
            ],
          },
        ],
      },
      {
        id: 'alcance-alvos',
        title: 'Regras de Alcance e Alvos',
        blocks: [
          {
            type: 'table',
            headers: ['Ícone', 'Tipo de Alcance', 'Como Funciona'],
            rows: [
              ['{{icon:range_same_room}}', '**Mesma Sala**', 'O alvo precisa estar na **mesma sala** que o atacante (padrão de Ataques Corpo a Corpo).'],
              ['{{icon:range_los}}', '**Linha de Visão**', 'O alvo deve estar em **linha reta através de corredores conectados**, até o número X de salas. **NÃO pode estar na mesma sala** (padrão de Ataques à Distância).'],
              ['{{icon:range_any_path}}', '**Qualquer Caminho**', 'O alvo está a até X salas seguindo corredores (pode fazer curvas) **ou na mesma sala**.'],
              ['{{icon:target_all}}', '**Todos Heróis/Inimigos**', 'Afeta **todos** os Heróis ou inimigos dentro do alcance listado seguindo caminhos (inclui a mesma sala).'],
            ],
          },
          {
            type: 'callout',
            tone: 'rule',
            title: 'Obstáculos na Linha de Visão',
            text: '**Heróis e inimigos NUNCA bloqueiam** linha de visão nem atrapalham ataques — apenas paredes/ausência de corredor bloqueiam.',
          },
        ],
      },
    ],
  },

  {
    id: 'acoes-livres',
    number: '07',
    title: 'Ações Livres (Placas Laranjas)',
    shortTitle: 'Ações Livres',
    subtitle: 'Modificar dados, Revelar salas sem dano, Pesquisar, Provocar Chefe e habilidades',
    icon: 'zap',
    subsections: [
      {
        id: 'regras-acoes-livres',
        title: 'Quando Usar Ações Livres',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ações Livres {{icon:free_action}} podem ser feitas **quantas vezes você quiser e a qualquer momento do SEU turno**: entre passos de movimento, antes ou depois de Ações Heroicas, ou antes e depois de rolar os dados. **Restrições:** nunca no turno de outro jogador, e nunca em um turno que você começou **Inconsciente**.',
          },
        ],
      },
      {
        id: 'principais-acoes-livres',
        title: 'Principais Ações Livres do Jogo',
        blocks: [
          {
            type: 'bullets',
            items: [
              '{{icon:mod_change_die_face}} **Modificar Dado de Herói em ±1 (em todo Tabuleiro de Herói):** gaste **2** {{icon:attr_focus}} para aumentar ou diminuir em 1 a face de **um Dado de Herói** (nunca o Dado de Inimigo!). Pode usar várias vezes no mesmo teste. **Limites:** nunca acima de 6, nunca abaixo de 1, e **não pode girar 6↔1**.',
              '{{icon:dungeon_reveal_room}} **Revelar Salas Adjacentes (Tabuleiro de Tocha — Ato 1):** desça a Tocha **1 espaço** {{icon:torch_down}} para revelar **todas** as salas viradas para baixo adjacentes à sua sala atual (girando e colocando novas cartas nos corredores abertos normalmente). **Grande vantagem:** se revelar Goblins ou Lacaios, coloque as fichas normalmente, mas **você NÃO sofre dano de emboscada** por não ter entrado na sala!',
              '{{icon:free_enter_lair}} **Entrar no Covil do Chefe:** após derrotar todos os Lacaios e estando na Porta do Covil, ative esta Ação Livre (e gaste **1** {{icon:attr_speed}}) para abrir o Ato 2.',
              '**Pesquisar (Heróis conjuradores):** se o espaço de Mão com *Pesquisar* não estiver coberto por um Espólio, gaste **4** {{icon:attr_focus}} para **Descobrir 1 Feitiço** {{icon:dungeon_discover_spell}}.',
              '**Descartar Equipamento/Feitiço:** você pode descartar qualquer carta equipada para a fileira de descarte apropriada como Ação Livre (liberando espaço ou permitindo que outro Herói a pegue depois).',
              '**Provocar o Chefe (Tabuleiro de Tocha — Ato 2):** gaste **2** {{icon:attr_focus}} para fazer o Chefe se mover pela Velocidade dele diretamente na **sua direção** (quantas vezes puder pagar!).',
              '**Habilidades Ativadas (`:`):** habilidades com uma placa azul seguida de dois-pontos (`:`) só podem ser ativadas durante aquela Ação Heroica específica (por exemplo, gastar 3 {{icon:attr_focus}} para ganhar +2 em um ataque).',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'combate-dano',
    number: '08',
    title: 'Combate, Contra-Ataques e Inconsciente',
    shortTitle: 'Combate',
    subtitle: 'Cálculo de dano, Dado de Inimigo, recompensas de abate e recuperação',
    icon: 'heart-pulse',
    accent: 'crimson',
    subsections: [
      {
        id: 'causar-dano',
        title: '1. Causando Dano ao Inimigo',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**Ataques Corpo a Corpo e à Distância:** compare seu resultado total com a {{icon:attr_defense}} **Defesa total do inimigo** (incluindo bônus defensivos que o Lacaio tenha contra aquele tipo de ataque).',
              '**Se maior que a Defesa:** o inimigo sofre dano igual à **diferença** (ex.: resultado 8 vs Defesa 6 = **2 de dano**).',
              '**Se menor ou igual à Defesa:** o inimigo sofre **0 de dano**.',
              '**Ataques de Feitiço:** se passar no teste e pagar o custo, o dano do feitiço **ignora completamente a Defesa** do inimigo!',
              '**Se o inimigo morrer (Vida ≤ 0):** ele é derrotado imediatamente e **NÃO realiza Contra-Ataque** (ignore o Dado de Inimigo).',
            ],
          },
        ],
      },
      {
        id: 'contra-ataque',
        title: '2. Contra-Ataque do Inimigo',
        blocks: [
          {
            type: 'paragraph',
            text: 'Se o inimigo atacado **sobreviver** e estiver na **mesma sala** ou na sua **linha de visão**, ele contra-ataca usando o {{icon:enemy_die}} **Dado de Inimigo** que foi rolado junto com seu ataque:',
          },
          {
            type: 'table',
            headers: ['Face do Dado de Inimigo', 'Efeito do Contra-Ataque'],
            rows: [
              ['**2, 3, 4 ou 5**', 'Ataque do inimigo = **número do dado + Modificador de Contra-Ataque** do inimigo.'],
              ['{{icon:enemy_shield_match}} **Igualar ao Escudo**', 'O dado **iguala automaticamente sua Defesa total** — ou seja, você sofre dano igual ao **Modificador do inimigo**!'],
              ['{{icon:enemy_torch_die}} **Tocha**', 'O inimigo **erra** (0 de dano), mas a **Tocha desce 1 espaço**! *(No Ato 2, também dispara o poder da Tocha do Chefe!)*'],
            ],
          },
          {
            type: 'bullets',
            items: [
              '**Cálculo do Dano ao Herói:** compare *(Dado + Modificador do Inimigo)* com sua {{icon:attr_defense}} **Defesa total** (com bônus/habilidades). Você perde {{icon:attr_health}} igual à diferença.',
              '**Modificador de Goblins:** é sempre igual ao **número atual de Goblins no Calabouço** (ex.: 2 Goblins na mesa = `+2`).',
              '**Modificador de Lacaios e Chefes:** varia conforme o tipo de ataque que você usou (Corpo a Corpo vs Distância/Feitiço).',
              '**Feitiços fora da Linha de Visão:** se você conjurou um feitiço sem estar na mesma sala nem em linha reta do inimigo, **não há Contra-Ataque**! Em ataques contra múltiplos inimigos ao mesmo tempo, **apenas 1 inimigo (à sua escolha)** contra-ataca.',
            ],
          },
        ],
      },
      {
        id: 'matar-inimigos',
        title: '3. Recompensas ao Matar Goblins e Lacaios',
        blocks: [
          {
            type: 'bullets',
            items: [
              '{{icon:ability_goblin_killed}} **Goblin Derrotado (1 de Vida):** devolva a ficha ao número correspondente na Tocha, descarte a carta na pilha de descarte de Goblins e receba a recompensa da carta (**/** = escolha *ou*; **+** = receba *ambos*; pegar espólio é sempre opcional).',
              '{{icon:ability_minion_killed}} **Lacaio Derrotado (Vida → 0):** **(A)** devolva carta e ficha do Lacaio à caixa; **(B)** coloque o Marcador de Vida dele em um dos "corações" do **Tabuleiro de Chefe (Ato 1)**; **(C)** receba a recompensa da Tocha: **Descubra 1 Espólio ou 1 Feitiço DUAS VEZES** {{icon:dungeon_discover_card}} e **suba a Tocha em 6 espaços** (nunca além do espaço inicial)!',
            ],
          },
        ],
      },
      {
        id: 'inconsciente',
        title: '4. Herói Inconsciente',
        blocks: [
          {
            type: 'callout',
            tone: 'warning',
            title: 'Ao Chegar a 0 de Vida',
            text: 'Seu **turno acaba imediatamente** (não esqueça de descer a Tocha no fim do turno!), coloque o marcador de Vida no 0 e **deite sua miniatura** na sala atual. Inimigos ignoram Heróis inconscientes.',
          },
          {
            type: 'bullets',
            items: [
              'No seu próximo turno, você **DEVE usar sua Ação Heroica para Descansar** {{icon:action_rest}} (+3 Vida, +5 Foco) e levantar sua miniatura.',
              'Depois de Descansar, você **pode se mover**, e então seu turno termina.',
              'Você **NÃO pode realizar Ações Livres** em um turno que começou inconsciente.',
              '**Cura por Aliados:** se outro Herói curar você com um feitiço ou habilidade, você **acorda imediatamente** (levanta a miniatura) e jogará seu próximo turno normalmente!',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'tocha-inimigos',
    number: '09',
    title: 'Tabuleiro de Tocha e Ativação de Inimigos',
    shortTitle: 'Tocha & Inimigos',
    subtitle: 'Goblins na Entrada, Ações de Inimigos, ordem de ativação e movimentação',
    icon: 'flame',
    subsections: [
      {
        id: 'trilha-tocha',
        title: 'Como Funciona a Trilha da Tocha',
        blocks: [
          {
            type: 'bullets',
            items: [
              'A Tocha desce **1 espaço ao final de cada turno** e sempre que rolar {{icon:enemy_torch_die}} no Dado de Inimigo (ou ao usar habilidades que custam Tocha).',
              'Efeitos na trilha são ativados **APENAS ao descer** (quando para ou passa pelo espaço) — **NUNCA ao subir**.',
              'A Tocha nunca pode subir além do espaço inicial correspondente ao número de Heróis.',
              'Chegar à {{icon:dungeon_skull}} **Caveira** no final da trilha encerra o jogo em **derrota imediata**.',
            ],
          },
          {
            type: 'steps',
            items: [
              {
                title: 'Ícone: Colocar Goblin na Entrada',
                text: '{{icon:dungeon_goblin_entrance}} Pegue a Ficha de Goblin de **menor número** disponível na Tocha, coloque na **Carta de Entrada**, compre 1 Carta de Goblin e coloque no espaço correspondente. Se já houver 4 Goblins na mesa, **derrota imediata**!',
              },
              {
                title: 'Ícone: Ativar Ações de Inimigos',
                text: '{{icon:enemy_action}} Todos os inimigos no jogo agem na seguinte ordem estrita: **1º Goblins (1 → 4)**, depois **2º Lacaios (da esquerda para a direita)** no Ato 1 ou o **Chefe** no Ato 2.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Defesa NÃO Bloqueia Ações de Inimigos!',
            text: 'Durante uma **Ativação de Inimigos** {{icon:enemy_action}}, o dano causado atinge **TODOS os Heróis conscientes no alcance** e **NÃO pode ser reduzido pela Defesa {{icon:attr_defense}} nem por habilidades de Contra-Ataque**!',
          },
        ],
      },
      {
        id: 'movimento-inimigos',
        title: 'Mover OU Atacar vs Mover E Atacar',
        blocks: [
          {
            type: 'table',
            headers: ['Tipo de Ação', 'Quem Usa', 'Regra Exata'],
            rows: [
              [
                '**Mover `/` Atacar** (*ou*)',
                'Maioria dos **Goblins**',
                'Verifique primeiro se há algum Herói consciente no alcance de ataque. **Se houver:** ataca imediatamente e **NÃO** se move. **Se não houver:** move-se e **NÃO** ataca.',
              ],
              [
                '**Mover `+` Atacar** (*e*)',
                '**Lacaios**, **Chefes** e alguns Goblins',
                'Se o Herói consciente mais próximo já estiver na sala, ataca sem se mover. Caso contrário, **move-se** até sua Velocidade e **ataca** (se estiver no alcance após mover).',
              ],
            ],
          },
          {
            type: 'bullets',
            items: [
              '**Alvo de Movimento:** o inimigo sempre se move pelo **caminho mais curto** em direção ao **Herói consciente mais próximo** (até sua {{icon:attr_speed}}).',
              '**Empates:** se houver empate de distância entre Heróis ou entre caminhos mais curtos, o **jogador ativo escolhe**.',
              '**Parada e Obstáculos:** inimigos param na **primeira sala com um Herói consciente**; eles **ignoram Armadilhas e outros inimigos**, mas não atravessam paredes. Se não houver nenhum Herói consciente no mapa, inimigos não se movem.',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'espolios-feiticos',
    number: '10',
    title: 'Espólios, Feitiços e Conjuntos Lendários',
    shortTitle: 'Espólios & Sets',
    subtitle: 'Descobrir vs Pegar, limites do tabuleiro, descarte e bônus de Conjuntos Lendários',
    icon: 'backpack',
    subsections: [
      {
        id: 'descobrir-vs-pegar',
        title: 'Descobrir vs Pegar do Descarte',
        blocks: [
          {
            type: 'bullets',
            items: [
              '{{icon:dungeon_discover_card}} **Descobrir (ícone colorido com +):** você pode **comprar 1 carta do topo** do respectivo baralho **OU** escolher uma carta virada para cima da **fileira de descarte** apropriada. Se comprar do baralho e não quiser, coloque-a na fileira de descarte aberta.',
              '{{icon:dungeon_pickup_card}} **Pegar (ícone cinza com seta verde):** permite pegar **APENAS** uma carta da **fileira de descarte** aberta (nunca do baralho fechado).',
              '**Sem troca direta:** você **não pode** entregar cartas diretamente a outro Herói. Para passar um item, descarte-o (Ação Livre) para a fileira de descarte para que o aliado o pegue depois via *Descobrir* ou *Pegar*.',
            ],
          },
        ],
      },
      {
        id: 'limites-equipamento',
        title: 'Espaços e Limites do Tabuleiro de Herói',
        blocks: [
          {
            type: 'table',
            headers: ['Tipo', 'Limite', 'Observação'],
            rows: [
              ['{{icon:equip_hand}} **Mão**', '**Máx. 2**', 'Colocadas sobre os 2 espaços inferiores do tabuleiro, **cobrindo** a arma ou habilidade inicial (como *Pesquisar*). Descartar devolve a habilidade original!'],
              ['{{icon:equip_garb}} **Traje**', '**Máx. 1**', 'Encaixado na lateral direita do tabuleiro.'],
              ['{{icon:equip_trinket}} **Acessório**', '**Máx. 2**', 'Colocados acima do tabuleiro.'],
              ['{{icon:equip_spell}} **Feitiço**', '**Máx. 2**', 'Colocados acima do tabuleiro. *(Poções da expansão também ocupam este limite de 2!)*'],
            ],
          },
        ],
      },
      {
        id: 'conjuntos-lendarios',
        title: 'Conjuntos de Itens Lendários',
        blocks: [
          {
            type: 'paragraph',
            text: 'Alguns Espólios trazem um emblema de animal na base ({{icon:set_lion}} **Leão**, {{icon:set_bear}} **Urso**, {{icon:set_panther}} **Pantera** ou {{icon:set_phoenix}} **Fênix**). Equipe várias peças do mesmo conjunto para desbloquear bônus progressivos:',
          },
          {
            type: 'bullets',
            items: [
              '**1 peça:** nenhum bônus de conjunto (apenas os efeitos normais do item).',
              '**2 peças:** ativa o **1º nível** do bônus do conjunto.',
              '**3 peças:** ativa o **2º nível** (mais forte).',
              '**4 peças (Conjunto Completo):** ativa o **poder máximo**! *(Ex.: 4 peças do Leão curam +3 {{icon:attr_health}} a cada Ataque Corpo a Corpo.)*',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'ato2-chefe',
    number: '11',
    title: 'Ato 2: Covil do Chefe e Confronto Final',
    shortTitle: 'Ato 2: Chefe',
    subtitle: 'Destrancando o Covil, Espaços de Herói, Altares, Provocar e Contra-Ataque do Chefe',
    icon: 'crown',
    accent: 'crimson',
    subsections: [
      {
        id: 'entrar-covil',
        title: '1. Como Iniciar o Ato 2 (Entrar no Covil)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Assim que a **Carta de Porta do Covil** estiver revelada **e todos os Lacaios forem derrotados** (todos os corações preenchidos no lado Ato 1 do Chefe), qualquer Herói na Porta do Covil pode usar a Ação Livre {{icon:free_enter_lair}} **Entrar no Covil do Chefe** (e gastar **1** {{icon:attr_speed}} para entrar):',
          },
          {
            type: 'steps',
            items: [
              {
                title: 'Revelar o Chefe',
                text: 'Vire o Tabuleiro de Chefe para o lado **Ato 2** e coloque **todos os Marcadores de Vida** (1 por Lacaio derrotado) juntos no espaço mais alto (**8**) da Trilha de Vida do Chefe.',
              },
              {
                title: 'Posicionar o Chefe',
                text: 'Coloque a **Ficha do Chefe** no centro do Tabuleiro de Chefe.',
              },
              {
                title: 'Virar o Tabuleiro de Tocha',
                text: 'Vire a Tocha para o lado **Ato 2**, reposicione o Marcador de Tocha no topo correspondente ao nº de Heróis (2, 3 ou 4) e **mantenha as Cartas e Fichas de Goblin** nas mesmas posições numéricas.',
              },
              {
                title: 'Colocar os Altares no Calabouço',
                text: 'Coloque **1 Marcador de Altar** sobre o símbolo de Altar em **cada Carta de Encontro de Lacaio** no Calabouço (além do Altar que já estava na Entrada desde o início!).',
              },
            ],
          },
        ],
      },
      {
        id: 'tabuleiro-chefe',
        title: '2. Movimentação e Espaços no Tabuleiro de Chefe',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**Uma Grande Sala:** todo o Tabuleiro de Chefe conta como **uma única sala** em que todos os Heróis e inimigos lá dentro estão na {{icon:range_same_room}} **Mesma Sala** e em {{icon:range_los}} **Linha de Visão** uns dos outros — qualquer tipo de ataque funciona de qualquer Espaço de Herói!',
              '**Espaço de Entrada (setas pretas):** custa **1** {{icon:attr_speed}} ir da Porta do Covil para o Espaço de Entrada do Chefe (e 1 {{icon:attr_speed}} para sair dele de volta à Porta do Covil).',
              '**6 Espaços de Herói:** você pode gastar {{icon:attr_speed}} restante para se mover entre Espaços de Herói adjacentes. Pode atravessar espaços com aliados, mas **NÃO pode terminar o movimento no mesmo espaço que outro Herói** (inclusive no Espaço de Entrada!).',
              '**Modificadores & Efeitos Adicionais:** modificadores de dados/perícia valem enquanto você ataca daquele espaço. Efeitos adicionais (como ganhar/perder Vida, Foco ou carta) **só ativam quando você TERMINA seu movimento** ali (não ativam ao iniciar o turno lá).',
              '**Goblins no Covil:** se o Herói mais próximo de um Goblin estiver no Covil, o Goblin pode entrar lá e fica no centro; ele ataca todos os Heróis no Covil e pode ser atacado normalmente por quem está lá.',
            ],
          },
        ],
      },
      {
        id: 'dano-altares',
        title: '3. Trilha de Vida do Chefe e Altares (Essencial!)',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**Múltiplos Marcadores de Vida:** ao causar dano no Chefe, você pode aplicar tudo em **1 marcador** ou **dividir o dano livremente** entre os marcadores (ex.: 3 de dano = mover 1 marcador 3 casas, ou mover 3 marcadores 1 casa cada).',
              '**Bloqueio pelos Altares:** marcadores de Vida **NÃO podem entrar nem atravessar** um espaço com ícone de Altar enquanto não houver um **Marcador de Altar** colocado ali! Qualquer dano excedente que bateria no Altar é **absorvido/perdido**.',
              '**Destruindo a Proteção (Atrair o Chefe):** leve a Ficha do Chefe para dentro de uma sala do Calabouço que tenha um Marcador de Altar. Assim que ele entrar nessa sala, **remova o Marcador de Altar da sala e coloque-o no espaço de Altar aberto mais alto** na Trilha de Vida do Chefe! A partir dali, o dano passa livremente por aquele espaço.',
              '**Como Tirar o Chefe do Covil:** (1) Use a Ação Livre **Provocar o Chefe** no Tabuleiro de Tocha Ato 2 — gaste **2** {{icon:attr_focus}} para mover o Chefe pela Velocidade dele diretamente até **você** (ignorando outros Heróis; pode usar várias vezes no turno!). (2) Ou deixe o Covil vazio: na Ação de Inimigo, o Chefe sai pela Porta do Covil em direção ao Herói consciente mais próximo.',
            ],
          },
        ],
      },
      {
        id: 'contra-ataque-isolamento',
        title: '4. Contra-Ataque, Tocha do Chefe e Isolamento do Covil',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**Modificadores Extras de Contra-Ataque:** além de somar ao Dado de Inimigo, Chefes podem impor perda extra de Vida/Foco após o ataque do Herói.',
              '{{icon:enemy_torch_die}} **Tocha do Chefe:** quando o Dado de Inimigo cair na Tocha contra o Chefe, **desça a Tocha 1 espaço E ative o poder especial de Tocha** impresso no Tabuleiro do Chefe. *(Se descer a Tocha também acionar uma Ação de Inimigo {{icon:enemy_action}}, resolva o efeito da Tocha do Chefe PRIMEIRO!)*',
              '**Isolamento Covil ↔ Calabouço:** ataques e feitiços usados **dentro** do Covil **só afetam quem está no Covil**, e vice-versa! Heróis fora do Covil **não podem** atacar o Chefe enquanto ele estiver lá dentro nem curar aliados lá dentro — e ataques globais do Chefe {{icon:target_all}} enquanto ele está no Covil **não acertam** quem está no Calabouço (nem na Porta do Covil)!',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'pocoes-e-perigos',
    number: '12',
    title: 'Poções & Perigos (Potions & Perils)',
    shortTitle: 'Poções & Perigos',
    subtitle: 'Setup da mini-expansão, Laboratório, Riscos da Maldição e Tomar a Bebida',
    icon: 'flask',
    accent: 'purple',
    subsections: [
      {
        id: 'setup-pocoes',
        title: '1. Preparação da Mini-Expansão',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Baralho de Poções',
                text: 'Embaralhe as **8 Cartas de Poção** viradas para baixo e posicione o baralho próximo aos baralhos de Espólios e Feitiços.',
              },
              {
                title: 'Laboratório de Alquimia no Baralho B',
                text: 'Ao montar o Baralho de Calabouço, **divida o Baralho B em 2 metades** e embaralhe a carta de sala **Laboratório de Alquimia** na **metade superior** do Baralho B.',
              },
              {
                title: 'Novos Inimigos e Chefes',
                text: 'Embaralhe as **2 novas Cartas de Goblin**, **2 novas Cartas de Lacaio** (com seus 2 marcadores) e os **2 novos Tabuleiros de Chefe** nos seus respectivos baralhos.',
              },
            ],
          },
        ],
      },
      {
        id: 'obter-e-riscos',
        title: '2. Obter Poções e Resolver o Risco (Maldição)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Poções podem ser obtidas no **Laboratório de Alquimia** ou como recompensa ao derrotar um **Goblin Misturinha (Mixy Goblin)** com o ícone **+Poção**. Assim que uma Poção é obtida, **vire e revele** a carta do topo do Baralho de Poções.',
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Risco da Maldição do Alquimista (Resolve PRIMEIRO!)',
            text: 'No topo roxo de cada Carta de Poção existe um **Risco (!↪)** — um efeito negativo que **DEVE ser resolvido imediatamente ao revelar a carta**, antes de equipá-la!',
          },
          {
            type: 'table',
            headers: ['Ícone do Risco', 'Efeito Negativo Imediato'],
            rows: [
              ['{{icon:target_all_heroes}} {{icon:enemy_lose_hp_focus}}', '**Todos os Heróis** sofrem **1 de dano** e perdem **1 de Foco**.'],
              ['{{icon:dungeon_add_goblin}}', '**Adicione 1 Goblin** na sala do Herói ativador.'],
              ['{{icon:enemy_action}}', '**Ative todas as Ações de Inimigos** imediatamente.'],
              ['{{icon:target_all_heroes}} → Entrada', '**Mova todos os Heróis** de volta para a **Carta de Entrada**.'],
            ],
          },
        ],
      },
      {
        id: 'equipar-e-beber',
        title: '3. Equipar Poções e Tomar a Bebida (Ação Livre)',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**Contam como Feitiços (Máx. 2):** Poções ocupam os mesmos espaços de {{icon:equip_spell}} **Feitiço** no Tabuleiro de Herói (limite combinado de **2 Feitiços/Poções** por Herói).',
              '**Pode Dar a Qualquer Aliado (ao revelar):** ao ganhar uma Poção (após resolver o Risco), você decide se a equipa em si mesmo ou a entrega para **qualquer outro Herói em qualquer lugar do calabouço** — **mesmo se esse Herói estiver Inconsciente!**',
              '**Sem Troca Depois de Equipada:** uma vez equipada, a Poção não pode ser trocada com outros Heróis. Se você descartar uma Poção sem usá-la, ela é **removida definitivamente do jogo**.',
              '{{icon:free_action}} **Ação Livre — Tomar a Bebida:** no seu turno, beba uma Poção equipada como Ação Livre para receber imediatamente seu benefício (recuperar Vida/Foco, bônus de atributos/dados que duram até o fim daquele turno, ou movimento/Ação Heroica adicional). **Após beber, remova a Carta de Poção do jogo.**',
              '**Baralho de Poções Vazio:** quando as 8 Cartas de Poção acabarem, **ignore** o efeito `+Poção` pelo restante da partida (cartas usadas/descartadas não voltam para o baralho).',
            ],
          },
        ],
      },
    ],
  },
];
