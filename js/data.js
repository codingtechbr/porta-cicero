/*
  DADOS DAS MATÉRIAS
  -------------------
  Este é o único arquivo que precisa ser editado para atualizar o conteúdo
  do site (home, páginas de categoria e páginas de matéria).

  categorySlug precisa ser um dos valores usados no menu:
  noticias | entretenimento | policial | politica | brasil | cidades | esportes | videos

  trending: número de 1 a 6 para aparecer no ranking "Tendência" da home
  (deixe null se a matéria não deve aparecer no ranking).

  featured: true marca a matéria de destaque (chamada principal) da home.
  Deixe apenas UMA matéria como featured.
*/

const CATEGORY_LABELS = {
  noticias: 'Notícias',
  entretenimento: 'Entretenimento',
  policial: 'Policial',
  politica: 'Política',
  brasil: 'Brasil',
  cidades: 'Cidades',
  esportes: 'Esportes',
  videos: 'Vídeos'
};

const ARTICLES = [
  {
    slug: 'reforma-tributaria-regional',
    title: 'Reforma tributária regional entra em fase final de votação na Assembleia',
    dek: 'Texto prevê simplificação de impostos municipais e período de transição de dois anos para pequenos negócios se adequarem às novas regras.',
    category: 'Economia',
    categorySlug: 'noticias',
    image: 'https://loremflickr.com/1000/560/parliament,government',
    imageAlt: 'Plenário durante sessão legislativa',
    time: '1 hora atrás',
    readTime: '6 min de leitura',
    featured: true,
    trending: null,
    body: [
      'A proposta que reorganiza a cobrança de impostos municipais chegou à etapa final de discussão na Assembleia Legislativa nesta semana, depois de mais de oito meses de audiências públicas com entidades de classe, prefeituras e associações comerciais.',
      'Entre os principais pontos está a unificação de guias de recolhimento hoje espalhadas em sistemas diferentes para cada município, além de um período de transição de dois anos para que pequenos negócios se adaptem ao novo modelo de cálculo.',
      'Representantes do comércio local avaliam a mudança como positiva, mas pedem atenção redobrada à capacitação das prefeituras menores, que terão de atualizar seus próprios sistemas de arrecadação antes da entrada em vigor da lei.'
    ]
  },
  {
    slug: 'recadastramento-ambulantes-centro',
    title: 'Prefeitura inicia recadastramento de comerciantes ambulantes no centro',
    dek: 'Ação busca organizar o comércio informal na região central e vai até o fim do mês.',
    category: 'Cidades',
    categorySlug: 'cidades',
    image: 'https://loremflickr.com/700/460/streetmarket,city',
    imageAlt: 'Comerciantes ambulantes em rua do centro da cidade',
    time: '2 horas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: null,
    body: [
      'A Secretaria de Desenvolvimento Econômico deu início nesta semana ao recadastramento de comerciantes ambulantes que atuam na região central da cidade. A ação pretende mapear quem já trabalha no local e organizar a distribuição de pontos.',
      'Segundo a pasta, o cadastro é gratuito e pode ser feito presencialmente em um posto montado na praça principal ou pela internet, no site da prefeitura. O prazo para regularização termina no fim do mês.',
      'Quem não realizar o cadastro dentro do prazo poderá ter a licença de funcionamento suspensa, segundo comunicado da secretaria.'
    ]
  },
  {
    slug: 'time-vence-virada-lideranca',
    title: 'Time da casa vence de virada e assume liderança do returno',
    dek: 'Gol decisivo saiu aos 44 minutos do segundo tempo, em jogo disputado no estádio municipal.',
    category: 'Esportes',
    categorySlug: 'esportes',
    image: 'https://loremflickr.com/700/460/soccer,stadium',
    imageAlt: 'Jogadores em campo durante partida de futebol',
    time: '4 horas atrás',
    readTime: '4 min de leitura',
    featured: false,
    trending: null,
    body: [
      'Depois de sair atrás no placar ainda no primeiro tempo, o time da casa buscou a virada nos minutos finais e venceu por 2 a 1 diante de um estádio municipal lotado.',
      'O gol da vitória saiu aos 44 minutos do segundo tempo, em cobrança de escanteio que terminou em bola livre na pequena área.',
      'Com o resultado, a equipe assume a liderança isolada do returno e folga para a fase seguinte do campeonato regional.'
    ]
  },
  {
    slug: 'operacao-carga-irregular-br101',
    title: 'Operação apreende carga irregular em posto na BR-101',
    dek: 'Fiscalização identificou mercadorias sem nota fiscal em caminhão parado para vistoria de rotina.',
    category: 'Policial',
    categorySlug: 'policial',
    image: 'https://loremflickr.com/700/460/highway,police',
    imageAlt: 'Fiscalização em rodovia',
    time: '6 horas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: null,
    body: [
      'Uma operação conjunta entre a Polícia Rodoviária e a Receita Estadual apreendeu na manhã desta quinta-feira uma carga sem nota fiscal em um posto de fiscalização na BR-101.',
      'Segundo as autoridades, o veículo foi parado durante uma abordagem de rotina e, ao ser vistoriado, apresentou divergências entre a documentação e o volume de mercadoria transportada.',
      'A carga foi encaminhada para um depósito da Receita Estadual, onde passará por perícia para apurar a origem dos produtos.'
    ]
  },
  {
    slug: 'festival-inverno-lineup',
    title: 'Festival de inverno confirma line-up com nomes locais e nacionais',
    dek: 'Evento acontece em três palcos simultâneos ao longo de um fim de semana no parque da cidade.',
    category: 'Entretenimento',
    categorySlug: 'entretenimento',
    image: 'https://loremflickr.com/700/460/musicfestival,crowd',
    imageAlt: 'Público em festival de música',
    time: '8 horas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: null,
    body: [
      'A organização do festival de inverno divulgou nesta quinta-feira a programação completa da edição deste ano, que reúne artistas locais e nomes de projeção nacional em três palcos simultâneos.',
      'O evento acontece ao longo de um fim de semana no parque municipal, com estrutura de praça de alimentação e área kids durante o período diurno.',
      'Os ingressos já estão à venda no site oficial do festival, com valores diferenciados para os três dias de programação.'
    ]
  },
  {
    slug: 'hospital-regional-uti-pediatrica',
    title: 'Hospital regional amplia leitos de UTI após reforma na ala pediátrica',
    dek: 'Unidade passa a contar com dez novos leitos e equipamento de imagem atualizado.',
    category: 'Cidades',
    categorySlug: 'cidades',
    image: 'https://loremflickr.com/700/460/hospital,healthcare',
    imageAlt: 'Corredor de hospital',
    time: '3 horas atrás',
    readTime: '4 min de leitura',
    featured: false,
    trending: null,
    body: [
      'O hospital regional concluiu nesta semana a reforma da ala pediátrica, ampliando em dez o número de leitos de UTI disponíveis para atendimento infantil.',
      'A obra também trouxe um novo equipamento de imagem, que deve reduzir o tempo de espera por exames considerados prioritários pela equipe médica.',
      'Segundo a direção do hospital, a expectativa é que a unidade absorva parte da demanda hoje encaminhada para hospitais de outras cidades da região.'
    ]
  },
  {
    slug: 'safra-graos-cresce-7',
    title: 'Safra de grãos deve crescer 7% em relação ao ano passado, aponta levantamento',
    dek: 'Boas condições climáticas e uso de tecnologia no plantio impulsionam estimativa para o próximo ciclo.',
    category: 'Brasil',
    categorySlug: 'brasil',
    image: 'https://loremflickr.com/700/460/wheatfield,harvest',
    imageAlt: 'Plantação de grãos em época de colheita',
    time: '5 horas atrás',
    readTime: '4 min de leitura',
    featured: false,
    trending: null,
    body: [
      'Levantamento divulgado nesta semana por entidades do setor agrícola aponta crescimento de 7% na safra de grãos da região em relação ao ciclo anterior.',
      'Entre os fatores citados para o resultado estão condições climáticas mais favoráveis ao longo do plantio e a adoção crescente de tecnologia de monitoramento nas lavouras.',
      'Produtores rurais ouvidos pela reportagem avaliam o cenário com cautela, citando a variação do preço internacional das commodities como principal risco para a rentabilidade da safra.'
    ]
  },
  {
    slug: 'atleta-convocada-selecao-atletismo',
    title: 'Atleta da cidade é convocada para seletiva da equipe nacional de atletismo',
    dek: 'Corredora de 22 anos disputa vaga nos 400m com barreiras após bater recorde regional.',
    category: 'Esportes',
    categorySlug: 'esportes',
    image: 'https://loremflickr.com/700/460/runningtrack,athlete',
    imageAlt: 'Atleta treinando em pista de atletismo',
    time: '7 horas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: null,
    body: [
      'A corredora de 22 anos, natural da cidade, foi convocada para a seletiva da equipe nacional de atletismo na prova dos 400 metros com barreiras.',
      'A convocação veio depois de a atleta bater o recorde regional da categoria no último campeonato estadual, disputado no início do mês.',
      'A seletiva acontece no próximo mês, em centro de treinamento na capital, e definirá os nomes que representarão o país em competições internacionais na próxima temporada.'
    ]
  },
  {
    slug: 'terminal-rodoviario-fim-de-ano',
    title: 'Novo terminal rodoviário deve ficar pronto até o fim do ano',
    dek: 'Obra está com 70% de execução concluída, segundo a secretaria de infraestrutura.',
    category: 'Notícias',
    categorySlug: 'noticias',
    image: 'https://loremflickr.com/700/460/busterminal,construction',
    imageAlt: 'Obra de terminal rodoviário em construção',
    time: '5 semanas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: 1,
    body: [
      'A obra do novo terminal rodoviário atingiu 70% de execução e deve ser concluída até o fim do ano, segundo balanço divulgado pela secretaria de infraestrutura.',
      'O novo espaço vai substituir o terminal atual, considerado pequeno para o volume de passageiros que circula pela cidade nos períodos de maior movimento.',
      'Entre as novidades estão mais plataformas de embarque, praça de alimentação coberta e um sistema de painéis digitais com horários em tempo real.'
    ]
  },
  {
    slug: 'bairro-historico-revitalizacao-fachadas',
    title: 'Bairro histórico ganha projeto de revitalização de fachadas',
    dek: 'Iniciativa vai restaurar cerca de 40 imóveis ao longo da rua principal do bairro.',
    category: 'Cidades',
    categorySlug: 'cidades',
    image: 'https://loremflickr.com/700/460/oldbuildings,street',
    imageAlt: 'Fachadas de casarões antigos em rua histórica',
    time: '5 semanas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: 2,
    body: [
      'Um projeto de revitalização de fachadas vai restaurar cerca de 40 imóveis ao longo da rua principal do bairro histórico, um dos pontos mais procurados por visitantes na cidade.',
      'A iniciativa é resultado de parceria entre a prefeitura e associações de moradores, e prevê pintura, recuperação estrutural e iluminação cênica para os casarões mais antigos.',
      'As obras devem começar no próximo trimestre e serão feitas em etapas, sem necessidade de interdição total da via.'
    ]
  },
  {
    slug: 'clube-anuncia-novo-tecnico',
    title: 'Clube anuncia contratação de novo técnico para a próxima temporada',
    dek: 'Comandante chega com a missão de reformular o time visando o acesso.',
    category: 'Esportes',
    categorySlug: 'esportes',
    image: 'https://loremflickr.com/700/460/soccer,coach',
    imageAlt: 'Técnico de futebol observando o time durante treino',
    time: '5 semanas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: 3,
    body: [
      'O clube confirmou nesta semana a contratação de um novo técnico para comandar a equipe na próxima temporada, com a missão declarada de reformular o elenco visando o acesso.',
      'O novo comandante já dirigiu equipes da região em temporadas anteriores e chega com carta branca da diretoria para negociar reforços durante a janela de transferências.',
      'A apresentação oficial ao elenco está marcada para a próxima semana, no centro de treinamento do clube.'
    ]
  },
  {
    slug: 'comercio-espera-aumento-vendas',
    title: 'Comércio local espera aumento de 15% nas vendas do mês',
    dek: 'Expectativa é impulsionada por datas comemorativas e campanhas promocionais no período.',
    category: 'Notícias',
    categorySlug: 'noticias',
    image: 'https://loremflickr.com/700/460/shoppingstreet,retail',
    imageAlt: 'Movimento de pessoas em rua de comércio',
    time: '5 semanas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: 4,
    body: [
      'Associações de lojistas da cidade projetam crescimento de 15% nas vendas ao longo deste mês, impulsionado por datas comemorativas e por campanhas promocionais organizadas em conjunto pelo comércio local.',
      'O otimismo aparece em pesquisa realizada com mais de 200 estabelecimentos do centro e dos principais bairros comerciais da cidade.',
      'Parte dos lojistas também aposta em vendas pela internet como reforço ao movimento das lojas físicas neste período.'
    ]
  },
  {
    slug: 'delegacao-comercial-parcerias',
    title: 'Delegação comercial visita região em busca de novas parcerias',
    dek: 'Comitiva se reuniu com empresários locais para discutir oportunidades de investimento.',
    category: 'Mundo',
    categorySlug: 'noticias',
    image: 'https://loremflickr.com/700/460/businessmeeting,handshake',
    imageAlt: 'Reunião entre empresários em ambiente corporativo',
    time: '5 semanas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: 5,
    body: [
      'Uma comitiva formada por representantes comerciais de outros estados visitou a região nesta semana em busca de novas parcerias de investimento com empresas locais.',
      'Durante a visita, a delegação se reuniu com empresários de diferentes setores, com destaque para o agronegócio e a indústria de transformação.',
      'Segundo organizadores do encontro, a expectativa é que os primeiros acordos comerciais sejam anunciados ainda neste semestre.'
    ]
  },
  {
    slug: 'campanha-vacinacao-prorrogada',
    title: 'Campanha de vacinação é prorrogada até o próximo domingo',
    dek: 'Prazo estendido busca ampliar a cobertura vacinal em bairros com adesão mais baixa.',
    category: 'Geral',
    categorySlug: 'noticias',
    image: 'https://loremflickr.com/700/460/vaccination,clinic',
    imageAlt: 'Posto de vacinação atendendo a população',
    time: '5 semanas atrás',
    readTime: '2 min de leitura',
    featured: false,
    trending: 6,
    body: [
      'A Secretaria de Saúde prorrogou até o próximo domingo o prazo da atual campanha de vacinação, que segue em unidades de saúde de toda a cidade.',
      'A decisão busca ampliar a cobertura em bairros que registraram adesão mais baixa nas primeiras semanas da campanha.',
      'Postos volantes também vão circular por praças e terminais de ônibus durante o fim de semana para facilitar o acesso à vacina.'
    ]
  },
  {
    slug: 'teatro-municipal-reabertura',
    title: 'Teatro municipal reabre com temporada de peças gratuitas',
    dek: 'Espaço passou por reforma estrutural e reabre as portas ao público neste mês.',
    category: 'Entretenimento',
    categorySlug: 'entretenimento',
    image: 'https://loremflickr.com/700/460/theater,stage',
    imageAlt: 'Palco de teatro',
    time: '3 horas atrás',
    readTime: '3 min de leitura',
    featured: false,
    trending: null,
    body: [
      'Depois de quase um ano fechado para reforma estrutural, o teatro municipal reabre as portas ao público neste mês com uma temporada de peças gratuitas.',
      'A programação inclui espetáculos de grupos locais e uma montagem infantil, pensada para atrair famílias aos fins de semana.',
      'Os ingressos, gratuitos, precisam ser retirados com uma hora de antecedência na bilheteria do teatro.'
    ]
  },
  {
    slug: 'banda-regional-album',
    title: 'Banda regional lança primeiro álbum após dez anos de carreira',
    dek: 'Disco de estreia reúne dez faixas autorais gravadas em estúdio local.',
    category: 'Entretenimento',
    categorySlug: 'entretenimento',
    image: 'https://loremflickr.com/700/460/band,concert',
    imageAlt: 'Banda se apresentando em show',
    time: '5 horas atrás',
    readTime: '2 min de leitura',
    featured: false,
    trending: null,
    body: [
      'Depois de dez anos de estradas e shows pela região, uma banda local finalmente lança seu primeiro álbum de estúdio, com dez faixas autorais.',
      'O disco foi gravado ao longo do último ano em um estúdio da própria cidade, com produção assinada pelos próprios integrantes do grupo.',
      'O lançamento será celebrado com um show gratuito na praça central, no próximo sábado.'
    ]
  },
  {
    slug: 'feira-gastronomica-40-expositores',
    title: 'Feira gastronômica reúne 40 expositores no fim de semana',
    dek: 'Evento ocupa a orla da cidade com food trucks, produtores locais e música ao vivo.',
    category: 'Entretenimento',
    categorySlug: 'entretenimento',
    image: 'https://loremflickr.com/700/460/foodmarket,food',
    imageAlt: 'Barracas de feira gastronômica',
    time: '7 horas atrás',
    readTime: '2 min de leitura',
    featured: false,
    trending: null,
    body: [
      'A orla da cidade recebe neste fim de semana uma feira gastronômica com 40 expositores, entre food trucks, produtores locais e pequenos empreendedores de alimentos.',
      'Além da praça de alimentação, o evento conta com apresentações de música ao vivo nos dois dias de programação.',
      'A entrada é gratuita e o evento funciona das 11h às 22h, sábado e domingo.'
    ]
  },
  {
    slug: 'documentario-historia-cidade',
    title: 'Documentário sobre a história da cidade estreia em streaming',
    dek: 'Produção reúne depoimentos de moradores antigos e material de arquivo inédito.',
    category: 'Entretenimento',
    categorySlug: 'entretenimento',
    image: 'https://loremflickr.com/700/460/cinema,film',
    imageAlt: 'Sala de cinema',
    time: '9 horas atrás',
    readTime: '2 min de leitura',
    featured: false,
    trending: null,
    body: [
      'Um documentário sobre a formação histórica da cidade estreia nesta semana em plataforma de streaming, depois de passar por festivais de cinema regionais.',
      'A produção reúne depoimentos de moradores antigos e material de arquivo até então inédito, cedido por famílias tradicionais da região.',
      'A direção do filme é assinada por uma cineasta local, que passou dois anos pesquisando e captando as imagens do projeto.'
    ]
  }
];
