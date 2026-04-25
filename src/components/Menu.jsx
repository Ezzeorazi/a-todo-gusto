import Reveal from './Reveal'

const promos = [
  {
    id: 1,
    tag: 'Promo del día',
    title: 'Combo Familiar',
    description: 'Milanesas a la napolitana + guarnición + postre casero para 4 personas.',
    price: '$12.500',
    emoji: '🍖',
  },
  {
    id: 2,
    tag: 'Más pedido',
    title: 'Empanadas x Docena',
    description: 'Carne cortada a cuchillo, humita o jamón y queso. Horneadas o fritas.',
    price: '$6.800',
    emoji: '🥟',
  },
  {
    id: 3,
    tag: 'Novedad',
    title: 'Tarta del día',
    description: 'Tarta casera con ingredientes frescos. Consultá el relleno de hoy.',
    price: '$4.200',
    emoji: '🥧',
  },
  {
    id: 4,
    tag: 'Especial semana',
    title: 'Locro Casero',
    description: 'Locro con carne, chorizo y panceta. Porciones individuales y familiares.',
    price: '$3.500',
    emoji: '🍲',
  },
  {
    id: 5,
    tag: 'Siempre disponible',
    title: 'Ensalada Rusa',
    description: 'Ensalada rusa casera con mayonesa artesanal. Por kg o en porciones.',
    price: '$2.800 / kg',
    emoji: '🥗',
  },
  {
    id: 6,
    tag: 'Postre',
    title: 'Torta del día',
    description: 'Tortas y postres caseros. Pedidos con anticipación para eventos.',
    price: 'Consultar',
    emoji: '🎂',
  },
]

const tagColors = {
  'Promo del día': 'bg-brand-primary text-white',
  'Más pedido': 'bg-brand-secondary text-brand-dark',
  Novedad: 'bg-emerald-600 text-white',
  'Especial semana': 'bg-brand-primary text-white',
  'Siempre disponible': 'bg-stone-400 text-white',
  Postre: 'bg-pink-500 text-white',
}

// Cards alternan: izquierda / derecha / izquierda...
const cardDirections = ['left', 'right', 'left', 'right', 'left', 'right']

export default function Menu() {
  return (
    <section id="menu" className="py-24 px-4 bg-brand-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Reveal direction="down">
            <p className="text-brand-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Lo más rico de la semana
            </p>
            <h2 className="font-[Playfair_Display] text-4xl md:text-5xl font-bold text-brand-dark mb-4">
              Últimas Promociones
            </h2>
            <p className="text-stone-500 max-w-lg mx-auto text-base">
              Todos los días hay algo nuevo. Seguinos en Instagram para ver las
              promos del día en tiempo real.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {promos.map((item, i) => (
            <Reveal
              key={item.id}
              direction={cardDirections[i]}
              delay={i * 0.07}
            >
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
                <div className="bg-gradient-to-br from-[#3d1a00] to-brand-dark flex items-center justify-center h-40 text-6xl">
                  {item.emoji}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full w-fit mb-3 ${tagColors[item.tag]}`}>
                    {item.tag}
                  </span>
                  <h3 className="font-[Playfair_Display] text-xl font-bold text-brand-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-brand-primary font-bold text-lg">{item.price}</span>
                    <a href="#contacto" className="text-sm font-medium text-brand-primary hover:underline">
                      Pedir →
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={0.2}>
          <p className="text-center text-stone-400 text-sm mt-10">
            * Los precios pueden variar. Consultá disponibilidad por WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
