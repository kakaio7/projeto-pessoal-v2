const prompt = require("prompt-sync")()
let confirmacao
let raca = [
  {
    id: 1,
    raca: "Saiyajin",
    origem: "Planeta Vegeta, com alta gravidade",
    habilidade: "Super força, velocidade, capacidade de voar e se transformar em Super Saiyajin e outras formas evoluídas",
    personalidade: "Muitos Saiyajins são conhecidos por sua arrogância e sede de batalha, sentindo-se superiores a outras raças",
    transformacoes: "Super Saiyajin,Super Saiyajin 2, Super Saiyajin 3, Super Saiyajin God, Super Saiyajin Blue, Super Saiyajin Rose, Super Saiyajin Blue Evolution, Instinto Superior Incompleto, Instinto Superior Completo",
  },
  {
    id: 2,
    raca: "Namekuseijin",
    origem: "A raça se originou em Namekusei e, em algumas histórias, foram encontrados em outros planetas como Nova Namekusei e a Terra",
    habilidade: "Além da regeneração, alguns Namekuseijins podem usar habilidades mágicas como a criação das Esferas do Dragão e outras habilidades relacionadas à cura",
    personalidade: "Os Namekuseijins são, em geral, uma raça pacífica, sábia",
    transformacoes: "Os Namekuseijins não possuem transformações",
  },
  {
    id: 3,
    raca: "Majin",
    origem: "Criado há milhões de anos. Inicialmente descrito como uma entidade maléfica e caótica. Posteriormente, o lore foi ajustado para indicar que ele existia desde sempre como uma força natural do caos",
    habilidade: "Regeneração, absorção de energia e de outros seres, manipulação da matéria (podem se transformar em vários objetos) e técnicas de cura",
    personalidade: "Ingênuos e infantis Alegres, brincalhões e despreocupados Gostam de comer, principalmente doces Costumam ser pacientes e amigáveis",
    transformacoes: "Kid Buu, Fat Buu, Super Buu, absorções; Purification nos jogos",
  },
  {
    id: 4,
    raca: "Shin-Jin",
    origem: "Os Shin-jin nascem no planeta Kaishin, cuja  localização exata no universo é desconhecida",
    habilidade: "Além da força física, os Shin-jin podem desenvolver habilidades únicas, como as técnicas de teletransporte e cura dos Kaios",
    personalidade: "Calmos, sábios, disciplinados, curiosos sobre os mortais e geralmente bondosos. Têm forte senso de responsabilidade cósmica, mas às vezes podem ser ingênuos ou subestimar ameaças. Kaioshins costumam agir com empatia e prudência, enquanto Shin-Jins comuns são mais humildes e curiosos",
    transformacoes: "Shin-Jin Comum → pode se tornar um Kaio Fruto Dourado → Shin-Jin destinado a se tornar um Kaioshin  Kaio / Kaioshin → Forma divina superior com acesso a ki sagrado Ancião Kaioshin (caso raro) → Poder ampliado e sabedoria extrema",
  },
  {
    id: 5,
    raca: "Anjo",
    origem: "São seres criados diretamente por Zeno ou pela força cosmológica que rege o multiverso, atuando sob a liderança do Grande Sacerdote (Daishinkan), que também é seu criador direto. Cada Anjo é designado para orientar e treinar um Deus da Destruição em um dos 12 universos. Eles existem desde tempos imensuráveis e não envelhecem ou morrem por causas naturais",
    habilidade: "Poder divino infinito (quando em modo não-combate), manipulação avançada de ki divino, habilidade de parar o tempo, viajar entre dimensões, teletransporte, telepatia, imortalidade funcional, capacidade de criar e apagar matéria, habilidades de combate supremo, leitura de movimentos (Ultra Instinct dominado), e uso de cajados para controlar espaço-tempo, criar campos de força, observar realidades e reconstruir planetas",
    personalidade: "Serenos, educados, neutros e extremamente disciplinados. Não demonstram emoções exageradas e seguem regras rígidas de imparcialidade. Costumam ser gentis e pacientes, mas também misteriosos e discretos. Sua moral é neutra: não interferem diretamente nos conflitos do universo, a menos que seja uma ordem superior ou necessidade absoluta",
    transformacoes: "Estado Base — onde já possuem domínio total do Ultra Instinct Modo de Treinamento — reduzem sua força para ensinar mortais ou deuses Modo Pleno (não declarado, mas implícito) — quando sua aura divina se intensifica Restrição Angelical — são proibidos de lutar seriamente; se o fizerem, deixam de existir",
  },
  {
    id: 6,
    raca: "Arcosiano",
    origem: "A origem exata é misteriosa no canon, mas sabe-se que vêm de um planeta extremamente hostil, o que explica sua resistência natural e evolução extraordinária. Eles não se reproduzem de forma conhecida (sua biologia é única), e suas linhagens costumam nascer já extremamente poderosas. Entre seus membros conhecidos estão Freeza, Cooler, King Cold e Frost (Universo 6)",
    habilidade: "Força física massiva, resistência extrema, controle avançado de ki, alta capacidade de sobrevivência no espaço, recuperação rápida, habilidade natural de conter ou liberar poder em formas específicas, e possibilidade de alcançar níveis absurdos de poder com treinamento mínimo. Seu corpo se adapta extremamente rápido a estresse e evolução, permitindo saltos de força quase instantâneos",
    personalidade: "Arcosianos tendem a ser frios, arrogantes, calculistas e dominadores. Muitos membros da raça têm personalidade cruel, orgulhosa e confiante demais. Porém, nem todos são malignos por natureza — Frost, por exemplo, consegue simular gentileza, mesmo com intenções duvidosas. São inteligentes, estratégicos e possuem grande ambição e senso de superioridade",
    transformacoes: "Arcosianos podem se transformar para aumentar seu poder, com multiplicadores que variam de 2 (segunda forma) a 15x (forma de aumento)",

  },
  {
    id: 7,
    raca: "Androide",
    origem: "As origens variam, mas todos são resultado de engenharia tecnológica ou biológica avançada",
    habilidade: "Força sobre-humana, resistência imensa, energia ilimitada (não se cansam), velocidade aprimorada, sensores internos, inteligência artificial ou aumentada, capacidade de absorver energia (alguns modelos), técnicas incorporadas, potência de combate constante independente de desgaste, e em certos casos, evolução biológica (Cell), fusão tecnológica ou regeneração",
    personalidade: "Alguns podem ser gentis e protetores (Nº 16 e Nº 18), enquanto outros podem ser hostis e letais (Nº 19, Nº 20)",
    transformacoes: "Androides padrão não se transformam como Saiyajins, mas podem evoluir através de upgrades, absorção ou remodelagem",
  },
  {
    id: 8,
    raca: "Humano",
    origem: "Originam-se do planeta Terra. São uma das raças mais antigas e numerosas do mundo de Dragon Ball. Apesar de fisicamente mais fracos que outras raças alienígenas, possuem grande adaptabilidade, criatividade e capacidade de treinamento. Alguns humanos possuem linhagens místicas (monjes, artes marciais antigas, escolas especializadas) que lhes permitem alcançar níveis elevados de poder",
    habilidade: "Potencial de aprendizado muito alto, domínio de artes marciais, habilidade de manipular ki (para quem treina), criatividade em combate",
    personalidade: "gentis, determinados, corajosos, ambiciosos, competitivos, medrosos, heroicos ou egoístas. Sua principal característica é a versatilidade: são capazes tanto de grandes feitos de bondade quanto de atitudes egoístas ou destrutivas. Tendem a ser emocionais, curiosos e sociáveis, valorizando vínculos pessoais e disciplina marcial",
    transformacoes: "Apesar de não terem transformações reais, humanos treinados podem alcançar níveis surpreendentes",
  },
  {
    id: 9,
    raca: "Dragão",
    origem: "Os Dragões Divinos são criados a partir de um “Deus Criador” (Namekuseijin do Clã Dragão), como Dende ou o Grande Patriarca. Eles são manifestações físicas da magia das Esferas do Dragão. Já os Dragões Naturais (como Shenron de DB clássico ou dragões selvagens) surgem de fenômenos místicos, energias ancestrais ou forças antigas do planeta",
    habilidade: "Magia avançada Manipulação de energia divina Conceder desejos (o poder depende do criador e das Esferas correspondentes) Telepatia e onisciência limitada Capacidade de recriar, ressuscitar, destruir ou alterar matéria Resistência altíssima Capacidade de existir entre dimensões (no caso de Dragões superiores)",
    personalidade: "No geral, dragões divinos agem com neutralidade, respeito e rigidez de regras",
    transformacoes: "Dragões não evoluem como Saiyajins, mas podem existir em versões “superiores” dependendo da magia e do criador",
  },
  {
    id: 10,
    raca: "Animal",
    origem: "Originam-se de diversos planetas, incluindo a Terra e mundos alienígenas. São espécies naturais que evoluíram de forma biológica ou mágica. Alguns animais têm inteligência elevada por fatores místicos ou experimentos (como Puar, Oolong ou criaturas de Planeta Namek)",
    habilidade: "Agilidade e sentidos aguçados (olfato, audição, visão) Força natural variada conforme espécie Habilidades físicas especiais: voo, natação, camuflagem, escalada Algumas espécies possuem poderes únicos ou mágicos (como fala, transformação ou manipulação de ki, em casos raros) Sobrevivência em ambientes extremos Comunicação limitada (gritos, sinais, linguagem própria ou telepatia, dependendo do animal)",
    personalidade: "Instintivos e territoriais Protetores e leais (como animais de estimação ou aliados) Brincalhões ou curiosos Em casos especiais (Puar, Oolong, Korin), inteligentes, astutos e capazes de empatia com humanos e outras raças  ",
    transformacoes: "No geral, animais dependem de magia, mutação ou evolução artificial para alcançar poderes comparáveis a guerreiros",
  },
  {
    id: 11,
    raca: "Ogro",
    origem: "Originam-se de mundos selvagens ou tribos isoladas em vários planetas. Costumam viver em florestas, montanhas ou regiões hostis. Sua biologia favorece força bruta e resistência extrema, mas geralmente possuem inteligência limitada. Em algumas mídias, ogros podem ser fruto de magia ou experimentos (não canon), aumentando ainda mais sua força natural",
    habilidade: "Força física colossal Resistência e durabilidade superiores Agilidade surpreendente para seu tamanho (em alguns casos) Capacidade de causar destruição massiva com ataques físicos Alguns possuem habilidades místicas limitadas (magia de choque, fogo ou manipulação de energia) Sobrevivência em ambientes extremos Regeneração limitada em certos tipos ou versões mágicas",
    personalidade: "Instintivos e agressivos Territorialistas e protetores de seu grupo ou território Têm senso de hierarquia baseado na força Podem ser ingênuos ou facilmente manipuláveis Alguns ogros inteligentes (raros) demonstram curiosidade ou até lealdade a aliados",
    transformacoes: "Ogro não possui transformações",
  },
  {
    id: 12,
    raca: "Homem Peixe",
    origem: "Originam-se de oceanos e rios de vários planetas, incluindo a Terra. São uma raça anfíbia, adaptada tanto à vida subaquática quanto à superfície, com biologia que permite nadar em alta velocidade e respirar debaixo d’água. Alguns podem ter linhagens especiais ou habilidades mágicas ligadas ao mar",
    habilidade: "Força física superior à média humana Resistência e durabilidade aumentadas Velocidade e agilidade na água excepcionais Capacidade de respirar debaixo d’água Habilidades especiais ligadas ao ambiente aquático (golpes de cauda, respingos, correntes, controle de água) Algumas linhagens possuem habilidades de manipulação de ki ou técnicas místicas Sentidos aguçados para detectar presas ou inimigos no mar",
    personalidade: "Leais e honoráveis, valorizando família e tribos Corajosos e determinado sem combate Protetores do ambiente marinho Geralmente gentis com outras raças, mas podem ser cautelosos com estranhos Alguns são mais agressivos e territoriais dependendo do habitat ou da cultura local",
    transformacoes: "Homens-Peixe não possuem transformaçõe",
  },
  {
    id: 13,
    raca: "Alpha-Seijin",
    origem: "Planeta Alpha",
    habilidade: "Força e velocidade superiores aos humanos comuns Resistência aumentada Controle de ki aprimorado Inteligência elevada e raciocínio estratégico Capacidade de integrar tecnologia e corpo (implantes, armas internas, sensores)  Algumas variantes podem voar, disparar rajadas de energia ou manipular equipamentos com ki Recuperação mais rápida do que humanos normais",
    personalidade: "Racionais, calculistas e disciplinados Geralmente éticos e voltados para missão ou dever Cautelosos em combate, evitando desperdício de energia Alguns podem ser frios ou arrogantes, dependendo da linhagem ou treinamento Valorizam conhecimento, progresso científico e aprimoramento contínuo",
    transformacoes: "Alpha Seijin não possuem transformações",
  },
  {
    id: 14,
    raca: "Ankoku-Seijin",
    origem: " Planeta Ankoku (Planet Ankoku), também conhecido como “Estrela Escura” — localiza-se em uma região extremamente escura do Universo 7",
    habilidade: "Absorção de Luz (Light Eating): Capacidade de absorver energia luminosa — inclusive Ki ou aura — do ambiente ou adversários. Contudo, o consumo excessivo pode levar a uma explosão interna fatal Extensão de Garras (Claw Extension): Lâminas incrustadas nos ossos do braço que podem se estender e serem usadas como armas de perfuração",
    personalidade: "",
    transformacoes: "",
  },
  {
    id: 15,
    raca: "Apur",
    origem: "Desconhecido",
    habilidade: "Possivelmente capaz de voar",
    personalidade: "Misteriosos, furtivos e cautelosos Cautelosos com estranhos e altamente estratégicos Frio e calculista, muitas vezes manipuladores Tendem a agir isolados, mas podem trabalhar em grupos com hierarquia Possuem senso de honra distorcido — lealdade apenas a aliados confiáveis ou objetivos próprios",
    transformacoes: "Ankoku Seijin não possuem transformações",
  },
  {
    id: 16,
    raca: "Arliano",
    origem: "Arlia, localizado na Galáxia Norte, governado inicialmente por um tirano chamado Rei Moai  O planeta foi destruído por Vegeta e Nappa a caminho da Terra, após libertar a população da tirania de Moai",
    habilidade: "Possivelmente capaz de voar",
    personalidade: "Orgulhosos e determinados Altamente disciplinados e leais a líderes ou códigos de honra Competitivos, valorizam força e habilidade em combate Estratégicos e calculistas Podem ser arrogantes ou reservados, dependendo do indivíduo",
    transformacoes: "Arlianos não possuem transformações",
  },
  {
    id: 17,
    raca: "Bas",
    origem: "Bas, no Universo 7",
    habilidade: "Força física elevada e resistência natural Velocidade e reflexos aprimorados Manipulação básica ou avançada de ki Treinamento marcial desde jovens Habilidade de adaptação em combate Algumas variantes possuem habilidades especiais ou técnicas únicas",
    personalidade: "Guerreiros orgulhosos e competitivos Determinados e focados em aperfeiçoar suas habilidades Estratégicos e inteligentes em batalha Podem ser agressivos ou leais a seus aliados, dependendo da hierarquia e cultura",
    transformacoes: "A raça Bas não possui transformações",
  },
  {
    id: 18,
    raca: "Beenz",
    origem: "Originam-se de planetas com condições extremas, onde apenas os mais fortes sobrevivem. Sua biologia foi adaptada para combate, com resistência natural a ambientes hostis e habilidades físicas superiores. Alguns Beenz possuem linhagens ancestrais ligadas a guerreiros lendários do universo",
    habilidade: "Força e resistência sobre-humanas Velocidade e reflexos aprimorados Capacidade de manipular ki e energia de combate Treinamento marcial natural desde jovens Sobrevivência em condições extremas (gravitacionais, atmosféricas, térmicas)   Alguns possuem técnicas especiais ou habilidades únicas ligadas à linhagem",
    personalidade: "Guerreiros orgulhosos, competitivos e ambiciosos Determinados e disciplinados em treino e combate Estratégicos, com raciocínio rápido em batalha Podem ser arrogantes ou reservados, dependendo do status social ou experiência Valorizam força, honra e respeito dentro da hierarquia de sua raça",
    transformacoes: "Beenz não possuem transformações",
  },
  {
    id: 19,
    raca: "Beppa-Seijin",
    origem: "Os Beppa-seijins são originários do planeta Beppa, que foi conquistado por Cooler e renomeado como Cooler No. 256. Após a dominação de Cooler, muitos Beppa-seijins passaram a trabalhar para ele. Com a morte de Cooler, os sobreviventes se dispersaram por diversos planetas, incluindo a Terra, onde vivem até os dias atuais",
    habilidade: "Força física superior à média humanoide Velocidade e agilidade aprimoradas Manipulação de ki e energia de combate Inteligência elevada e raciocínio estratégico   Resistência a ambientes extremos Capacidade de aprender técnicas avançadas rapidamente Alguns possuem habilidades especiais ligadas à tecnologia ou poderes naturais",
    personalidade: "Racionais, calculistas e disciplinados Valorizam inteligência, treinamento e progresso pessoal Competitivos e determinados Podem ser frios ou reservados, dependendo do contexto Leais a aliados de confiança e altamente estratégicos em combate",
    transformacoes: "Beppa Seijin não possuem",
  },
  {
    id: 20,
    raca: "Boter",
    origem: "Originam-se de planetas com gravidade elevada e ecossistemas hostis, o que favoreceu o desenvolvimento de força física extrema e resistência natural. São conhecidos como guerreiros natos, com tradições de combate e disciplina marcial. Algumas mídias derivadas sugerem que descendem de linhagens antigas de campeões planetários",
    habilidade: "Força e resistência acima da média das raças humanoides Velocidade e reflexos aprimorados para seu porte físico Manipulação básica de ki para ataques e defesa Treinamento marcial desde jovens Capacidade de sobreviver em ambientes extremos Alguns possuem técnicas especiais ou habilidades únicas ligadas à sua linhagem",
    personalidade: "Guerreiros orgulhosos e disciplinados Determinados e competitivos em combate  Estratégicos e cautelosos Podem ser agressivos ou leais, dependendo de hierarquia e cultura Valorizam força, honra e respeito entre os iguais",
    transformacoes: "Boter não possuem transformações",
  },
  {
    id: 21,
    raca: "Fada",
    origem: "Originam-se de mundos mágicos ou dimensões encantadas, geralmente ligados a forças naturais. São seres pequenos ou humanoides, com conexão profunda à natureza e à magia do ambiente. Algumas fadas surgem de criação divina ou por manifestações de energia espiritual pura",
    habilidade: "Manipulação de magia natural ou energia espiritual Capacidade de voar (às vezes com asas) Habilidades curativas ou protetoras Magia elemental (água, vento, luz, etc.) Comunicação com animais e plantas Agilidade e reflexos acima da média humana Algumas podem criar ilusões, escudos mágicos ou ataques energéticos",
    personalidade: "Gentis, protetoras e empáticas Curiosas e brincalhonas, especialmente com outras raças Inteligentes e observadoras Tendem a evitar confrontos diretos, preferindo resolver problemas com diplomacia ou magia Algumas fadas mais antigas ou poderosas podem ser sérias, sábias e rígidas quanto às regras do mundo mágico",
    transformacoes: "Fadas não possuem transformações",
  },
  {
    id: 22,
    raca: "Saibaiman",
    origem: "Criados artificialmente pelos Saiyajins",
    habilidade: "Força física elevada para seu tamanho Capacidade de voar e manipular ki em ataques simples Agilidade surpreendente e reflexos rápidos Autodestruição explosiva como ataque final Capacidade de se ligar ou parasitar seres vivos (em algumas versões de experimentos) Resistência razoável, mas frágil comparado a guerreiros normais",
    personalidade: "Sem consciência ou personalidade própria; seguem instintos básicos de combate Obedientes a ordens do criador ou de seres mais poderosos Instintivamente agressivos e territoriais Não possuem moral, emoções complexas ou senso de autopreservação além do instinto",
    transformacoes: "Saibaimans não possuem transformações",
  },

]

