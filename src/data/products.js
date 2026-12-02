// Altere aqui o número do WhatsApp do proprietário (apenas DDI + DDD + número, sem espaços ou traços)
export const WHATSAPP_NUMBER = "5511999999999";

export const STORE_INFO = {
  name: "Ateliê Doce Afeto",
  tagline: "Doces artesanais que transformam momentos simples em memórias.",
  description:
    "Ingredientes selecionados, receitas de família e muito carinho em cada fornada. Escolha seus favoritos e envie sua encomenda direto pelo WhatsApp, sem complicação.",
  hours: "Seg a Sáb: 09h às 19h",
  pickupInfo: "Retirada no ateliê ou entrega via motoboy",
  leadTimeInfo: "Encomendas de bolos decorados com 48h de antecedência",
};

export const CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "bolos", label: "Bolos Caseiros" },
  { id: "festas", label: "Bolos de Festa" },
  { id: "doces", label: "Docinhos & Sobremesas" },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Bolo Caseiro de Cenoura com Chocolate",
    category: "bolos",
    price: 38.0,
    unit: "un",
    description:
      "Massa fofinha e úmida de cenoura fresca com cobertura cremosa de chocolate meio amargo.",
    image: "/images/bolo-cenoura.png",
  },
  {
    id: 2,
    name: "Bolo Caseiro de Chantininho",
    category: "bolos",
    price: 45.0,
    unit: "un",
    description:
      "Bolo fofinho com cobertura cremosa de chantininho, decorado com carinho para adoçar o seu dia.",
    image:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Bolo de Chocolate com Frutas Vermelhas",
    category: "festas",
    price: 125.0,
    unit: "bolo (1,5kg)",
    description:
      "Massa amanteigada de cacau 50%, recheio trufado e finalização com morangos e amoras frescas.",
    image: "/images/bolo-chocolate-frutas-vermelhas.png",
  },
  {
    id: 4,
    name: "Bolo Red Velvet com Cream Cheese",
    category: "festas",
    price: 135.0,
    unit: "bolo (1,5kg)",
    description:
      "Camadas aveludadas de massa vermelha suave intercaladas com cobertura leve de cream cheese.",
    image:
      "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Caixa com 25 Brigadeiros Gourmet",
    category: "doces",
    price: 68.0,
    unit: "caixa",
    description:
      "Brigadeiros enrolados à mão com chocolate belga, confeitos variados e forminhas especiais.",
    image: "/images/caixa-brigadeiros.png",
  },
  {
    id: 6,
    name: "Torta de Limão Siciliano",
    category: "doces",
    price: 78.0,
    unit: "torta",
    description:
      "Base crocante de biscoito amanteigado, creme cítrico equilibrado e merengue levemente maçaricado.",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=80",
  },
];
