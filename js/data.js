
const CATALOG = {
  toyota: { name: "Toyota", country: "Япония", models: [
    { slug:"camry",        name:"Camry",        years:"2006–2024", tier:3 },
    { slug:"corolla",      name:"Corolla",      years:"2000–2024", tier:2 },
    { slug:"land-cruiser", name:"Land Cruiser", years:"1998–2024", tier:4 },
    { slug:"prado",        name:"Land Cruiser Prado", years:"2002–2024", tier:4 },
    { slug:"rav4",         name:"RAV4",         years:"2005–2024", tier:3 },
    { slug:"highlander",   name:"Highlander",   years:"2007–2024", tier:3 },
    { slug:"hilux",        name:"Hilux",        years:"2005–2024", tier:3 },
  ]},
  lexus: { name: "Lexus", country: "Япония", models: [
    { slug:"rx",  name:"RX",  years:"2003–2024", tier:4 },
    { slug:"lx",  name:"LX",  years:"2007–2024", tier:4 },
    { slug:"es",  name:"ES",  years:"2006–2024", tier:4 },
    { slug:"nx",  name:"NX",  years:"2014–2024", tier:4 },
  ]},
  hyundai: { name: "Hyundai", country: "Корея", models: [
    { slug:"accent",  name:"Accent / Solaris", years:"2010–2024", tier:1 },
    { slug:"elantra", name:"Elantra",  years:"2006–2024", tier:2 },
    { slug:"sonata",  name:"Sonata",   years:"2004–2024", tier:2 },
    { slug:"tucson",  name:"Tucson",   years:"2004–2024", tier:3 },
    { slug:"santa-fe",name:"Santa Fe", years:"2006–2024", tier:3 },
    { slug:"creta",   name:"Creta",    years:"2016–2024", tier:2 },
  ]},
  kia: { name: "Kia", country: "Корея", models: [
    { slug:"rio",      name:"Rio",      years:"2005–2024", tier:1 },
    { slug:"cerato",   name:"Cerato",   years:"2004–2024", tier:2 },
    { slug:"optima",   name:"Optima / K5", years:"2010–2024", tier:2 },
    { slug:"sportage", name:"Sportage", years:"2004–2024", tier:3 },
    { slug:"sorento",  name:"Sorento",  years:"2002–2024", tier:3 },
  ]},
  vw: { name: "Volkswagen", country: "Германия", models: [
    { slug:"polo",    name:"Polo",    years:"2009–2024", tier:1 },
    { slug:"jetta",   name:"Jetta",   years:"2005–2024", tier:2 },
    { slug:"passat",  name:"Passat",  years:"2000–2024", tier:2 },
    { slug:"tiguan",  name:"Tiguan",  years:"2007–2024", tier:3 },
    { slug:"touareg", name:"Touareg", years:"2002–2024", tier:4 },
  ]},
  lada: { name: "LADA (ВАЗ)", country: "Россия", models: [
    { slug:"granta", name:"Granta",  years:"2011–2024", tier:1 },
    { slug:"vesta",  name:"Vesta",   years:"2015–2024", tier:1 },
    { slug:"niva",   name:"Niva / 4x4", years:"1995–2024", tier:1 },
    { slug:"largus", name:"Largus",  years:"2012–2024", tier:1 },
    { slug:"priora", name:"Priora",  years:"2007–2018", tier:1 },
  ]},
  nissan: { name: "Nissan", country: "Япония", models: [
    { slug:"almera",  name:"Almera",  years:"2000–2019", tier:1 },
    { slug:"qashqai", name:"Qashqai", years:"2007–2024", tier:3 },
    { slug:"x-trail", name:"X-Trail", years:"2001–2024", tier:3 },
    { slug:"patrol",  name:"Patrol",  years:"1997–2024", tier:4 },
    { slug:"teana",   name:"Teana",   years:"2003–2014", tier:2 },
  ]},
  mb: { name: "Mercedes-Benz", country: "Германия", models: [
    { slug:"c-class", name:"C-класс", years:"2000–2024", tier:4 },
    { slug:"e-class", name:"E-класс", years:"1995–2024", tier:4 },
    { slug:"s-class", name:"S-класс", years:"1998–2024", tier:4 },
    { slug:"gle",     name:"GLE / ML", years:"2005–2024", tier:4 },
    { slug:"sprinter",name:"Sprinter", years:"1995–2024", tier:5 },
  ]},
  bmw: { name: "BMW", country: "Германия", models: [
    { slug:"3-series", name:"3 серия", years:"1998–2024", tier:4 },
    { slug:"5-series", name:"5 серия", years:"1996–2024", tier:4 },
    { slug:"x5",       name:"X5",      years:"2000–2024", tier:4 },
    { slug:"x6",       name:"X6",      years:"2008–2024", tier:4 },
  ]},
  chevrolet: { name: "Chevrolet", country: "США / Узбекистан", models: [
    { slug:"cobalt",  name:"Cobalt",  years:"2012–2024", tier:1 },
    { slug:"nexia",   name:"Nexia",   years:"1996–2016", tier:1 },
    { slug:"cruze",   name:"Cruze",   years:"2009–2016", tier:2 },
    { slug:"captiva", name:"Captiva", years:"2006–2018", tier:3 },
  ]},
  mitsubishi: { name: "Mitsubishi", country: "Япония", models: [
    { slug:"lancer",   name:"Lancer",   years:"2000–2017", tier:2 },
    { slug:"outlander",name:"Outlander",years:"2003–2024", tier:3 },
    { slug:"pajero",   name:"Pajero",   years:"1999–2021", tier:3 },
    { slug:"l200",     name:"L200",     years:"2006–2024", tier:3 },
  ]},
  haval: { name: "Haval", country: "Китай", models: [
    { slug:"jolion", name:"Jolion", years:"2021–2024", tier:2 },
    { slug:"f7",     name:"F7",     years:"2019–2024", tier:3 },
    { slug:"h9",     name:"H9",     years:"2017–2024", tier:3 },
    { slug:"dargo",  name:"Dargo",  years:"2022–2024", tier:3 },
  ]},
  chery: { name: "Chery", country: "Китай", models: [
    { slug:"tiggo4",   name:"Tiggo 4 Pro", years:"2020–2024", tier:2 },
    { slug:"tiggo7",   name:"Tiggo 7 Pro", years:"2020–2024", tier:3 },
    { slug:"tiggo8",   name:"Tiggo 8 Pro", years:"2020–2024", tier:3 },
    { slug:"arrizo8",  name:"Arrizo 8",    years:"2022–2024", tier:2 },
  ]},
  gaz: { name: "ГАЗ", country: "Россия", models: [
    { slug:"gazel",      name:"ГАЗель",        years:"1994–2024", tier:5 },
    { slug:"gazel-next", name:"ГАЗель Next",   years:"2013–2024", tier:5 },
    { slug:"sobol",      name:"Соболь",        years:"1998–2024", tier:5 },
  ]},
  kamaz: { name: "КамАЗ", country: "Россия", models: [
    { slug:"5320", name:"5320 / 53212", years:"1976–2001", tier:5 },
    { slug:"65115",name:"65115",        years:"1998–2024", tier:5 },
    { slug:"5490", name:"5490 Neo",     years:"2013–2024", tier:5 },
  ]},
  ford: { name: "Ford", country: "США", models: [
    { slug:"focus",   name:"Focus",   years:"1998–2019", tier:2 },
    { slug:"mondeo",  name:"Mondeo",  years:"2000–2019", tier:2 },
    { slug:"transit", name:"Transit", years:"2000–2024", tier:5 },
    { slug:"explorer",name:"Explorer",years:"2010–2024", tier:3 },
  ]},
};

