/**
 * ============================================================================
 * SS AGRO - CAMADA DE DADOS E INTEGRAÇÃO DO BLOG (blog-data.js)
 * ============================================================================
 * As 4 notícias oficiais e completas do blog SS Agro com textos e imagens reais.
 */

const SSAGRO_STORAGE_KEY = 'ssagro_blog_posts_v22';
const SSAGRO_LOCAL_DIRTY_KEY = 'ssagro_blog_local_dirty_v1';
const SSAGRO_SYNC_PING_KEY = 'ssagro_blog_sync_ping_v1';
const SSAGRO_SYNC_CHANNEL_NAME = 'ssagro_blog_sync_v1';

let blogSyncChannel = null;
try {
  if (typeof BroadcastChannel !== 'undefined') {
    blogSyncChannel = new BroadcastChannel(SSAGRO_SYNC_CHANNEL_NAME);
  }
} catch (_) {}

const DEFAULT_BLOG_POSTS = [
  {
    "id": "post-1",
    "slug": "el-nino-agressivo-janela-plantio",
    "title": "El Niño Agressivo no Horizonte: Como a Distribuição de Insumos Deve Orientar a Janela de Plantio",
    "subtitle": "\"A previsibilidade climática ruiu, e a assistência técnica dos distribuidores será a principal ferramenta de blindagem do produtor contra extremos climáticos na safra.\"",
    "category": "Clima e Plantio",
    "edition": "SSAGRO 2026 - Parte 2",
    "image": "assets/blog-elnino.jpg",
    "createdAt": "2026-10-15",
    "readTime": "4 min de leitura",
    "author": "Equipe de Inteligência Agronômica SS Agro",
    "source": "Notícias Agrícolas",
    "published": true,
    "featured": true,
    "views": 492,
    "viewsHistory": [
      58,
      64,
      71,
      68,
      79,
      84,
      68
    ],
    "content": [
      "O monitoramento meteorológico global emitiu um dos alertas mais enfáticos dos últimos ciclos: as projeções climáticas atualizadas indicam que o fenômeno El Niño superou 90% de probabilidade de atingir uma intensidade severa, com fortes indicativos de permanência até o primeiro semestre do próximo ano. Essa configuração altera de forma drástica a dinâmica de chuvas no território brasileiro, projetando precipitações excessivas e concentradas na Região Sul, ao mesmo tempo em que eleva substancialmente o risco de estiagens prolongadas, ondas de calor e chuvas irregulares no Centro-Oeste, Norte e Matopiba.",
      "Para o setor de distribuição de insumos agrícolas, esse panorama não representa apenas um dado meteorológico, mas sim uma mudança completa de estratégia comercial e consultiva junto aos agricultores. O ciclo de plantio de grãos exige estabilidade de umidade no solo para a germinação uniforme e o estabelecimento inicial do estande de plantas. Com a ameaça de veranicos precoces no Cerrado e encharcamento no Sul, o calendário de semeadura não poderá ser conduzido por métodos empíricos tradicionais.",
      "Nesse contexto, os distribuidores assumem o papel indispensável de orientadores técnicos de campo. A recomendação precisa se concentrar na diversificação de cultivares, combinando ciclos precoces, médios e tardios para diluir o risco climático da lavoura ao longo das semanas. O produtor precisará de lotes de sementes com vigor excepcional para suportar eventuais períodos de estresse subito logo após a deposição no sulco.",
      "Além da genética vegetal, a nutrição e o condicionamento de solo ganham status emergencial. Solos com bom perfil radicular suportam com muito mais resiliência os dias de estiagem extrema. O fornecimento de condicionadores de solo, remineralizadores, fontes de cálcio e boro em profundidade, além do aporte preventivo de bioestimulantes à base de aminoácidos e extratos de algas, passam a ser os principais defensores fisiológicos das lavouras.",
      "Outro ponto nevrálgico envolve a logística de entrega dos distribuidores. Regiões com excesso de chuva podem enfrentar estradas vicinais intransitáveis e janelas operacionais de aplicação extremamente estreitas, exigindo que os defensivos e adubos de cobertura já estejam estocados nos galpões das fazendas bem antes da entrada do maquinário. A agilidade nas decisões e entregas será a linha divisória entre a sanidade vegetal e o prejuízo operacional.",
      "Diante do cenário desenhado, as revendas e revendedores não devem se posicionar como simples entregadores de produtos, mas sim como verdadeiros parceiros de gestão de risco. A integração entre dados climáticos, recomendação de tecnologias que atenuam estresse abiótico e alinhamento de cronograma operacional será o divisor de águas para garantir que as lavouras atravessem a força do El Niño com rentabilidade e alta produtividade."
    ]
  },
  {
    "id": "post-2",
    "slug": "nova-legislacao-fertilizantes-nacionais",
    "title": "Nova Legislação de Fertilizantes Nacionais: O Que Muda para o Estoque e as Margens dos Distribuidores",
    "subtitle": "\"A nova política de incentivo à indústria nacional de fertilizantes e bioinsumos redefine a formação de estoques e descentraliza as margens comerciais na distribuição.\"",
    "category": "Análises de Mercado",
    "edition": "SSAGRO 2026 - Parte 2",
    "image": "assets/blog-fertilizantes.jpg",
    "createdAt": "2026-10-12",
    "readTime": "5 min de leitura",
    "author": "Consultoria Tributária & Mercado SS Agro",
    "source": "Congresso em Foco",
    "published": true,
    "featured": false,
    "views": 358,
    "viewsHistory": [
      42,
      48,
      55,
      50,
      61,
      58,
      44
    ],
    "content": [
      "A sanção e regulamentação da nova legislação federal que estabelece um programa abrangente para fortalecer e ampliar a capacidade de produção nacional de fertilizantes marca um ponto de virada histórico para o agronegócio do país. O plano contempla incentivos tributários, linhas de financiamento para modernização de fábricas locais e desonerações direcionadas não apenas aos macronutrientes minerais clássicos, mas também a fertilizantes sintéticos, de origem orgânica e ao setor em franca expansão de bioinsumos.",
      "Essa medida incide diretamente sobre um dos calcanhares de Aquiles da agricultura tropical: a extrema vulnerabilidade às cotações internacionais e às oscilações logísticas marítimas de adubos nitrogenados, fosfatados e potássicos. Tradicionalmente dependente de mais de 80% de importação, o mercado nacional assiste agora ao desenho de uma cadeia de suprimentos mais próxima, ágil e competitiva.",
      "Para os distribuidores de insumos agrícolas, as consequências são amplas e imediatas. Em primeiro lugar, há uma transformação direta na estratégia de formação de estoques. Com a perspectiva de um abastecimento interno mais constante e menor exposição ao risco de fretes internacionais e flutuações cambiais, o distribuidor ganha previsibilidade na hora de firmar pedidos com as indústrias para abastecer a pré-safra.",
      "No entanto, a transição exigirá extremo rigor fiscal e de conformidade. A nova regulamentação condiciona benefícios fiscais ao cumprimento de rígidos requisitos de rastreabilidade do produto, desde a síntese da matéria-prima até a emissão da Nota Fiscal Eletrônica de venda direta ao produtor. Revendas com sistemas legados ou controle manual de lotes correm sério risco de autuações ou de perder a competitividade tributária perante concorrentes digitalizados.",
      "Outro impacto determinante reside na pressão sobre as margens comerciais. Com o avanço das indústrias nacionais de fertilizantes especiais e organominerais, a diferenciação no balcão não se dará apenas pelo volume ou pelo preço da tonelada da fórmula básica. O distribuidor que souber compor pacotes tecnológicos associando adubação mineral inteligente com bioinsumos de liberação gradual capturará maior valor agregado por hectare cultivado.",
      "Em suma, a nova legislação de fertilizantes premia a gestão moderna. Ter visibilidade em tempo real do custo médio ponderado do estoque, da carga tributária estadual incidente em cada operação de interestadualidade e da rentabilidade real por cliente será a bússola para navegar neste novo e promissor ciclo do agronegócio."
    ]
  },
  {
    "id": "post-3",
    "slug": "manejo-fisiologico-protecao-termica",
    "title": "Manejo Fisiológico e Proteção Térmica: A Nova Fronteira do Portfólio para Proteger o Potencial Produtivo da Safra",
    "subtitle": "\"Em um cenário de extremos térmicos, a proteção contra radiação e estresse fisiológico não é mais luxo, é sobrevivência do potencial genético da lavoura.\"",
    "category": "Inovações Tecnológicas",
    "edition": "SSAGRO 2026 - Parte 2",
    "image": "assets/blog-manejo.jpg",
    "createdAt": "2026-10-08",
    "readTime": "4 min de leitura",
    "author": "Pesquisa & Desenvolvimento SS Agro",
    "source": "Notícias Agrícolas",
    "published": true,
    "featured": false,
    "views": 297,
    "viewsHistory": [
      35,
      40,
      48,
      42,
      52,
      47,
      33
    ],
    "content": [
      "A agricultura de alta produtividade chegou a um ponto de inflexão em que as práticas convencionais de adubação e controle fitossanitário já não bastam para garantir tetos produtivos recordes. Com a frequência crescente de ondas de calor atípicas, radiação solar excessiva e veranicos severos durante as fases vegetativas e reprodutivas, o estresse térmico e hídrico tornou-se o principal vilão silencioso das lavouras.",
      "Diante dessa realidade, o conceito de manejo fisiológico e proteção térmica desponta como a nova fronteira de valor para o mercado de insumos. Essa nova abordagem técnica propõe proteger a cultura desde o pré-plantio e emergência radicular até os estágios críticos de floração e enchimento de grãos, utilizando uma combinação de protetores de radiação solar, indutores de resistência e bioestimulantes de nutrição foliar avançada.",
      "Para o distribuidor de insumos agrícolas, essa abordagem não é mero detalhe técnico; trata-se da principal alavanca para construir pacotes tecnológicos diferenciados no balcão de vendas. Enquanto os químicos tradicionais muitas vezes sofrem com comoditização e compressão de margens, o portfólio de especialidades fisiológicas e protetores solares agrícolas oferece diferenciação competitiva e alta rentabilidade para a revenda.",
      "A introdução de barreiras minerais e tecnologias que reduzem a temperatura superficial das folhas em até 3°C a 5°C permite que a planta continue metabolizando e acumulando fotoassimilados mesmo em dias em que os termômetros superam os 35°C. Isso evita que a lavoura feche seus estômatos precocemente, preservando a taxa de transposição hídrica e a conversão de energia em vagens e espigas.",
      "Além da eficácia biológica, os distribuidores precisam evidenciar aos clientes a compatibilidade operacional dessas tecnologias. Os produtos modernos são formulados para permitir associação segura em tanque com fungicidas e inseticidas, sem entupir bicos ou quebrar emulsões, otimizando o custo operacional de cada entrada de pulverizador na fazenda.",
      "O desafio do distribuidor durante o ciclo de plantio é antecipar a demanda. Esperar que o estresse térmico se instale visualmente na lavoura para depois vender a solução reduz drasticamente o potencial de recuperação da planta. O posicionamento de venda consultiva deve focar na prevenção e no planejamento integrado, colocando o distribuidor como o arquiteto da blindagem fisiológica da lavoura."
    ]
  },
  {
    "id": "post-4",
    "slug": "consumo-interno-milho-aquecido-barter",
    "title": "Consumo Interno de Milho Aquecido e Cautela na Comercialização: O Impacto nas Operações de Barter e Insumos da Safrinha",
    "subtitle": "\"A forte sustentação do consumo interno de milho cria a oportunidade ideal para o distribuidor estruturar operações de barter seguras e acelerar as vendas da safrinha.\"",
    "category": "Mercado & Barter",
    "edition": "SSAGRO 2026 - Parte 2",
    "image": "assets/blog-milho.jpg",
    "createdAt": "2026-10-04",
    "readTime": "5 min de leitura",
    "author": "Especialistas em Grãos & Barter SS Agro",
    "source": "Notícias Agrícolas",
    "published": true,
    "featured": false,
    "views": 418,
    "viewsHistory": [
      52,
      60,
      68,
      59,
      74,
      69,
      36
    ],
    "content": [
      "O mercado brasileiro de milho vivencia uma conjuntura singular no cenário de comercialização de grãos. A demanda doméstica pelo cereal permanece extremamente aquecida e robusta, impulsionada pelo crescimento contínuo da indústria de etanol à base de milho e pela firme demanda das cadeias de proteína animal (avicultura e suinocultura). No entanto, analistas de mercado apontam que os produtores continuam cautelosos e com ritmo de comercialização mais lento do que a média histórica, retendo lotes na expectativa de patamares de preços mais remuneradores.",
      "Essa postura de compasso de espera do agricultor repercute diretamente nos balcões das revendas de insumos agrícolas. Quando o produtor desacelera a venda dos seus grãos da safra disponível ou da futura, ele posterga simultaneamente a contratação e o fechamento dos pacotes de sementes, híbridos de milho, adubação de cobertura nitrogenada e defensivos necessários para a próxima safrinha.",
      "É exatamente nesse ponto que a inteligência financeira e de crédito do distribuidor precisa entrar em campo. Em vez de aguardar passivamente a decisão do cliente, o momento é ideal para desenhar e oferecer operações de barter flexíveis e bem estruturadas. Com o consumo interno sólido oferecendo um piso de suporte contra quedas desordenadas de preço, o risco da troca grão-insumo torna-se muito mais administrável.",
      "A estruturação de CPRs (Cédulas de Produto Rural) físicas ou financeiras atreladas a travas de preço pode destravar negociações que estavam congeladas. O distribuidor que possui parceria com tradings, usinas de etanol de milho regionais e cooperativas de proteína animal consegue intermediar a garantia de entrega da produção do cliente, convertendo o milho retido em adubo e híbridos de alta tecnologia colocados na fazenda.",
      "Ademais, garantir a encomenda de sementes de milho com antecedência é crucial para assegurar a janela ideal de plantio após a colheita da soja. Quem planta a safrinha fora do período ideal corre riscos climáticos drásticos com o fim das chuvas no outono. O atraso na compra pode resultar na falta de híbridos de ciclo superprecoce mais adaptados e demandados.",
      "Portanto, o canal de distribuição que conseguir alinhar assistência agronômica de ponta com engenharia financeira de proteção de preços (hedge e barter) conseguirá não apenas fechar negócios em um mercado travado, mas também blindar a carteira de recebíveis, convertendo a demanda interna de milho em solidez econômica para seus negócios."
    ]
  }
];

