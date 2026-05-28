import { useState, useMemo } from "react";
import { 
  Search, 
  X, 
  ArrowUpRight 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PIZZAS_TRADICIONALES, CONFIG_NEGOCIO } from "../App";

interface MenuDigitalProps {
  setActiveItem: (item: any) => void;
}

export default function MenuDigital({ setActiveItem }: MenuDigitalProps) {
  const [viewMode, setViewMode] = useState<"tradicional" | "ilustrado">("tradicional");
  const [selectedCategory, setSelectedCategory] = useState("todas");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTraditionalPizzas = useMemo(() => {
    if (!searchQuery) return PIZZAS_TRADICIONALES;
    const query = searchQuery.toLowerCase();
    return PIZZAS_TRADICIONALES.filter(p => 
      p.nombre.toLowerCase().includes(query) || 
      p.nro.toString().includes(query)
    );
  }, [searchQuery]);

  const filteredMenu = useMemo(() => {
    return CONFIG_NEGOCIO.menu.filter(item => {
      const matchesCategory = selectedCategory === "todas" || item.categoria === selectedCategory;
      const matchesSearch = item.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.descripcion.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (item.etiquetas && item.etiquetas.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getWhatsAppPizzaLink = (pizza: any, sizeName: string, price: string) => {
    const telefonoLimpio = CONFIG_NEGOCIO.whatsapp.replace(/[^0-9]/g, "");
    const mensaje = `¡Hola ${CONFIG_NEGOCIO.nombre}! 👋 Me conecté desde su menú digital y me gustaría ordenar de la carta la Pizza N°${pizza.nro} ${pizza.nombre} (Tamaño: ${sizeName.toUpperCase()}, Precio: ${CONFIG_NEGOCIO.moneda}${price}). ¿Me confirman la demora, por favor? ¡Muchas gracias!`;
    return `https://wa.me/${telefonoLimpio}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <section id="menu-digital-scannable" className="bg-white border-t border-gray-100 py-12 px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-10">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-pizza-black mb-3">
            Nuestro Menú de Piedra
          </h2>
          <p className="text-sm sm:text-base text-gray-500 font-light max-w-xl mx-auto">
            Hecho 100% en casa. Selecciona el plato que prefieras y te asistiremos al instante para ver los métodos de delivery óptimos.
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
  );
}
