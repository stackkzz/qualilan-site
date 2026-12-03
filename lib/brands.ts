// Páginas de fabricante (/marcas/[slug]): história, soluções e os produtos da marca no catálogo.
// Textos pensados para busca (nome da marca + "distribuidor", linhas de produto, aplicações).
// shortcut: "distribuidor autorizado" e "um dos principais distribuidores" foram pedidos pela Qualilan para todas
// as marcas; confirmar marca por marca com a Qualilan antes de publicar no domínio oficial.

export type Brand = {
  slug: string;
  name: string; // como aparece no site
  catalogBrand: string | null; // valor do campo "brand" dos produtos (null: marca ainda sem produtos no catálogo)
  logo: string;
  logoW: number;
  logoH: number;
  tagline: string; // subtítulo do topo
  history: string[]; // parágrafos
  solutions: { title: string; text: string }[];
  keywords: string[];
  aliases?: string[]; // outros nomes que levam para esta página (ex.: Furukawa)
};

export const brands: Brand[] = [
  {
    slug: "lightera",
    name: "Lightera",
    catalogBrand: "Lightera",
    logo: "/ref/logos/lightera2.png",
    logoW: 200,
    logoH: 46,
    aliases: ["Furukawa"],
    tagline: "Fibra óptica e cabeamento estruturado da antiga Furukawa, com a Qualilan como distribuidor autorizado.",
    history: [
      "A Lightera é a marca que reúne as operações de fibra óptica e cabeamento da Furukawa Electric nas Américas. No Brasil, ela continua o trabalho que integradores e projetistas conheceram por décadas como Furukawa: cabos ópticos, cabeamento estruturado de cobre e soluções completas para redes corporativas, data centers e provedores.",
      "As linhas Gigalan e Multilan seguem como referência em cabeamento Cat.6 e Cat.5E, com patch cords, patch panels e cabos certificados. Na parte óptica, a marca cobre do cabo ao distribuidor óptico (DIO), passando por bandejas de emenda, conectores e acessórios, além da solução LaserWay de rede óptica passiva (GPON) para ambientes corporativos.",
      "A Qualilan é distribuidor autorizado e um dos principais distribuidores Lightera (Furukawa) do Brasil, com estoque nas unidades de SP e MG e equipe técnica para especificar o projeto junto com o integrador.",
    ],
    solutions: [
      { title: "Cabeamento estruturado", text: "Cabos, patch cords e patch panels Gigalan Cat.6 e Multilan Cat.5E para redes corporativas." },
      { title: "Rede óptica", text: "Cabos ópticos, DIO, bandejas de emenda, placas LGX e ferramentas de limpeza." },
      { title: "LaserWay (GPON)", text: "Rede 100% óptica passiva para empresas, com menos cabos e menor consumo de energia." },
      { title: "Data center", text: "Infraestrutura de cabeamento de alta densidade para salas técnicas e CPDs." },
    ],
    keywords: ["Lightera", "Furukawa", "distribuidor Furukawa", "distribuidor Lightera", "Gigalan", "Multilan", "cabo Cat.6", "fibra óptica", "DIO", "LaserWay", "GPON"],
  },
  {
    slug: "ubiquiti",
    name: "Ubiquiti",
    catalogBrand: "Ubiquiti",
    logo: "/ref/logos/ubiquiti.png",
    logoW: 151,
    logoH: 46,
    tagline: "Redes Wi-Fi, switches e rádios UniFi e airMAX para empresas e provedores.",
    history: [
      "Fundada em 2005 nos Estados Unidos, a Ubiquiti ficou conhecida por levar equipamentos de rede de nível profissional a um custo acessível. Hoje está presente em empresas, escolas, hotéis, condomínios e provedores de internet do mundo todo.",
      "A plataforma UniFi reúne access points Wi-Fi 6, switches, gateways e câmeras num só painel de gerenciamento, sem licença mensal. Para enlaces de longa distância, as linhas airMAX e LiteBeam conectam prédios e cidades por rádio.",
      "A Qualilan é distribuidor autorizado e um dos principais distribuidores Ubiquiti do Brasil, com pronta entrega de access points, rádios, injetores PoE e consoles UniFi, e apoio técnico para dimensionar a rede.",
    ],
    solutions: [
      { title: "Wi-Fi corporativo UniFi", text: "Access points Wi-Fi 6 indoor e outdoor com gerenciamento centralizado." },
      { title: "Enlaces de rádio", text: "Rádios airMAX e LiteBeam para ligar unidades e levar internet a longas distâncias." },
      { title: "Gerenciamento", text: "Cloud Key e Dream Machine para controlar a rede inteira num só lugar." },
      { title: "PoE", text: "Injetores PoE e PoE+ para alimentar access points e rádios pelo cabo de rede." },
    ],
    keywords: ["Ubiquiti", "distribuidor Ubiquiti", "UniFi", "access point", "Wi-Fi 6", "airMAX", "LiteBeam", "rádio Ubiquiti", "Cloud Key"],
  },
  {
    slug: "tp-link",
    name: "TP-Link",
    catalogBrand: "TP-Link",
    logo: "/ref/logos/tp-link.png",
    logoW: 105,
    logoH: 40,
    tagline: "Switches, roteadores e soluções Omada para redes empresariais.",
    history: [
      "Fundada em 1996, a TP-Link é uma das maiores fabricantes de equipamentos de rede do mundo, presente em mais de 170 países. Começou em redes domésticas e cresceu para o mercado corporativo com linhas próprias para empresas.",
      "A linha Omada e os switches JetStream atendem redes empresariais com switches gerenciáveis, PoE+, roteadores VPN e controle centralizado, enquanto os switches não gerenciáveis resolvem expansões simples com custo baixo.",
      "A Qualilan é distribuidor autorizado e um dos principais distribuidores TP-Link do Brasil, com estoque de switches gerenciáveis, PoE e roteadores e orientação para escolher o modelo certo para cada projeto.",
    ],
    solutions: [
      { title: "Switches gerenciáveis", text: "JetStream e Omada L2/L2+ com portas SFP para redes corporativas." },
      { title: "Switches PoE", text: "PoE e PoE+ para câmeras IP, access points e telefones." },
      { title: "Roteadores", text: "Roteadores multi-WAN com VPN para empresas com mais de um link." },
      { title: "Expansão simples", text: "Switches não gerenciáveis de mesa e rack, plug and play." },
    ],
    keywords: ["TP-Link", "distribuidor TP-Link", "switch TP-Link", "Omada", "JetStream", "switch PoE", "switch gerenciável", "roteador VPN"],
  },
  {
    slug: "motorola",
    name: "Motorola Security",
    catalogBrand: "Motorola",
    logo: "/ref/logos/motorola.png",
    logoW: 147,
    logoH: 52,
    tagline: "Câmeras IP, câmeras Multi HD e gravadores com a marca Motorola.",
    history: [
      "A linha Motorola Security traz a tradição da marca Motorola para o videomonitoramento profissional, com câmeras e gravadores pensados para empresas, condomínios, indústrias e comércio.",
      "O portfólio cobre câmeras IP com análise inteligente de vídeo (reconhecimento facial, leitura de placas, contagem e cerca virtual), câmeras speed dome PTZ, câmeras Multi HD para instalações analógicas e gravadores DVR e NVR.",
      "A Qualilan é distribuidor autorizado e um dos principais distribuidores Motorola Security do Brasil, com estoque de câmeras e gravadores e apoio técnico para montar o projeto de CFTV completo, do cabo ao armazenamento.",
    ],
    solutions: [
      { title: "Câmeras IP com analíticos", text: "Reconhecimento facial, leitura de placas e detecção de intrusão." },
      { title: "Speed dome PTZ", text: "Zoom óptico e infravermelho de longo alcance para áreas abertas." },
      { title: "Multi HD", text: "Câmeras Full HD para quem já tem cabeamento coaxial." },
      { title: "Gravadores", text: "DVR e NVR de 4 a 32 canais, com analíticos no gravador." },
    ],
    keywords: ["Motorola Security", "câmera Motorola", "distribuidor Motorola", "câmera IP", "CFTV", "DVR", "NVR", "reconhecimento facial", "speed dome"],
  },
  {
    slug: "control-id",
    name: "Control iD",
    catalogBrand: "Control iD",
    logo: "/ref/logos/controlid.png",
    logoW: 132,
    logoH: 23,
    tagline: "Controle de acesso e biometria de fabricante brasileiro.",
    history: [
      "A Control iD é uma fabricante brasileira de soluções de controle de acesso, identificação e ponto, com desenvolvimento e produção no Brasil e presença em empresas, condomínios, academias e órgãos públicos.",
      "A linha de controladores de acesso reúne leitura por biometria, reconhecimento facial, cartão de proximidade, QR Code e senha, com integração por rede e software de gestão. Leitores e chaveiros completam o projeto.",
      "A Qualilan é distribuidor autorizado e um dos principais distribuidores Control iD do Brasil, e já entregou projetos com treinamento prático para a equipe técnica do cliente instalar e manter os equipamentos.",
    ],
    solutions: [
      { title: "Reconhecimento facial", text: "iDFace para acesso sem contato em portarias e salas restritas." },
      { title: "Biometria e proximidade", text: "iDFlex, iDBio e iDProx para leitura por digital e cartão." },
      { title: "Controladoras", text: "iDBox e iDTouch para portas, catracas e fechaduras." },
      { title: "Credenciais", text: "Chaveiros e cartões de proximidade 125 kHz." },
    ],
    keywords: ["Control iD", "distribuidor Control iD", "controle de acesso", "reconhecimento facial", "iDFace", "iDFlex", "biometria", "controladora de acesso"],
  },
  {
    slug: "brother",
    name: "Brother",
    catalogBrand: "Brother",
    logo: "/ref/logos/brother.png",
    logoW: 836,
    logoH: 184,
    tagline: "Rotuladores eletrônicos P-touch e fitas para identificação de rede.",
    history: [
      "Com mais de um século de história no Japão, a Brother é referência mundial em impressão e identificação. Os rotuladores eletrônicos P-touch são padrão em instalações de rede, elétricas e de telecom.",
      "Identificar cabos, patch panels, tomadas e quadros é parte da norma de cabeamento estruturado e facilita a manutenção. As fitas laminadas da Brother resistem a calor, umidade e abrasão e não desbotam com o tempo.",
      "A Qualilan é distribuidor autorizado e um dos principais distribuidores Brother do Brasil para identificação de infraestrutura, com rotuladores e fitas a pronta entrega.",
    ],
    solutions: [
      { title: "Rotuladores P-touch", text: "Modelos portáteis para identificar cabos e equipamentos em campo." },
      { title: "Fitas laminadas", text: "Fitas M e TZe em várias larguras e cores, resistentes ao tempo." },
      { title: "Identificação de rede", text: "Etiquetas para patch panels, tomadas e racks conforme a norma." },
    ],
    keywords: ["Brother", "rotulador Brother", "P-touch", "fita para rotulador", "distribuidor Brother", "identificação de cabos"],
  },
  {
    slug: "hikvision",
    name: "Hikvision",
    catalogBrand: null,
    logo: "/ref/logos/hikvision.png",
    logoW: 723,
    logoH: 92,
    tagline: "Videomonitoramento, controle de acesso e soluções de segurança eletrônica.",
    history: [
      "Fundada em 2001, a Hikvision é uma das maiores fabricantes de soluções de videomonitoramento do mundo, com câmeras, gravadores, controle de acesso, intercomunicadores e software de gestão para empresas de todos os portes.",
      "O portfólio vai de câmeras IP com inteligência artificial e tecnologias para baixa luminosidade a gravadores NVR, câmeras térmicas e sistemas completos de segurança para indústrias, varejo, logística e cidades.",
      "A Qualilan é distribuidor autorizado e um dos principais distribuidores Hikvision do Brasil e apresenta as soluções da marca em eventos como o Next Business Bauru. Fale com a equipe para montar o seu projeto.",
    ],
    solutions: [
      { title: "Câmeras IP", text: "Câmeras com inteligência artificial e imagem colorida à noite." },
      { title: "Gravadores NVR", text: "Armazenamento e gestão de vídeo para projetos de qualquer tamanho." },
      { title: "Controle de acesso", text: "Leitores faciais, controladoras e intercomunicadores." },
      { title: "Segurança integrada", text: "Software de gestão para reunir vídeo, acesso e alarmes." },
    ],
    keywords: ["Hikvision", "distribuidor Hikvision", "câmera Hikvision", "NVR Hikvision", "CFTV", "videomonitoramento", "controle de acesso Hikvision"],
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);

// Página de marca a partir do nome que aparece no site (logos dos parceiros, filtro de marca).
export function brandPageFor(name: string) {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return brands.find((b) => norm(b.name) === key || norm(b.catalogBrand ?? "") === key || b.aliases?.some((a) => norm(a) === key));
}
