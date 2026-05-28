import { useState, useMemo } from "react";
import { 
  Pizza as PizzaIcon, 
  MapPin, 
  Clock, 
  Phone, 
  ShoppingBag, 
  ArrowRight, 
  Search, 
  Share2, 
  ChevronRight, 
  Check, 
  ExternalLink, 
  Menu, 
  X, 
  Info, 
  Sparkles, 
  Instagram, 
  Smartphone,
  MessageCircle,
  TrendingUp,
  Award,
  ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ==========================================
// CARTA COMPLETA DE PIZZAS TRADICIONALES
// ==========================================
const PIZZAS_TRADICIONALES = [
  { nro: 1, nombre: "Muzzarella", precios: { molde: "28.300", grande: "22.400", chica: "15.400", indiv: "8.400" } },
  { nro: 2, nombre: "Anchoas", precios: { molde: "31.000", grande: "25.100", chica: "18.800", indiv: "12.600" } },
  { nro: 3, nombre: "Mixta", precios: { molde: "29.700", grande: "23.800", chica: "15.700", indiv: "9.100" } },
  { nro: 4, nombre: "Fugazza", precios: { molde: "13.600", grande: "7.700", chica: "5.800", indiv: "3.900" } },
  { nro: 5, nombre: "Fugazza con Queso", precios: { molde: "31.100", grande: "25.200", chica: "17.500", indiv: "9.800" } },
  { nro: 6, nombre: "Fugazzeta Rellena", precios: { molde: "-", grande: "34.800", chica: "26.100", indiv: "17.400" } },
  { nro: 7, nombre: "Fugazzeta Rellena II", precios: { molde: "-", grande: "48.700", chica: "36.600", indiv: "24.400" } },
  { nro: 8, nombre: "Jamón", precios: { molde: "37.600", grande: "31.700", chica: "22.400", indiv: "13.000" } },
  { nro: 9, nombre: "Jamón y Morrones", precios: { molde: "43.200", grande: "37.300", chica: "26.600", indiv: "15.800" } },
  { nro: 10, nombre: "Ananá", precios: { molde: "43.300", grande: "37.400", chica: "33.700", indiv: "20.600" } },
  { nro: 11, nombre: "Napolitana", precios: { molde: "33.600", grande: "27.700", chica: "19.400", indiv: "11.000" } },
  { nro: 12, nombre: "Napolitana al Jamón", precios: { molde: "42.900", grande: "37.000", chica: "26.300", indiv: "15.700" } },
  { nro: 13, nombre: "Roquefort", precios: { molde: "41.000", grande: "35.100", chica: "24.900", indiv: "14.700" } },
  { nro: 14, nombre: "Provolone", precios: { molde: "51.500", grande: "45.600", chica: "32.800", indiv: "20.000" } },
  { nro: 15, nombre: "Provolone al Jamón", precios: { molde: "60.800", grande: "54.900", chica: "39.800", indiv: "24.600" } },
  { nro: 16, nombre: "Palmitos", precios: { molde: "49.500", grande: "43.600", chica: "31.300", indiv: "19.000" } },
  { nro: 17, nombre: "Palmitos al Jamón", precios: { molde: "58.800", grande: "52.900", chica: "38.300", indiv: "23.600" } },
  { nro: 18, nombre: "Sardinas", precios: { molde: "42.900", grande: "37.000", chica: "26.300", indiv: "15.700" } },
  { nro: 19, nombre: "A la Italiana", precios: { molde: "37.500", grande: "31.600", chica: "21.600", indiv: "13.000" } },
  { nro: 20, nombre: "Pizzaiola", precios: { molde: "16.200", grande: "10.300", chica: "7.700", indiv: "5.200" } },
  { nro: 21, nombre: "Siciliana", precios: { molde: "32.400", grande: "26.500", chica: "18.500", indiv: "10.500" } },
  { nro: 22, nombre: "Cuatro Quesos", precios: { molde: "60.600", grande: "54.700", chica: "39.600", indiv: "24.500" } },
  { nro: 23, nombre: "Verdura y Salsa Blanca", precios: { molde: "21.100", grande: "15.200", chica: "11.400", indiv: "7.600" } },
  { nro: 24, nombre: "Española", precios: { molde: "44.200", grande: "38.300", chica: "27.300", indiv: "16.300" } },
  { nro: 25, nombre: "Atún", precios: { molde: "51.000", grande: "45.100", chica: "31.700", indiv: "19.700" } },
  { nro: 26, nombre: "Canadiense con Huevo Duro", precios: { molde: "47.200", grande: "41.300", chica: "28.900", indiv: "17.800" } },
  { nro: 54, nombre: "Canadiense con Huevo Frito", precios: { molde: "52.700", grande: "46.800", chica: "33.000", indiv: "19.200" } },
  { nro: 27, nombre: "Pollo", precios: { molde: "31.400", grande: "25.500", chica: "17.700", indiv: "9.900" } },
  { nro: 30, nombre: "Champignones", precios: { molde: "44.400", grande: "38.100", chica: "27.200", indiv: "16.200" } },
  { nro: 35, nombre: "Calabresa", precios: { molde: "38.800", grande: "32.900", chica: "23.300", indiv: "13.600" } },
  { nro: 36, nombre: "Perinola", precios: { molde: "-", grande: "35.500", chica: "26.600", indiv: "17.800" } },
  { nro: 37, nombre: "Muzzarella con Anchoas", precios: { molde: "37.500", grande: "31.600", chica: "22.300", indiv: "13.000" } },
  { nro: 38, nombre: "Muzzarella al Huevo", precios: { molde: "32.500", grande: "26.600", chica: "18.200", indiv: "9.800" } },
  { nro: 39, nombre: "Muzzarella al Morrón", precios: { molde: "33.900", grande: "28.000", chica: "19.600", indiv: "11.200" } },
  { nro: 40, nombre: "Doble Muzzarella", precios: { molde: "34.000", grande: "28.100", chica: "21.100", indiv: "14.100" } },
  { nro: 41, nombre: "Romana", precios: { molde: "43.100", grande: "37.200", chica: "26.500", indiv: "15.800" } },
  { nro: 42, nombre: "Fugazza con Jamón y Queso", precios: { molde: "40.500", grande: "34.600", chica: "24.500", indiv: "14.500" } },
  { nro: 43, nombre: "Jamón y Huevo", precios: { molde: "41.700", grande: "35.800", chica: "25.100", indiv: "14.400" } },
  { nro: 44, nombre: "Roquefort al Jamón", precios: { molde: "50.300", grande: "44.400", chica: "31.900", indiv: "19.400" } },
  { nro: 45, nombre: "Margarita", precios: { molde: "29.200", grande: "23.300", chica: "16.100", indiv: "8.800" } },
  { nro: 46, nombre: "Fugazza al Roquefort", precios: { molde: "42.700", grande: "36.800", chica: "26.200", indiv: "15.600" } },
  { nro: 50, nombre: "Rúcula", precios: { molde: "55.600", grande: "49.700", chica: "35.900", indiv: "22.000" } },
  { nro: 53, nombre: "Palmitos al Jamón con Morrones", precios: { molde: "65.100", grande: "59.200", chica: "43.000", indiv: "26.800" } },
  { nro: 55, nombre: "Palmitos al Jamón con Morrón y Huevo", precios: { molde: "67.800", grande: "61.900", chica: "44.300", indiv: "28.100" } },
  { nro: 56, nombre: "Napolitana con Jamón y Huevo", precios: { molde: "48.000", grande: "42.100", chica: "29.500", indiv: "18.200" } },
  { nro: 57, nombre: "Napolitana con Jamón y Morrones", precios: { molde: "50.600", grande: "44.700", chica: "32.100", indiv: "19.500" } },
  { nro: 58, nombre: "Salchichas y Papas Pay", precios: { molde: "32.100", grande: "26.200", chica: "18.200", indiv: "10.300" } },
  { nro: 59, fontAwesome: "", nombre: "Verdura con Queso y Salsa Blanca", precios: { molde: "39.800", grande: "33.900", chica: "24.000", indiv: "14.200" } },
  { nro: 60, nombre: "Panceta y Jamón", precios: { molde: "53.700", grande: "47.800", chica: "35.900", indiv: "23.900" } },
  { nro: 61, nombre: "Choclo", precios: { molde: "30.600", grande: "24.700", chica: "17.100", indiv: "9.500" } },
  { nro: 62, nombre: "Aceitunas Negras", precios: { molde: "32.000", grande: "26.100", chica: "18.200", indiv: "10.200" } },
  { nro: 64, nombre: "Aceitunas Verdes", precios: { molde: "32.000", grande: "26.100", chica: "18.200", indiv: "10.200" } },
  { nro: 63, nombre: "Fugazza con Queso al Morrón", precios: { molde: "34.300", grande: "28.400", chica: "19.900", indiv: "11.400" } },
  { nro: 68, nombre: "Peperoni", precios: { molde: "34.100", grande: "28.200", chica: "19.700", indiv: "11.300" } },
  { nro: 69, nombre: "Fugazza con Queso y Panceta", precios: { molde: "46.200", grande: "40.300", chica: "28.800", indiv: "17.400" } },
  { nro: 70, nombre: "Fugazzeta Rellena III", precios: { molde: "-", grande: "75.400", chica: "56.600", indiv: "37.700" } }
];

// ==========================================
// CONFIGURACIÓN DEL NEGOCIO (Fácil de Editar)
// ==========================================
const CONFIG_NEGOCIO = {
  nombre: "Pizza Fax",
  slogan: "Tradición pizzera argentina de alta calidad desde 1994, al molde o a la piedra.",
  descripcionLarga: "Desde hace más de tres décadas, Pizza Fax deleita a Ituzaingó con pizzas súper abundantes, muzzarella premium de excelente estiramiento y empanadas jugosas hechas de forma tradicional con recetas de nuestro barrio.",
  whatsapp: "+5491149486465", // WhatsApp con código de país para Argentina (+54 9 11 ...)
  whatsappDisplay: "011 4948-6465",
  linkPedidosYa: "https://www.pedidosya.com.ar/restaurantes/ituzaingo/pizzeria-fax-83eb918d-a362-4b65-bedf-b88e16c42bf0-menu?search=pizzeria%20fax",
  linkTucan: "https://pedir.tucan.la/menu/pizzeriafax/Delivery",
  instagram: "https://instagram.com/pizzafax", // Opcional
  direccion: "Gdor. Mariano Acosta 49, Ituzaingó",
  direccionLink: "https://maps.google.com/?q=Gdor.+Mariano+Acosta+49,+Ituzaingo,+Provincia+de+Buenos+Aires",
  horarios: "Martes a Domingo de 19:00 a 23:30 hs",
  diasAbiertos: [2, 3, 4, 5, 6, 0], // Martes (2) a Domingo (0)
  horaApertura: "19:00",
  horaCierre: "23:30",
  moneda: "$",
  promos: [
    {
      id: "promo-amigos",
      titulo: "Combo Amigos Pizza Fax",
      descripcion: "2 Pizzas Clásicas a elección (Muzzarella o Fugazzeta) + 1 Gaseosa Grande 1.5L helada para compartir.",
      precio: "18.500",
      precioAnterior: "21.600",
      imagenUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=700&auto=format&fit=crop",
      etiqueta: "El más pedido 🔥",
    },
    {
      id: "promo-especial",
      titulo: "Dupla Gourmet & Birras",
      descripcion: "1 Pizza Especial (Rúcula o Provolone) + 2 Latas de Cerveza Patagonia Amber frías para coronar la noche.",
      precio: "14.200",
      precioAnterior: "16.800",
      imagenUrl: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=700&auto=format&fit=crop",
      etiqueta: "Ideal Finde Semanal ⚡",
    },
    {
      id: "promo-individual",
      titulo: "Placer Solitario",
      descripcion: "1 Pizza Individual de Muzzarella clásica + 3 empanadas salteñas cortadas a cuchillo.",
      precio: "10.400",
      precioAnterior: "12.100",
      imagenUrl: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=700&auto=format&fit=crop",
      etiqueta: "Combo Personal 🧑‍🍳",
    }
  ],
  categorias: [
    { id: "todas", nombre: "Todo el Menú" },
    { id: "clasicas", nombre: "Pizzas Clásicas" },
    { id: "especiales", nombre: "Pizzas Especiales" },
    { id: "empanadas", nombre: "Empanadas Salteñas" },
    { id: "bebidas", nombre: "Bebidas & Birras" }
  ],
  menu: [
    {
      id: "pizza-muzzarella",
      categoria: "clasicas",
      nombre: "Muzzarella Especial de la Casa",
      descripcion: "Salsa de tomate casera natural, doble muzzarella cremosa premium, aceitunas verdes sazonadas y lluvia de orégano silvestre fresco.",
      precio: "8.900",
      etiquetas: ["Favorito"],
      imagenUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "pizza-fugazzeta",
      categoria: "clasicas",
      nombre: "Fugazzeta Tradicional Rellena",
      descripcion: "Cebollas blancas dulces caramelizadas al horno de piedra, muzzarella hilada abundante, parmesano gratinado y oliva extra virgen.",
      precio: "9.800",
      etiquetas: ["Más Vendida"],
      imagenUrl: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "pizza-napolitana",
      categoria: "clasicas",
      nombre: "Napolitana con Albahaca y Ajo",
      descripcion: "Salsa marinara natural, muzzarella fundida, rodajas finas de tomate kumato dulce, perfume de ajo confitado macerado en oliva y hojas frescas de albahaca.",
      precio: "9.500",
      etiquetas: ["Clásica"],
      imagenUrl: "https://images.unsplash.com/photo-1594009244513-2399a476ab5b?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "pizza-provolone",
      categoria: "especiales",
      nombre: "Provolone Fundido & Humo",
      descripcion: "Base cremosa de muzzarella, generosa provola asada con costra crocante, chimichurri criollo ahumado artesanal y tiras florales de morrón asado.",
      precio: "11.200",
      etiquetas: ["Sabor Intenso", "Recomendado"],
      imagenUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "pizza-rucula",
      categoria: "especiales",
      nombre: "Rúcula Premium & Jamón Crudo",
      descripcion: "Salsa de tomate, muzzarella, finas láminas de jamón serrano madurado, rúcula hidropónica fresca, lascas de parmesano de 12 meses de estacionamiento y reducción balsámica dulce.",
      precio: "11.900",
      etiquetas: ["Gourmet ⭐"],
      imagenUrl: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "pizza-cuatro-quesos",
      categoria: "especiales",
      nombre: "Cuatro Quesos Nobles",
      descripcion: "Combinación de muzzarella, roquefort neuquino especiado, provolone dorado de Tandil y parmesano rallado en el momento. Decorado con nueces pecan tostadas finas.",
      precio: "11.800",
      etiquetas: ["Intenso"],
      imagenUrl: "https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "empanada-carne",
      categoria: "empanadas",
      nombre: "Carne Cortada a Cuchillo",
      descripcion: "Masa horneada de grasa fina con relleno súper jugoso de carne deshuesada, cebolla verdeo fresca, huevo de campo y especias de Cafayate.",
      precio: "1.200",
      etiquetas: ["Tradición"],
      imagenUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "empanada-jamon-queso",
      categoria: "empanadas",
      nombre: "Jamón Natural y Muzzarella Hilada",
      descripcion: "Rellena de trozos seleccionados de jamón cocido artesanal de fiambrería y muzzarella suave fundida al dente.",
      precio: "1.100",
      etiquetas: [],
      imagenUrl: "https://images.unsplash.com/photo-1556040220-4096d53b4e80?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "empanada-cebolla-queso",
      categoria: "empanadas",
      nombre: "Cebollas Asadas & Queso Provola",
      descripcion: "Combinación delicada de abundante cebolla blanca rehogada lentamente y provola derretida aromática con pizca de tomillo fresco.",
      precio: "1.100",
      etiquetas: [],
      imagenUrl: "https://images.unsplash.com/photo-1556040221-a3fcfb6ab250?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "bebida-gaseosa",
      categoria: "bebidas",
      nombre: "Gaseosa Línea de 1.5 Litros",
      descripcion: "Bebida Cola, Lima Limón o tónica de marca líder súper helada, ideal para balancear sabores del horno.",
      precio: "2.400",
      etiquetas: ["Para Compartir"],
      imagenUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "cerveza-patagonia",
      categoria: "bebidas",
      nombre: "Cerveza Especial Amber 473ml",
      descripcion: "Lata fría de cerveza roja Premium malteada con reflejos de caramelo quemado, balanceada para acompañar embutidos y quesos.",
      precio: "2.200",
      etiquetas: ["Para Adultos 🔞"],
      imagenUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "agua-mineral",
      categoria: "bebidas",
      nombre: "Agua Premium Mineral 500ml",
      descripcion: "Mineralizada y pura desde origen, con gas burbujeante ligero o natural sin gas para refrescar suavemente.",
      precio: "1.500",
      etiquetas: [],
      imagenUrl: "https://images.unsplash.com/photo-1608885898957-a599fb15ec35?q=80&w=500&auto=format&fit=crop"
    }
  ]
};

// ==========================================
// CÓDIGO DE LA APLICACIÓN
// ==========================================
export default function App() {
  const [viewMode, setViewMode] = useState<"tradicional" | "ilustrado">("tradicional");
  const [selectedCategory, setSelectedCategory] = useState("todas");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState<any>(null);
  const [isCopied, setIsCopied] = useState(false);

  const filteredTraditionalPizzas = useMemo(() => {
    if (!searchQuery) return PIZZAS_TRADICIONALES;
    const query = searchQuery.toLowerCase();
    return PIZZAS_TRADICIONALES.filter(p => 
      p.nombre.toLowerCase().includes(query) || 
      p.nro.toString().includes(query)
    );
  }, [searchQuery]);

  const getWhatsAppPizzaLink = (pizza: any, sizeName: string, price: string) => {
    const telefonoLimpio = CONFIG_NEGOCIO.whatsapp.replace(/[^0-9]/g, "");
    const mensaje = `¡Hola ${CONFIG_NEGOCIO.nombre}! 👋 Me conecté desde su menú digital y me gustaría ordenar de la carta la Pizza N°${pizza.nro} ${pizza.nombre} (Tamaño: ${sizeName.toUpperCase()}, Precio: ${CONFIG_NEGOCIO.moneda}${price}). ¿Me confirman la demora, por favor? ¡Muchas gracias!`;
    return `https://wa.me/${telefonoLimpio}?text=${encodeURIComponent(mensaje)}`;
  };

  // Determinar en tiempo real si el local está abierto
  const onlineStatus = useMemo(() => {
    try {
      const now = new Date();
      // Ajustar a hora local argentina (UTC-3)
      const localTime = new Date(now.getTime() + (now.getTimezoneOffset() - 180) * 60000);
      const diaSemana = localTime.getDay(); // 0: Domingo, 1: Lunes, etc.
      const hora = localTime.getHours();
      const minutos = localTime.getMinutes();
      const minutosTotalesActuales = hora * 60 + minutos;

      // Evaluar si es día de atención
      if (!CONFIG_NEGOCIO.diasAbiertos.includes(diaSemana)) {
        return { abierto: false, descripcion: "Lunes cerrado - Abrimos el Martes a las 19:00 hs" };
      }

      // Convertir horas de apertura y cierre a minutos
      const [aperturaH, aperturaM] = CONFIG_NEGOCIO.horaApertura.split(":").map(Number);
      const [cierreH, cierreM] = CONFIG_NEGOCIO.horaCierre.split(":").map(Number);
      const minutosApertura = aperturaH * 60 + aperturaM;
      
      // Manejar cierres que pasan de medianoche (ej: 23:30)
      let minutosCierre = cierreH * 60 + cierreM;
      if (minutosCierre < minutosApertura) {
        minutosCierre += 24 * 60; // Sumar un día en minutos
      }

      let minutosActualesAdaptados = minutosTotalesActuales;
      if (minutosTotalesActuales < minutosApertura && minutosTotalesActuales < (minutosCierre - 24 * 60)) {
        // Si estamos en la madrugada después de medianoche antes del cierre formal
        minutosActualesAdaptados += 24 * 60;
      }

      const abierto = minutosActualesAdaptados >= minutosApertura && minutosActualesAdaptados <= minutosCierre;
      return {
        abierto,
        descripcion: abierto 
          ? `🟢 Abierto ahora • Cerramos a las ${CONFIG_NEGOCIO.horaCierre} hs` 
          : `🔴 Cerrado ahora • Abrimos de Martes a Domingo de ${CONFIG_NEGOCIO.horaApertura} a ${CONFIG_NEGOCIO.horaCierre} hs`
      };
    } catch (e) {
      // Fallback si falla
      return { abierto: true, descripcion: `🟢 Abierto hoy • ${CONFIG_NEGOCIO.horarios}` };
    }
  }, []);

  // Filtrar el menú en base a búsqueda y categoría
  const filteredMenu = useMemo(() => {
    return CONFIG_NEGOCIO.menu.filter(item => {
      const matchesCategory = selectedCategory === "todas" || item.categoria === selectedCategory;
      const matchesSearch = item.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.descripcion.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (item.etiquetas && item.etiquetas.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Generar el link con el pedido pre-formateado para WhatsApp para un ítem o promo específicos
  const getWhatsAppLink = (item: any, isPromo = false) => {
    const telefonoLimpio = CONFIG_NEGOCIO.whatsapp.replace(/[^0-9]/g, "");
    const mensaje = isPromo 
      ? `¡Hola ${CONFIG_NEGOCIO.nombre}! 👋 Me conecté desde su menú digital y quiero pedir la promo: "${item.titulo}" (${CONFIG_NEGOCIO.moneda}${item.precio}). ¿Me podrían confirmar la demora para entrega? ¡Muchas gracias!`
      : `¡Hola ${CONFIG_NEGOCIO.nombre}! 👋 Me conecté desde su menú digital y me gustaría ordenar: 🍕 ${item.nombre} (${CONFIG_NEGOCIO.moneda}${item.precio}). ¿Me confirman la demora por favor?`;
    
    return `https://wa.me/${telefonoLimpio}?text=${encodeURIComponent(mensaje)}`;
  };

  const getGeneralWhatsAppLink = () => {
    const telefonoLimpio = CONFIG_NEGOCIO.whatsapp.replace(/[^0-9]/g, "");
    const mensaje = `¡Hola ${CONFIG_NEGOCIO.nombre}! 👋 Me gustaría consultar la carta hoy o realizar un pedido personalizado. ¿Me asisten?`;
    return `https://wa.me/${telefonoLimpio}?text=${encodeURIComponent(mensaje)}`;
  };

  const shareWeb = () => {
    if (navigator.share) {
      navigator.share({
        title: CONFIG_NEGOCIO.nombre,
        text: CONFIG_NEGOCIO.slogan,
        url: window.location.href,
      }).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-pizza-cream text-[#1A1A1A] antialiased flex flex-col selection:bg-pizza-red selection:text-white pb-24 md:pb-8">
      
      {/* HEADER / NAV PRINCIPAL */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-pizza-cream/90 border-b border-gray-100 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-18 flex items-center justify-between">
          
          {/* Logo y Nombre */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-pizza-red/80 transition-all group-hover:scale-105 duration-300 shadow-md shrink-0 bg-white flex items-center justify-center">
              <img 
                src="/logo.png" 
                alt="Logo Pizza Fax" 
                onError={(e) => {
                  // Fallback if logo.png is not found: Show custom styled SVG/initials
                  (e.target as HTMLElement).style.display = 'none';
                  const fallback = document.getElementById("header-logo-fallback");
                  if (fallback) fallback.style.display = 'flex';
                }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div 
                id="header-logo-fallback" 
                style={{ display: 'none' }}
                className="w-full h-full bg-pizza-red items-center justify-center text-white font-extrabold text-sm"
              >
                FAX
              </div>
            </div>
            <div>
              <span className="font-display font-extrabold tracking-tight text-xl text-pizza-black block leading-none">
                {CONFIG_NEGOCIO.nombre.toUpperCase()}
              </span>
              <span className="text-[9px] font-bold tracking-widest text-pizza-red uppercase block mt-1.5">
                PIZZERÍA ARGENTINA
              </span>
            </div>
          </a>

          {/* Menú de Derivación Rápida de Canales en Desktop */}
          <div className="hidden md:flex items-center gap-4">
            
            <a 
              href={getGeneralWhatsAppLink()} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>

            <a 
              href={CONFIG_NEGOCIO.linkPedidosYa} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#E23624]/10 text-[#E23624] hover:bg-[#E23624]/20 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              PedidosYa
            </a>

            <a 
              href={CONFIG_NEGOCIO.linkTucan} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-pizza-darkgreen/10 text-pizza-darkgreen hover:bg-pizza-darkgreen/20 transition-all cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Tucan.la
            </a>

            <button 
              onClick={shareWeb}
              className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 transition-colors text-gray-600 cursor-pointer relative"
              title="Compartir Menú"
            >
              {isCopied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
              {isCopied && (
                <span className="absolute -bottom-8 right-0 bg-gray-900 text-white text-[10px] px-2 py-0.5 rounded shadow whitespace-nowrap">
                  Enlace copiado!
                </span>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button 
              onClick={shareWeb}
              className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              {isCopied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </header>

      {/* HERO SECTION / BANNER PRINCIPAL */}
      <section className="relative overflow-hidden pt-12 pb-16 md:py-24 px-4">
        
        {/* Background blobs decorativos elegantes */}
        <div className="absolute top-[-20%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-pizza-orange/5 blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[25rem] h-[25rem] rounded-full bg-pizza-red/5 blur-3xl -z-10 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center" id="hero-heading">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pizza-darkgreen/15 text-pizza-darkgreen text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-pizza-orange" />
            <span>Pizzería Argentina Tradicional</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-pizza-black mb-6 leading-[1.1]"
          >
            La mejor pizza de <br />
            <span className="text-pizza-red relative inline-block">
              Ituzaingó
              <svg className="absolute left-0 bottom-[-8px] w-full h-2.5 text-pizza-orange/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="5" fill="none" />
              </svg>
            </span> desde 1994.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-8 font-light leading-relaxed"
          >
            {CONFIG_NEGOCIO.slogan} {CONFIG_NEGOCIO.descripcionLarga}
          </motion.p>

          {/* Horario de atención */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-12 inline-block px-4 py-2 rounded-xl bg-white border border-gray-100 shadow-xs max-w-md"
          >
            <p className="text-xs sm:text-sm font-medium text-gray-700 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-pizza-red" />
              <span>Horarios: Martes a Domingo de 19:00 a 23:30 hs</span>
            </p>
          </motion.div>

          {/* PROMO DESTACADA DEL DÍA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="max-w-3xl mx-auto rounded-3xl bg-white overflow-hidden border border-gray-100 shadow-xl relative text-left group"
          >
            
            <div className="absolute top-4 left-4 z-10 bg-pizza-red text-white text-[11px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
              Promo del Día 🔥
            </div>

            <div className="flex flex-col lg:flex-row min-h-[300px]">
              
              {/* Imagen de la Pizza */}
              <div className="lg:w-1/2 relative overflow-hidden min-h-[220px] lg:min-h-auto bg-gray-100">
                <img 
                  src={CONFIG_NEGOCIO.promos[0].imagenUrl} 
                  alt={CONFIG_NEGOCIO.promos[0].titulo} 
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 absolute inset-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/60 via-black/20 to-transparent lg:hidden"></div>
              </div>

              {/* Contenido */}
              <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-between bg-white relative">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-pizza-orange uppercase tracking-wider">
                      {CONFIG_NEGOCIO.promos[0].etiqueta}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm line-through text-gray-400 font-medium">
                        {CONFIG_NEGOCIO.moneda}{CONFIG_NEGOCIO.promos[0].precioAnterior}
                      </span>
                      <span className="text-2xl font-mono font-extrabold text-pizza-black">
                        {CONFIG_NEGOCIO.moneda}{CONFIG_NEGOCIO.promos[0].precio}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-pizza-black mb-3 group-hover:text-pizza-red transition-colors">
                    {CONFIG_NEGOCIO.promos[0].titulo}
                  </h3>
                  
                  <p className="text-sm text-gray-600 font-light leading-relaxed mb-6">
                    {CONFIG_NEGOCIO.promos[0].descripcion}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    Pedir Ahora en 1 Click:
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    
                    <a 
                      href={getWhatsAppLink(CONFIG_NEGOCIO.promos[0], true)} 
                      target="_blank" 
                      referrerPolicy="no-referrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <MessageCircle className="w-4 h-4 fill-current text-white" />
                      Pedir por WhatsApp
                    </a>

                    <a 
                      href={CONFIG_NEGOCIO.linkPedidosYa} 
                      target="_blank" 
                      referrerPolicy="no-referrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-[#E23624] hover:bg-[#c92f1f] text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Pedir por PedidosYa
                    </a>

                  </div>
                </div>

              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* SECCIÓN CANALES DE COMPRA GENERALES */}
      <section className="bg-white border-y border-gray-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-display font-extrabold text-2xl tracking-tight text-pizza-black mb-2">
              ¿Cómo Prefieres Hacer Tu Pedido?
            </h2>
            <p className="text-sm text-gray-500 font-light max-w-md mx-auto">
              Te derivamos directamente a nuestras plataformas oficiales para optimizar tus tiempos y formas de entrega.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Canal WhatsApp */}
            <a 
              href={getGeneralWhatsAppLink()} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="group rounded-2xl border border-gray-100 p-6 bg-pizza-cream/[0.3] hover:bg-[whitesmoke]/40 transition-all hover:shadow-md cursor-pointer relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#25D366]/5 rounded-full blur-xl group-hover:bg-[#25D366]/10 transition-colors"></div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#128C7E] mb-4">
                  <MessageCircle className="w-6 h-6 fill-current text-[#128C7E]" />
                </div>
                <h4 className="font-display font-bold text-lg text-pizza-black mb-1 flex items-center gap-1.5">
                  WhatsApp Directo
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                </h4>
                <p className="text-xs text-gray-500 font-light mb-4">
                  Ideal para pedidos a medida, consultas con Cocineros y delivery sin comisiones extra en tu zona.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#128C7E] flex items-center gap-1 mt-2 group-hover:translate-x-1 transition-transform">
                Iniciar chat sin cargo <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Canal PedidosYa */}
            <a 
              href={CONFIG_NEGOCIO.linkPedidosYa} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="group rounded-2xl border border-gray-100 p-6 bg-pizza-cream/[0.3] hover:bg-[whitesmoke]/40 transition-all hover:shadow-md cursor-pointer relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#E23624]/5 rounded-full blur-xl group-hover:bg-[#E23624]/10 transition-colors"></div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#E23624]/10 flex items-center justify-center text-[#E23624] mb-4">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg text-pizza-black mb-1">
                  PedidosYa Oficial
                </h4>
                <p className="text-xs text-gray-500 font-light mb-4">
                  Pedidos exprés con envío ultra rápido garantizado por la plataforma líder con reparto inmediato.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#E23624] flex items-center gap-1 mt-2 group-hover:translate-x-1 transition-transform">
                Ver tienda en App <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Canal Tucan */}
            <a 
              href={CONFIG_NEGOCIO.linkTucan} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="group rounded-2xl border border-gray-100 p-6 bg-pizza-cream/[0.3] hover:bg-[whitesmoke]/40 transition-all hover:shadow-md cursor-pointer relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[darkgreen]/5 rounded-full blur-xl group-hover:bg-[darkgreen]/10 transition-colors"></div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-pizza-darkgreen/10 flex items-center justify-center text-pizza-darkgreen mb-4">
                  <ExternalLink className="w-5.5 h-5.5" />
                </div>
                <h4 className="font-display font-bold text-lg text-pizza-black mb-1">
                  Logística Tucan.la
                </h4>
                <p className="text-xs text-gray-500 font-light mb-4">
                  Canal de distribución optimizado local para envíos programados seguros de Pizza Fax.
                </p>
              </div>
              <span className="text-xs font-semibold text-pizza-darkgreen flex items-center gap-1 mt-2 group-hover:translate-x-1 transition-transform">
                Ir a terminal de compras <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

          </div>
        </div>
      </section>

      {/* SECCIÓN MÁS COMPARTIDA DE COMBOS / PROMOS ADICIONALES */}
      <section className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-10 gap-2">
          <div>
            <h2 className="font-display font-extrabold text-3xl tracking-tight text-pizza-black">
              Promociones Destacadas para Delivery
            </h2>
            <p className="text-sm text-gray-500 font-light mt-1">
              Selección de combos diseñados para comer en grupo a precio estratégico.
            </p>
          </div>
          <div className="h-px bg-gray-200 flex-1 mx-4 hidden md:block"></div>
          <span className="text-xs font-mono font-bold bg-[#E23624]/10 text-pizza-red py-1 px-3.5 rounded-full uppercase tracking-wider">
            Exclusivo Delivery 🛵
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONFIG_NEGOCIO.promos.map((promo) => (
            <div 
              key={promo.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-48 overflow-hidden bg-gray-50">
                <span className="absolute top-3 left-3 z-10 bg-pizza-black/80 backdrop-blur-md text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {promo.etiqueta}
                </span>
                <img 
                  src={promo.imagenUrl} 
                  alt={promo.titulo} 
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E23624]">AHORRO COMPRANDO HOY</span>
                    <div className="flex items-baseline gap-1.5">
                      {promo.precioAnterior && (
                        <span className="text-xs text-gray-400 line-through">
                          {CONFIG_NEGOCIO.moneda}{promo.precioAnterior}
                        </span>
                      )}
                      <span className="text-xl font-mono font-extrabold text-[#1A1A1A]">
                        {CONFIG_NEGOCIO.moneda}{promo.precio}
                      </span>
                    </div>
                  </div>

                  <h4 className="font-display font-bold text-lg text-pizza-black mb-2 group-hover:text-pizza-red transition-colors">
                    {promo.titulo}
                  </h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed mb-6">
                    {promo.descripcion}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-50">
                  <a 
                    href={getWhatsAppLink(promo, true)}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-white" />
                    Pedir vía WhatsApp
                  </a>

                  <a 
                    href={CONFIG_NEGOCIO.linkPedidosYa}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#E23624]/10 hover:bg-[#E23624]/15 text-[#E23624] rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Buscar en PedidosYa
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* MENÚ DIGITAL SCANNABLE */}
      <section className="bg-white border-t border-gray-100 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-pizza-black mb-3">
              Nuestro Menú de Piedra
            </h2>
            <p className="text-sm sm:text-base text-gray-500 font-light max-w-xl mx-auto">
              Hecho 100% en casa. Selecciona el plato que prefieras y te asitiremos al instante para ver los métodos de delivery óptimos.
            </p>
          </div>

          {/* SELECCIÓN DE VISTA DE MENÚ */}
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 bg-pizza-cream/35 p-3 rounded-2xl border border-gray-100/70">
            <div className="flex bg-gray-100/80 p-1 rounded-xl shrink-0">
              <button
                onClick={() => { setViewMode("tradicional"); setSelectedCategory("todas"); }}
                className={`flex-1 md:flex-initial px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  viewMode === "tradicional"
                    ? "bg-white text-pizza-red shadow-xs font-extrabold"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                📖 Carta de Pizzas (Tradicional sin fotos)
              </button>
              <button
                onClick={() => setViewMode("ilustrado")}
                className={`flex-1 md:flex-initial px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  viewMode === "ilustrado"
                    ? "bg-white text-pizza-red shadow-xs font-extrabold"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                🍕 Ver Ilustrado (Fotos, Promos y Más)
              </button>
            </div>
            <p className="text-[11px] text-gray-500 font-light flex items-center gap-1.5 px-1">
              <span>💡 Pide al instante tocando cualquier precio (conecta directo a WhatsApp)</span>
            </p>
          </div>

          {/* BUSCADOR */}
          <div className="mb-8 max-w-3xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              <input 
                type="text"
                placeholder={viewMode === "tradicional" ? "Buscar pizza por nombre o número (Ej: calabresa, 35, muzzarella...)" : "Buscar muzzarella, empanada norteña, cerveza..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 outline-none text-sm focus:border-pizza-red focus:ring-1 focus:ring-pizza-red/10 transition-all bg-pizza-cream/10"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* VISTAS DE MENÚ */}
          {viewMode === "tradicional" ? (
            <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
              <div className="p-5 bg-[#E23624] text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left border-b border-orange-600/10">
                <div>
                  <h3 className="font-display font-extrabold text-xl uppercase tracking-wider">NUESTRAS PIZZAS</h3>
                  <p className="text-[10px] text-white/90 font-bold font-mono tracking-wide mt-1">OPCIONAL: MASA DE HARINA INTEGRAL EN TODAS LAS PIZZAS (EXCEPTO MOLDE)</p>
                </div>
                <div className="bg-white/10 text-[10px] uppercase font-mono font-bold tracking-widest px-3 py-1 rounded-full whitespace-nowrap">
                  Carta Tradicional
                </div>
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-pizza-cream/30 border-b border-gray-100/80 text-pizza-black font-display font-extrabold text-xs tracking-wider uppercase">
                      <th className="py-4 px-6 text-center w-16">#</th>
                      <th className="py-4 px-6">Variedad</th>
                      <th className="py-4 px-6 text-center w-28">Molde</th>
                      <th className="py-4 px-6 text-center w-28">Grande</th>
                      <th className="py-4 px-6 text-center w-28">Chica</th>
                      <th className="py-4 px-6 text-center w-28">Indiv.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTraditionalPizzas.length > 0 ? (
                      filteredTraditionalPizzas.map((pizza, idx) => (
                        <tr 
                          key={pizza.nro} 
                          className={`hover:bg-pizza-cream/10 transition-colors border-b border-gray-100/50 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/20'}`}
                        >
                          <td className="py-3.5 px-6 text-center font-mono font-bold text-gray-400">{pizza.nro}</td>
                          <td className="py-3.5 px-6 font-display font-extrabold text-pizza-black text-sm">{pizza.nombre}</td>
                          
                          {/* Molde */}
                          <td className="py-2.5 px-3 text-center">
                            {pizza.precios.molde !== "-" ? (
                              <a 
                                href={getWhatsAppPizzaLink(pizza, "Molde", pizza.precios.molde)}
                                target="_blank"
                                referrerPolicy="no-referrer"
                                className="inline-flex items-center justify-center gap-1 w-full py-1.5 px-2 bg-pizza-cream text-pizza-black text-xs font-bold rounded-lg hover:bg-pizza-orange hover:text-white transition-all shadow-3xs"
                              >
                                {CONFIG_NEGOCIO.moneda}{pizza.precios.molde}
                              </a>
                            ) : (
                              <span className="text-gray-300 font-light text-xs">-</span>
                            )}
                          </td>

                          {/* Grande */}
                          <td className="py-2.5 px-3 text-center">
                            {pizza.precios.grande !== "-" ? (
                              <a 
                                href={getWhatsAppPizzaLink(pizza, "Grande", pizza.precios.grande)}
                                target="_blank"
                                referrerPolicy="no-referrer"
                                className="inline-flex items-center justify-center gap-1 w-full py-1.5 px-2 bg-pizza-red/5 text-pizza-red text-xs font-bold rounded-lg hover:bg-pizza-red hover:text-white transition-all shadow-3xs"
                              >
                                {CONFIG_NEGOCIO.moneda}{pizza.precios.grande}
                              </a>
                            ) : (
                              <span className="text-gray-300 font-light text-xs">-</span>
                            )}
                          </td>

                          {/* Chica */}
                          <td className="py-2.5 px-3 text-center">
                            {pizza.precios.chica !== "-" ? (
                              <a 
                                href={getWhatsAppPizzaLink(pizza, "Chica", pizza.precios.chica)}
                                target="_blank"
                                referrerPolicy="no-referrer"
                                className="inline-flex items-center justify-center gap-1 w-full py-1.5 px-2 bg-pizza-cream text-pizza-black text-xs font-bold rounded-lg hover:bg-pizza-orange hover:text-white transition-all shadow-3xs"
                              >
                                {CONFIG_NEGOCIO.moneda}{pizza.precios.chica}
                              </a>
                            ) : (
                              <span className="text-gray-300 font-light text-xs">-</span>
                            )}
                          </td>

                          {/* Individual */}
                          <td className="py-2.5 px-3 text-center">
                            {pizza.precios.indiv !== "-" ? (
                              <a 
                                href={getWhatsAppPizzaLink(pizza, "Individual", pizza.precios.indiv)}
                                target="_blank"
                                referrerPolicy="no-referrer"
                                className="inline-flex items-center justify-center gap-1 w-full py-1.5 px-2 bg-pizza-cream text-pizza-black text-xs font-bold rounded-lg hover:bg-pizza-orange hover:text-white transition-all shadow-3xs"
                              >
                                {CONFIG_NEGOCIO.moneda}{pizza.precios.indiv}
                              </a>
                            ) : (
                              <span className="text-gray-300 font-light text-xs">-</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-gray-400 font-light">No encontramos variedades con "{searchQuery}"</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card-List View */}
              <div className="md:hidden divide-y divide-gray-100">
                {filteredTraditionalPizzas.length > 0 ? (
                  filteredTraditionalPizzas.map((pizza) => (
                    <div key={pizza.nro} className="p-4 bg-white hover:bg-pizza-cream/10 transition-all">
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <span className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-xs font-mono font-bold text-gray-500 shrink-0">{pizza.nro}</span>
                        <h4 className="font-display font-extrabold text-pizza-black text-[15px]">{pizza.nombre}</h4>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {/* Molde */}
                        <div className="bg-pizza-cream/40 p-2.5 rounded-xl border border-gray-100 flex flex-col justify-between items-center text-center">
                          <span className="text-[10px] text-gray-400 font-medium block mb-1">MOLDE</span>
                          {pizza.precios.molde !== "-" ? (
                            <a 
                              href={getWhatsAppPizzaLink(pizza, "Molde", pizza.precios.molde)}
                              target="_blank"
                              referrerPolicy="no-referrer"
                              className="text-xs font-extrabold text-pizza-black bg-white select-none active:bg-pizza-orange active:text-white border border-gray-200/80 w-full py-1.5 rounded-lg block font-mono"
                            >
                              {CONFIG_NEGOCIO.moneda}{pizza.precios.molde}
                            </a>
                          ) : (
                            <span className="text-xs font-light text-gray-300 font-mono py-1">-</span>
                          )}
                        </div>

                        {/* Grande */}
                        <div className="bg-pizza-red/5 p-2.5 rounded-xl border border-pizza-red/10 flex flex-col justify-between items-center text-center">
                          <span className="text-[10px] text-pizza-red font-bold block mb-1">GRANDE</span>
                          {pizza.precios.grande !== "-" ? (
                            <a 
                              href={getWhatsAppPizzaLink(pizza, "Grande", pizza.precios.grande)}
                              target="_blank"
                              referrerPolicy="no-referrer"
                              className="text-xs font-extrabold text-white bg-pizza-red active:bg-pizza-black active:text-white w-full py-1.5 rounded-lg block font-mono shadow-xs"
                            >
                              {CONFIG_NEGOCIO.moneda}{pizza.precios.grande}
                            </a>
                          ) : (
                            <span className="text-xs font-light text-gray-300 font-mono py-1">-</span>
                          )}
                        </div>

                        {/* Chica */}
                        <div className="bg-pizza-cream/40 p-2.5 rounded-xl border border-gray-100 flex flex-col justify-between items-center text-center">
                          <span className="text-[10px] text-gray-400 font-medium block mb-1">CHICA</span>
                          {pizza.precios.chica !== "-" ? (
                            <a 
                              href={getWhatsAppPizzaLink(pizza, "Chica", pizza.precios.chica)}
                              target="_blank"
                              referrerPolicy="no-referrer"
                              className="text-xs font-extrabold text-pizza-black bg-white active:bg-pizza-orange active:text-white border border-gray-200/80 w-full py-1.5 rounded-lg block font-mono"
                            >
                              {CONFIG_NEGOCIO.moneda}{pizza.precios.chica}
                            </a>
                          ) : (
                            <span className="text-xs font-light text-gray-300 font-mono py-1">-</span>
                          )}
                        </div>

                        {/* Indiv */}
                        <div className="bg-pizza-cream/40 p-2.5 rounded-xl border border-gray-100 flex flex-col justify-between items-center text-center">
                          <span className="text-[10px] text-gray-400 font-medium block mb-1">INDIV.</span>
                          {pizza.precios.indiv !== "-" ? (
                            <a 
                              href={getWhatsAppPizzaLink(pizza, "Individual", pizza.precios.indiv)}
                              target="_blank"
                              referrerPolicy="no-referrer"
                              className="text-xs font-extrabold text-pizza-black bg-white active:bg-pizza-orange active:text-white border border-gray-200/80 w-full py-1.5 rounded-lg block font-mono"
                            >
                              {CONFIG_NEGOCIO.moneda}{pizza.precios.indiv}
                            </a>
                          ) : (
                            <span className="text-xs font-light text-gray-300 font-mono py-1">-</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-gray-400 font-light">No encontramos variedades con "{searchQuery}"</div>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Selector de Categorías original para Ilustrado */}
              <div className="max-w-3xl mx-auto mb-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
                {CONFIG_NEGOCIO.categorias.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat.id 
                      ? "bg-pizza-black text-white shadow-md shadow-black/10 scale-102" 
                      : "bg-pizza-cream text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {cat.nombre}
                  </button>
                ))}
              </div>

              {/* LISTADO DE MENÚ ILUSTRADO: GRID */}
              {filteredMenu.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {filteredMenu.map((item) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        key={item.id}
                        className="bg-pizza-cream/[0.3] rounded-3xl p-4 border border-gray-100 flex flex-col justify-between hover:border-gray-200 transition-all hover:shadow-xs group h-full"
                      >
                        <div>
                          {/* Imagen con Aspect Ratio controlado */}
                          <div className="h-44 w-full rounded-2xl overflow-hidden relative mb-4 bg-gray-100">
                            <img 
                              src={item.imagenUrl} 
                              alt={item.nombre} 
                              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                            {item.etiquetas && item.etiquetas.map((tag, idx) => (
                              <span 
                                key={idx}
                                className="absolute top-2.5 left-2.5 z-10 bg-white/95 text-pizza-black text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Nombre y Precio */}
                          <div className="flex items-baseline justify-between gap-1 mb-2">
                            <h4 className="font-display font-extrabold text-base text-pizza-black leading-snug group-hover:text-pizza-red transition-colors">
                              {item.nombre}
                            </h4>
                            <span className="font-mono text-base font-bold text-pizza-red shrink-0">
                              {CONFIG_NEGOCIO.moneda}{item.precio}
                            </span>
                          </div>

                          {/* Descripción */}
                          <p className="text-xs text-gray-500 font-light leading-relaxed mb-4">
                            {item.descripcion}
                          </p>
                        </div>

                        {/* Botón de Derivación Dinámica */}
                        <button
                          onClick={() => setActiveItem(item)}
                          className="w-full mt-2 py-2 px-3 bg-white hover:bg-pizza-black hover:text-white text-gray-800 border border-gray-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs group-hover:border-transparent"
                        >
                          <span>Pedir plato • Seleccionar canal</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                        </button>

                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-12 max-w-sm mx-auto">
                  <p className="text-gray-400 text-sm mb-4">No encontramos productos que coincidan con tu búsqueda.</p>
                  <button 
                    onClick={() => { setSearchQuery(""); setSelectedCategory("todas"); }}
                    className="text-xs font-bold text-pizza-red hover:underline cursor-pointer"
                  >
                    Limpiar filtros y ver toda la carta
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </section>

      {/* SECCIÓN SOBRE NOSOTROS & MATERIAL DE LA PIEDRA */}
      <section className="py-16 px-4 bg-pizza-darkgreen text-white relative overflow-hidden">
        
        {/* Adornos sutiles de fondo */}
        <div className="absolute top-[-40%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-pizza-red/10 blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 relative">
          
          <div className="md:w-1/2">
            <h3 className="font-serif italic text-2xl text-pizza-orange mb-3">La herencia de una pasión</h3>
            <h2 className="font-display font-extrabold text-3xl tracking-tight mb-4 text-white">
              ¿Por qué "Pizza Fax" es diferente?
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">
              El secreto está en el respeto a la receta argentina tradicional. Con más de 30 años de experiencia, elaboramos nuestras pizzas con una base esponjosa y crujiente al molde, o tierna a la piedra. Usamos abundante muzzarella premium que desborda en cada porción e ingredientes nobles seleccionados. No buscamos secretos raros; buscamos abundancia, sabor criollo y la pasión de la pizzería de barrio.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="block font-mono text-2xl font-extrabold text-pizza-orange">Desde 1994</span>
                <span className="text-[11px] text-gray-300 tracking-wider uppercase font-medium">Tradición familiar</span>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="block font-mono text-2xl font-extrabold text-pizza-orange">100%</span>
                <span className="text-[11px] text-gray-300 tracking-wider uppercase font-medium">Horno tradicional</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 relative bg-white/5 p-4 rounded-3xl border border-white/10 w-full sm:w-80 md:w-auto">
            <div className="rounded-2xl overflow-hidden aspect-video bg-gray-950">
              <img 
                src="https://images.unsplash.com/photo-1571276811652-30cf98f1cd56?q=80&w=600&auto=format&fit=crop" 
                alt="Horno cocción Pizza Fax" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Pequeña tarjeta flotante de reputación */}
            <div className="absolute -bottom-4 -left-4 bg-white text-pizza-black p-3.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pizza-orange/15 flex items-center justify-center text-pizza-orange font-bold text-shadow">
                <Award className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="font-display font-extrabold text-xs block">Pizzería de Barrio</span>
                <span className="font-mono text-[9px] text-gray-500 block">Sabor argentino premium</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER & DATOS DE CONTACTO */}
      <footer className="bg-pizza-black text-white pt-16 pb-12 px-4 border-t border-white/5 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            
            {/* Logo y Slogan */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 transition-all shadow-md shrink-0 bg-white flex items-center justify-center">
                  <img 
                    src="/logo.png" 
                    alt="Logo Pizza Fax" 
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                      const fallback = document.getElementById("footer-logo-fallback");
                      if (fallback) fallback.style.display = 'flex';
                    }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div 
                    id="footer-logo-fallback" 
                    style={{ display: 'none' }}
                    className="w-full h-full bg-pizza-red items-center justify-center text-white font-extrabold text-[#1a1a1a] text-xs"
                  >
                    FAX
                  </div>
                </div>
                <div>
                  <span className="font-display font-extrabold text-lg tracking-tight block leading-none">
                    {CONFIG_NEGOCIO.nombre.toUpperCase()}
                  </span>
                  <span className="text-[9px] font-bold tracking-wider text-pizza-orange uppercase block mt-1.5">
                    DESDE 1994
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-xs">
                {CONFIG_NEGOCIO.slogan} Uniendo tradición de horno de piedra con distribución rápida en Ituzaingó.
              </p>
              <div className="flex items-center p-3.5 bg-white/5 border border-white/5 rounded-2xl max-w-xs gap-3">
                <span className="text-[11px] text-gray-300 font-light font-mono leading-tight">
                  Atención y pedidos rápidos directo por WhatsApp
                </span>
              </div>
            </div>

            {/* Horarios habituales */}
            <div>
              <h4 className="font-display font-bold text-sm tracking-wider uppercase text-pizza-orange mb-4">
                Horario de Atención
              </h4>
              <ul className="space-y-3 font-light text-xs text-gray-300">
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-pizza-red shrink-0" />
                  <div>
                    <span className="font-medium text-white block">Martes a Domingo</span>
                    <span className="text-[11px] text-gray-400 block">{CONFIG_NEGOCIO.horarios}</span>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#E23624] font-mono text-[10px] bg-red-950 px-2 py-0.5 rounded-md font-bold uppercase">Lunes</span>
                  <span className="text-[11px] text-gray-400">Cerrado por descanso semanal</span>
                </li>
              </ul>
            </div>

            {/* Locación física */}
            <div>
              <h4 className="font-display font-bold text-sm tracking-wider uppercase text-pizza-orange mb-4">
                Encuéntranos
              </h4>
              <ul className="space-y-3 font-light text-xs text-gray-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-pizza-red shrink-0" />
                  <div>
                    <span className="font-medium text-white block">Local Pizza Fax</span>
                    <span className="text-[11px] text-gray-400 block mb-2">{CONFIG_NEGOCIO.direccion}</span>
                    <a 
                      href={CONFIG_NEGOCIO.direccionLink}
                      target="_blank"
                      className="text-[11px] font-bold text-pizza-orange hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      Ver ubicación en Google Maps
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </li>
                {CONFIG_NEGOCIO.instagram && (
                  <li className="flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-pizza-red" />
                    <a 
                      href={CONFIG_NEGOCIO.instagram} 
                      target="_blank" 
                      className="text-xs text-gray-300 hover:text-white hover:underline cursor-pointer"
                    >
                      Siguenos en Instagram @pizzafax
                    </a>
                  </li>
                )}
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div>
              <p className="text-[11px] text-gray-500 font-light">
                © {new Date().getFullYear()} {CONFIG_NEGOCIO.nombre}. Todos los derechos reservados.
              </p>
              <p className="text-[10px] text-gray-600 font-mono mt-1">
                Buenos Aires • Pizzería Italiana de Derivación Estratégica.
              </p>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-gray-400">
              <span>Desarrollo Técnico Premium Sólido</span>
              <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
              <span>SPA de Alta Velocidad</span>
            </div>
          </div>

        </div>
      </footer>


      {/* INTERACTIVE COMPONENT: MODAL / BOTTOM SHEET DE SELECCIÓN DE CANAL */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            
            {/* Backdrop oscuro con Blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Contenido de la base */}
            <motion.div 
              initial={{ y: "100%", opacity: 0.8 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.8 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl relative overflow-hidden z-10 p-6 flex flex-col justify-between"
            >
              
              {/* Botón de Cierre */}
              <button 
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Encabezado con información del plato */}
              <div className="mb-6 flex gap-4 items-start pr-8">
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                  <img 
                    src={activeItem.imagenUrl} 
                    alt={activeItem.nombre} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-pizza-orange tracking-widest block mb-1">
                    Plato Seleccionado
                  </span>
                  <h3 className="font-display font-extrabold text-lg text-pizza-black leading-snug">
                    {activeItem.nombre}
                  </h3>
                  <span className="font-mono text-sm font-semibold text-pizza-red block mt-0.5">
                    {CONFIG_NEGOCIO.moneda}{activeItem.precio}
                  </span>
                </div>
              </div>

              {/* Mensaje Informativo */}
              <div className="bg-pizza-cream rounded-2xl p-4 mb-6 border border-gray-100">
                <p className="text-xs text-gray-600 font-light leading-relaxed">
                  Estás a punto de ordenar este plato. Por favor, <strong className="text-pizza-black font-semibold">selecciona la plataforma</strong> de tu preferencia para coordinar el envío de inmediato:
                </p>
              </div>

              {/* Botones de Derivación Estratégica */}
              <div className="space-y-3">
                
                {/* WhatsApp */}
                <a 
                  href={getWhatsAppLink(activeItem, false)}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-between p-4 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-2xl text-xs font-bold transition-all shadow-md active:scale-[0.99] cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 fill-current text-white" />
                    <div className="text-left">
                      <span className="block font-bold">Enviar por WhatsApp</span>
                      <span className="text-[10px] text-white/85 font-light block">Directo con cocineros, menor demora</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                {/* PedidosYa */}
                <a 
                  href={CONFIG_NEGOCIO.linkPedidosYa}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-between p-4 bg-[#E23624] hover:bg-[#c92f1f] text-white rounded-2xl text-xs font-bold transition-all shadow-md active:scale-[0.99] cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="w-5 h-5 text-white" />
                    <div className="text-left">
                      <span className="block font-bold">Pedir por PedidosYa</span>
                      <span className="text-[10px] text-white/85 font-light block">Reparto rápido y exprés oficial</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                {/* Tucan.la */}
                <a 
                  href={CONFIG_NEGOCIO.linkTucan}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-between p-4 bg-pizza-darkgreen text-white rounded-2xl text-xs font-bold transition-all shadow-md active:scale-[0.99] cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <ExternalLink className="w-4.5 h-4.5 text-white" />
                    <div className="text-left">
                      <span className="block font-bold">Usar Plataforma Tucan.la</span>
                      <span className="text-[10px] text-white/85 font-light block">Gestor logístico local</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

              </div>

              {/* Botón Volver */}
              <button 
                onClick={() => setActiveItem(null)}
                className="w-full mt-4 py-2.5 text-center text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                Volver al Menú
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      
      {/* FLOATING ACTION TAB / BOTTOM STICKY BAR PARA SMARTPHONES */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-40">
        <div className="bg-pizza-black/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-2xl flex items-center justify-between gap-2 border border-white/10">
          
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/25 bg-white shrink-0 flex items-center justify-center">
              <img 
                src="/logo.png" 
                alt="Logo Pizza Fax" 
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                  const fallback = document.getElementById("mobile-logo-fallback");
                  if (fallback) fallback.style.display = 'flex';
                }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div 
                id="mobile-logo-fallback" 
                style={{ display: 'none' }}
                className="w-full h-full bg-pizza-red items-center justify-center text-white font-extrabold text-[9px]"
              >
                FAX
              </div>
            </div>
            <div>
              <span className="font-display font-extrabold text-[12px] text-white block leading-none">
                PIZZA FAX
              </span>
              <span className="text-[8px] font-mono font-bold text-[#F37D1A] uppercase tracking-wide block mt-1">
                DESDE 1994
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-1 justify-end">
            
            {/* WhatsApp Floating */}
            <a 
              href={getGeneralWhatsAppLink()} 
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-1 px-3 py-2 bg-[#25D366] text-white text-[11px] font-bold rounded-xl active:scale-95 transition-transform cursor-pointer shadow-sm"
              title="WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current text-white" />
              <span>WhatsApp</span>
            </a>

            {/* PedidosYa Floating */}
            <a 
              href={CONFIG_NEGOCIO.linkPedidosYa} 
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-1 px-3 py-2 bg-[#E23624] text-white text-[11px] font-bold rounded-xl active:scale-95 transition-transform cursor-pointer shadow-sm"
              title="PedidosYa"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>PedidosYa</span>
            </a>

          </div>

        </div>
      </div>

    </div>
  );
}