do {
  let pergunta = parseInt(prompt(`Escolha um número de 1 a 22 para selecionar sua raça: 
1-saiyajin
2-namekuseijin
3-majin
4-shin-jin
5-anjo
6-arcosiano
7-androide
8-humano
9-dragão
10-animal
11-ogro
12-homem peixe
13-alpha-seijin
14-ankoku-seijin
15-apur
16-arliano
17-bas
18-beenz
19-beppa-seijin
20-boter
21-fada
22-saibaiman`))

  escolha(pergunta)

  function escolha(pergunta) {
    switch (pergunta) {
      case 1:
        console.log(`Id:${raca[0].id} \n Raça:${raca[0].raca} \n Planeta:${raca[0].origem} \n Habilidade:${raca[0].habilidade} Personalidade:${raca[0].personalidade} \n Formas:${raca[0].transformacoes}`)

        break
      case 2:
        console.log(`Id:${raca[1].id} \n Raça:${raca[1].raca} \n  Planeta:${raca[1].origem} \n Habilidade:${raca[1].habilidade} Personalidade:${raca[1].personalidade} \n Formas:${raca[1].transformacoes}`)

        break
      case 3:
        console.log(`Id:${raca[2].id} \n Raça:${raca[2].raca} \n  Planeta:${raca[2].origem} \n Habilidade:${raca[2].habilidade} Personalidade:${raca[2].personalidade} \n Formas:${raca[2].transformacoes}`)

        break
      case 4:
        console.log(`Id:${raca[3].id} \n Raça:${raca[3].raca} \n  Planeta:${raca[3].origem} \n Habilidade:${raca[3].habilidade} Personalidade:${raca[3].personalidade} \n Formas:${raca[3].transformacoes}`)

        break
      case 5:
        console.log(`Id:${raca[4].id} \n Raça:${raca[4].raca} \n  Planeta:${raca[4].origem} \n Habilidade:${raca[4].habilidade} Personalidade:${raca[4].personalidade} \n Formas:${raca[4].transformacoes}`)

        break
      case 6:
        console.log(`Id:${raca[5].id} \n Raça:${raca[5].raca} \n  Planeta:${raca[5].origem} \n Habilidade:${raca[5].habilidade} Personalidade:${raca[5].personalidade} \n Formas:${raca[5].transformacoes}`)

        break
      case 7:
        console.log(`Id:${raca[6].id} \n Raça:${raca[6].raca} \n  Planeta:${raca[6].origem} \n Habilidade:${raca[6].habilidade} Personalidade:${raca[6].personalidade} \n Formas:${raca[6].transformacoes}`)

        break
      case 8:
        console.log(`Id:${raca[7].id} \n Raça:${raca[7].raca} \n  Planeta:${raca[7].origem} \n Habilidade:${raca[7].habilidade} Personalidade:${raca[7].personalidade} \n Formas:${raca[7].transformacoes}`)

        break
      case 9:
        console.log(`Id:${raca[8].id} \n Raça:${raca[8].raca} \n  Planeta:${raca[8].origem} \n Habilidade:${raca[8].habilidade} Personalidade:${raca[8].personalidade} \n Formas:${raca[8].transformacoes}`)

        break
      case 10:
        console.log(`Id:${raca[9].id} \n Raça:${raca[9].raca} \n  Planeta:${raca[9].origem} \n Habilidade:${raca[9].habilidade} Personalidade:${raca[9].personalidade} \n Formas:${raca[9].transformacoes}`)

        break
      case 11:
        console.log(`Id:${raca[10].id} \n Raça:${raca[10].raca} \n  Planeta:${raca[10].origem} \n Habilidade:${raca[10].habilidade} Personalidade:${raca[10].personalidade} \n Formas:${raca[10].transformacoes}`)

        break
      case 12:
        console.log(`Id:${raca[11].id} \n Raça:${raca[11].raca} \n  Planeta:${raca[11].origem} \n Habilidade:${raca[11].habilidade} Personalidade:${raca[11].personalidade} \n Formas:${raca[11].transformacoes}`)

        break
      case 13:
        console.log(`Id:${raca[12].id} \n Raça:${raca[12].raca} \n  Planeta:${raca[12].origem} \n Habilidade:${raca[12].habilidade} Personalidade:${raca[12].personalidade} \n Formas:${raca[12].transformacoes}`)

        break
      case 14:
        console.log(`Id:${raca[13].id} \n Raça:${raca[13].raca} \n  Planeta:${raca[13].origem} \n Habilidade:${raca[13].habilidade} Personalidade:${raca[13].personalidade} \n Formas:${raca[13].transformacoes}`)

        break
      case 15:
        console.log(`Id:${raca[14].id} \n Raça:${raca[14].raca} \n  Planeta:${raca[14].origem} \n Habilidade:${raca[14].habilidade} Personalidade:${raca[14].personalidade} \n Formas:${raca[14].transformacoes}`)

        break
      case 16:
        console.log(`Id:${raca[15].id} \n Raça:${raca[15].raca} \n  Planeta:${raca[15].origem} \n Habilidade:${raca[15].habilidade} Personalidade:${raca[15].personalidade} \n Formas:${raca[15].transformacoes}`)

        break
      case 17:
        console.log(`Id:${raca[16].id} \n Raça:${raca[16].raca} \n  Planeta:${raca[16].origem} \n Habilidade:${raca[16].habilidade} Personalidade:${raca[16].personalidade} \n Formas:${raca[16].transformacoes}`)

        break
      case 18:
        console.log(`Id:${raca[17].id} \n Raça:${raca[17].raca} \n  Planeta:${raca[17].origem} \n Habilidade:${raca[17].habilidade} Personalidade:${raca[17].personalidade} \n Formas:${raca[17].transformacoes}`)

        break
      case 19:
        console.log(`Id:${raca[18].id} \n Raça:${raca[18].raca} \n  Planeta:${raca[18].origem} \n Habilidade:${raca[18].habilidade} Personalidade:${raca[18].personalidade} \n Formas:${raca[18].transformacoes}`)

        break
      case 20:
        console.log(`Id:${raca[19].id} \n Raça:${raca[19].raca} \n  Planeta:${raca[19].origem} \n Habilidade:${raca[19].habilidade} Personalidade:${raca[19].personalidade} \n Formas:${raca[19].transformacoes}`)

        break
      case 21:
        console.log(`Id:${raca[20].id} \n Raça:${raca[20].raca} \n  Planeta:${raca[20].origem} \n Habilidade:${raca[20].habilidade} Personalidade:${raca[20].personalidade} \n Formas:${raca[20].transformacoes}`)

        break
      case 22:
        console.log(`Id:${raca[21].id} \n Raça:${raca[21].raca} \n  Planeta:${raca[21].origem} \n Habilidade:${raca[21].habilidade} Personalidade:${raca[21].personalidade} \n Formas:${raca[21].transformacoes}`)

        break

    }
  }

  confirmacao = prompt("Deseja continuar? S/N").toUpperCase()
} while (confirmacao == "S")