function inferSourceName(rawUrl) {
  const value = String(rawUrl || '').trim();
  if (!value) return '';
  try {
    const parsed = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
    const knownPortals = {
      'noticiasagricolas.com.br': 'Notícias Agrícolas',
      'canalrural.com.br': 'Canal Rural',
      'globorural.globo.com': 'Globo Rural',
      'agrolink.com.br': 'Agrolink',
      'congressoemfoco.uol.com.br': 'Congresso em Foco',
      'conab.gov.br': 'CONAB',
      'embrapa.br': 'Embrapa',
      'cepea.esalq.usp.br': 'CEPEA / Esalq',
      'agrural.com.br': 'AgRural',
      'scotconsultoria.com.br': 'Scot Consultoria',
      'comprerural.com': 'Compre Rural',
      'agrofynews.com.br': 'Agrofy News',
      'g1.globo.com': 'G1 Agro',
      'valor.globo.com': 'Valor Econômico',
      'estadao.com.br': 'Estadão Agro',
      'forbes.com.br': 'Forbes Agro'
    };
    if (knownPortals[host]) return knownPortals[host];
    const parts = host.split('.');
    const base = parts.length >= 2 ? parts[0] : host;
    return base.charAt(0).toUpperCase() + base.slice(1);
  } catch (_) {
    return '';
  }
}