/* Базовые цены по уровню авто (₸): [лобовое, боковое, заднее, ремонт скола] */
const PRICE_BY_TIER = {
  1: [38000, 14000, 26000, 4000],
  2: [52000, 18000, 34000, 4500],
  3: [78000, 24000, 46000, 5000],
  4: [145000, 38000, 72000, 6000],
  5: [64000, 20000, 40000, 5000],
};

const INSTALL_PRICE = { wind: 15000, side: 10000, rear: 12000, chip: 0 };

const GLASS_TYPES = [
  { key:"wind", name:"Лобовое стекло",  desc:"Триплекс, с обогревом и датчиком дождя — в зависимости от комплектации", priceIdx:0, stock:true  },
  { key:"side", name:"Боковое стекло",  desc:"Переднее или заднее дверное, закалённое стекло (сталинит)",               priceIdx:1, stock:true  },
  { key:"rear", name:"Заднее стекло",   desc:"С нитями обогрева, под оригинальные крепления",                            priceIdx:2, stock:false },
  { key:"chip", name:"Ремонт скола / трещины", desc:"Заполнение фотополимером, останавливает рост трещины",             priceIdx:3, stock:true  },
];

const fmtKZT = n => n.toLocaleString("ru-RU") + " ₸";
const getParam = k => new URLSearchParams(location.search).get(k);