function getLocalPosts() {
  try {
    const raw = localStorage.getItem(SSAGRO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (_) {}
  return DEFAULT_BLOG_POSTS;
}

function setLocalPosts(posts, isLocalOnly = false) {
  try {
    localStorage.setItem(SSAGRO_STORAGE_KEY, JSON.stringify(posts));
    if (isLocalOnly) {
      localStorage.setItem(SSAGRO_LOCAL_DIRTY_KEY, '1');
    } else {
      localStorage.removeItem(SSAGRO_LOCAL_DIRTY_KEY);
    }
  } catch (_) {}
}

function slugifyText(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatDateBR(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('T')[0].split('-');
  if (parts.length !== 3) return dateStr;
  const meses = [
    'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
    'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
  ];
  const ano = parts[0];
  const mesIdx = parseInt(parts[1], 10) - 1;
  const dia = parts[2];
  return `${dia} de ${meses[mesIdx] || parts[1]}, ${ano}`;
}

const SSAgroBlog = {
  formatDateBR,
  slugifyText,
  inferSourceName,
  storageMode: 'unknown', // 'api' | 'static' | 'local'
  lastWriteSynced: true,

  notifyChange(reason = 'update') {
    const payload = { type: 'posts-updated', reason, ts: Date.now() };
    try {
      if (blogSyncChannel) {
        blogSyncChannel.postMessage(payload);
      }
    } catch (_) {}
    try {
      localStorage.setItem(SSAGRO_SYNC_PING_KEY, JSON.stringify(payload));
    } catch (_) {}
  },

  onPostsUpdated(callback) {
    if (typeof callback !== 'function') return () => {};
    const handleBroadcast = (event) => {
      if (event && event.data && event.data.type === 'posts-updated') {
        callback(event.data);
      }
    };
    const handleStorage = (event) => {
      if (event && (event.key === SSAGRO_SYNC_PING_KEY || event.key === SSAGRO_STORAGE_KEY)) {
        callback({ type: 'posts-updated', reason: 'storage', ts: Date.now() });
      }
    };
    if (blogSyncChannel) {
      blogSyncChannel.addEventListener('message', handleBroadcast);
    }
    window.addEventListener('storage', handleStorage);
    return () => {
      if (blogSyncChannel) {
        blogSyncChannel.removeEventListener('message', handleBroadcast);
      }
      window.removeEventListener('storage', handleStorage);
    };
  },

  async checkApiStatus() {
    try {
      const res = await fetch(`/api/posts?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          this.storageMode = 'api';
          return true;
        }
      }
    } catch (_) {}
    if (this.storageMode === 'unknown' || this.storageMode === 'api') {
      this.storageMode = 'static';
    }
    return false;
  },

  async getPosts() {
    // 1. Prioridade máxima: API em tempo real (/api/posts) sem cache
    try {
      const res = await fetch(`/api/posts?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          this.storageMode = 'api';
          if (data.length > 0) {
            setLocalPosts(data, false);
            return data;
          }
          // Se o arquivo blog.json do servidor existir mas estiver vazio, retorna vazio
          return data;
        }
      }
    } catch (_) {}

    // 2. Fallback para servidor estático (ex: IIS sem proxy): lê data/blog.json atualizado
    const hasLocalUnsyncedEdits = (() => {
      try {
        return localStorage.getItem(SSAGRO_LOCAL_DIRTY_KEY) === '1';
      } catch (_) {
        return false;
      }
    })();

    if (!hasLocalUnsyncedEdits) {
      try {
        const staticRes = await fetch(`data/blog.json?t=${Date.now()}`, { cache: 'no-store' });
        if (staticRes.ok) {
          const staticData = await staticRes.json();
          if (Array.isArray(staticData) && staticData.length > 0) {
            this.storageMode = 'static';
            setLocalPosts(staticData, false);
            return staticData;
          }
        }
      } catch (_) {}
    }

    this.storageMode = hasLocalUnsyncedEdits ? 'local' : 'static';
    return getLocalPosts();
  },

  async getPublishedPosts() {
    const all = await this.getPosts();
    return all.filter((p) => p.published !== false);
  },

  async getPostByKey(key) {
    const all = await this.getPosts();
    if (!key) return all[0] || null;
    return (
      all.find((p) => p.slug === key || p.id === key) ||
      all.find((p) => p.published !== false) ||
      all[0] ||
      null
    );
  },

  async recordView(key) {
    try {
      const res = await fetch(`/api/posts/${encodeURIComponent(key)}/view`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store'
      });
      if (res.ok) {
        const result = await res.json();
        if (result && result.post) {
          this.storageMode = 'api';
          const all = getLocalPosts();
          const idx = all.findIndex((p) => p.id === result.post.id || p.slug === result.post.slug);
          if (idx !== -1) {
            all[idx] = result.post;
            setLocalPosts(all, false);
          }
          this.notifyChange('view');
          return result.post;
        }
      }
    } catch (_) {}

    const all = getLocalPosts();
    const post = all.find((p) => p.slug === key || p.id === key);
    if (post) {
      post.views = (parseInt(post.views, 10) || 0) + 1;
      if (!Array.isArray(post.viewsHistory) || post.viewsHistory.length === 0) {
        post.viewsHistory = [10, 12, 14, 15, 18, 20, post.views];
      } else {
        post.viewsHistory[post.viewsHistory.length - 1] += 1;
      }
      setLocalPosts(all, false);
      this.notifyChange('view');
      return post;
    }
    return null;
  },

  async savePost(postData) {
    const all = await this.getPosts();
    const isExisting = postData.id && all.some((p) => p.id === postData.id);

    if (!postData.slug) {
      postData.slug = slugifyText(postData.title) || `noticia-${Date.now()}`;
    }

    if (postData.sourceUrl && !postData.source) {
      postData.source = inferSourceName(postData.sourceUrl);
    }

    if (isExisting) {
      try {
        const res = await fetch(`/api/posts/${encodeURIComponent(postData.id)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(postData),
          cache: 'no-store'
        });
        if (res.ok) {
          const data = await res.json();
          this.storageMode = 'api';
          this.lastWriteSynced = true;
          await this.getPosts();
          this.notifyChange('edit');
          return data.post;
        }
      } catch (_) {}

      this.storageMode = 'local';
      this.lastWriteSynced = false;
      const idx = all.findIndex((p) => p.id === postData.id);
      if (idx !== -1) {
        if (postData.featured === true) {
          all.forEach((p, i) => {
            if (i !== idx) p.featured = false;
          });
        }
        all[idx] = { ...all[idx], ...postData };
        setLocalPosts(all, true);
        this.notifyChange('edit-local');
        return all[idx];
      }
    } else {
      const newPost = {
        id: `post-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        readTime: '4 min de leitura',
        author: 'Equipe SS Agro',
        edition: 'SSAGRO 2026 - Parte 2',
        source: '',
        sourceUrl: '',
        published: true,
        featured: false,
        views: 0,
        viewsHistory: [0, 0, 0, 0, 0, 0, 0],
        ...postData
      };

      try {
        const res = await fetch('/api/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newPost),
          cache: 'no-store'
        });
        if (res.ok) {
          const data = await res.json();
          this.storageMode = 'api';
          this.lastWriteSynced = true;
          await this.getPosts();
          this.notifyChange('create');
          return data.post;
        }
      } catch (_) {}

      this.storageMode = 'local';
      this.lastWriteSynced = false;
      if (newPost.featured) {
        all.forEach((p) => { p.featured = false; });
      }
      all.unshift(newPost);
      setLocalPosts(all, true);
      this.notifyChange('create-local');
      return newPost;
    }
  },

  async deletePost(id) {
    try {
      const res = await fetch(`/api/posts/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        cache: 'no-store'
      });
      if (res.ok) {
        this.storageMode = 'api';
        this.lastWriteSynced = true;
        await this.getPosts();
        this.notifyChange('delete');
        return true;
      }
    } catch (_) {}

    this.storageMode = 'local';
    this.lastWriteSynced = false;
    const all = getLocalPosts().filter((p) => p.id !== id && p.slug !== id);
    setLocalPosts(all, true);
    this.notifyChange('delete-local');
    return true;
  },

  async uploadImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        try {
          const res = await fetch('/api/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              filename: file.name,
              dataUrl
            })
          });
          if (res.ok) {
            const data = await res.json();
            if (data.url) {
              resolve(data.url);
              return;
            }
          }
        } catch (_) {}
        resolve(dataUrl);
      };
      reader.onerror = () => reject(new Error('Erro ao ler imagem'));
      reader.readAsDataURL(file);
    });
  },

  estimateReadTime(content, title, subtitle) {
    let text = '';
    if (Array.isArray(content)) {
      text = content.join(' ');
    } else if (typeof content === 'string') {
      text = content;
    }
    text += ' ' + (title || '') + ' ' + (subtitle || '');
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 150));
    return `${minutes} min de leitura`;
  },

  async toggleFeatured(id) {
    const all = await this.getPosts();
    const target = all.find((p) => p.id === id || p.slug === id);
    if (!target) return all;
    const willBeFeatured = !target.featured;

    all.forEach((p) => {
      if (p.id === target.id) {
        p.featured = willBeFeatured;
      } else if (willBeFeatured) {
        p.featured = false;
      }
    });

    let synced = false;
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(all),
        cache: 'no-store'
      });
      if (res.ok) synced = true;
    } catch (_) {}

    this.storageMode = synced ? 'api' : 'local';
    this.lastWriteSynced = synced;
    setLocalPosts(all, !synced);
    this.notifyChange('featured');
    return all;
  },

  async resetAllViews() {
    const all = await this.getPosts();
    all.forEach((p) => {
      p.views = 0;
      p.viewsHistory = [0, 0, 0, 0, 0, 0, 0];
    });

    let synced = false;
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(all),
        cache: 'no-store'
      });
      if (res.ok) synced = true;
    } catch (_) {}

    this.storageMode = synced ? 'api' : 'local';
    this.lastWriteSynced = synced;
    setLocalPosts(all, !synced);
    this.notifyChange('reset-views');
    return all;
  },

  async resetToDefaults() {
    const defaults = JSON.parse(JSON.stringify(DEFAULT_BLOG_POSTS));
    let synced = false;
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(defaults),
        cache: 'no-store'
      });
      if (res.ok) synced = true;
    } catch (_) {}
    this.storageMode = synced ? 'api' : 'local';
    this.lastWriteSynced = synced;
    setLocalPosts(defaults, !synced);
    this.notifyChange('reset-defaults');
    return defaults;
  }
};

window.SSAgroBlog = SSAgroBlog;
