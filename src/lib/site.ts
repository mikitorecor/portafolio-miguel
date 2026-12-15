export const SITE = {
  name: "InfoTec",
  email: "riverosmrc@gmail.com",
  phoneDisplay: "+51 969 965 006",
  // Clave publica de Web3Forms: solo sirve para enviar mensajes a este correo.
  web3formsKey: "f84a2968-6832-4b8b-bfad-dd59e3180f02",
} as const;

export const PROJECT_TYPES = [
  "Landing Page",
  "Web de Negocio",
  "Tienda Online",
  "Proyecto a medida",
  "Tengo una idea y necesito asesoría",
] as const;

export const BUDGETS = [
  "Menos de $500",
  "$500 a $1.000",
  "$1.000 a $2.500",
  "Más de $2.500",
  "Todavía no lo sé",
] as const;

export const SOCIALS = [
  { label: "LinkedIn", icon: "Linkedin" },
  { label: "GitHub", icon: "Github" },
  { label: "Instagram", icon: "Instagram" },
] as const;

export const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
] as const;

export const STATS = [
  { value: "+40", label: "proyectos entregados" },
  { value: "98", label: "de satisfacción" },
  { value: "2-4", label: "semanas de entrega" },
];

export const SOLUTIONS = [
  {
    id: "landing",
    icon: "Rocket",
    title: "Landing Page de Alta Conversión",
    formValue: "Landing Page",
    idealFor:
      "Lanzar un producto, una campaña de Meta o Google Ads y captar leads rápido.",
    benefits: [
      "Texto enfocado en una sola acción",
      "Formulario que llega a tu correo",
      "Dominio y hosting configurados",
    ],
    delivery: "5 a 7 días",
    highlighted: true,
  },
  {
    id: "corporativa",
    icon: "Building2",
    title: "Web Corporativa / Negocio Local",
    formValue: "Web de Negocio",
    idealFor:
      "Clínicas, estudios, restaurantes, agencias y empresas que necesitan autoridad y aparecer en Google.",
    benefits: [
      "Aparece en Google con SEO técnico",
      "Servicios, fotos y testimonios",
      "Formulario y datos de contacto",
    ],
    delivery: "2 a 3 semanas",
    highlighted: false,
  },
  {
    id: "tienda",
    icon: "ShoppingBag",
    title: "Tienda Online / E-commerce",
    formValue: "Tienda Online",
    idealFor:
      "Marcas que quieren vender 24/7 y no depender solo de las redes sociales.",
    benefits: [
      "Catálogo que tú mismo administras",
      "Pasarela de pagos integrada",
      "Gestión de pedidos lista",
    ],
    delivery: "3 a 4 semanas",
    highlighted: false,
  },
  {
    id: "sistemas",
    icon: "LayoutDashboard",
    title: "Sistemas a Medida / Web Apps",
    formValue: "Proyecto a medida",
    idealFor:
      "Negocios con un proceso propio: reservas, inventario, clientes o paneles internos.",
    benefits: [
      "Reservas online automáticas",
      "Panel con usuarios y permisos",
      "Reportes de tu operación",
    ],
    delivery: "4 a 8 semanas",
    highlighted: false,
  },
] as const;

export const PROJECT_FILTERS = [
  { id: "all", label: "Todos" },
  { id: "negocios", label: "Negocios" },
] as const;

export type ProjectType = (typeof PROJECT_FILTERS)[number]["id"];

export const PROJECTS = [
  {
    id: "peruvian-tours",
    client: "Peruvian Tours",
    category: "Turismo",
    type: "negocios" as ProjectType,
    title: "Web de turismo con paquetes y reservas",
    summary:
      "Una agencia de viajes quería mostrar sus destinos y recibir solicitudes de reserva desde la propia web.",
    challenge:
      "La agencia vendía solo por redes sociales y mensajes sueltos. Los viajeros no encontraban precios ni detalles de los paquetes, y cada consulta se respondía a mano.",
    solution:
      "Diseñé un sitio con portada de destinos, catálogo de paquetes, páginas de hoteles y seguros, blog de viaje y un formulario de reserva que llega ordenado al correo del equipo.",
    metrics: [
      { value: "+65%", label: "consultas de reserva" },
      { value: "0.9 s", label: "tiempo de carga" },
    ],
    benefits: ["Catálogo de paquetes", "Formulario de reserva", "Diseño Mobile-First"],
    delivery: "2 semanas",
    domain: "peruviantours.pe",
    demoUrl: "/demo/peruvian-tours/index.html",
    image: "/peruvian-tours.webp",
    imageAlt:
      "Portada de la web Peruvian Tours con una vista de Machu Picchu y el título Viaje a cada rincón del Perú",
  },
  {
    id: "coopac-dac",
    client: "COOPAC-DAC",
    category: "Cooperativa",
    type: "negocios" as ProjectType,
    title: "Sistema de votaciones en línea para la Junta Directiva",
    summary:
      "Una cooperativa de Huancayo necesitaba elegir a su Junta Directiva sin filas, sin papeletas de papel y con un conteo confiable.",
    challenge:
      "La asamblea se hacía en una sola oficina y muchos socios no podían acercarse a votar. El conteo era manual, tardaba horas y siempre quedaban dudas sobre la transparencia.",
    solution:
      "Diseñé un sistema de votación con ingreso por DNI y clave, cédula con las listas y sus planes de trabajo, comprobante con código único y un panel para el comité electoral con la participación en vivo.",
    metrics: [
      { value: "1 240", label: "socios habilitados" },
      { value: "1 min", label: "para emitir el voto" },
    ],
    benefits: [
      "Ingreso con DNI y clave",
      "Un voto por socio",
      "Comprobante con código",
      "Panel de resultados",
    ],
    delivery: "2 semanas",
    domain: "coopac-dac.pe",
    demoUrl: "/demo/coopac-dac/index.html",
    image: "/coopac-dac.png",
    imageAlt:
      "Cédula de votación de la demo COOPAC-DAC con tres listas, el logo de la cooperativa y el aviso de que es una demo",
  },
] as const;

export type Project = (typeof PROJECTS)[number];

export const PROCESS = [
  {
    step: "01",
    title: "Reunión breve y propuesta",
    description:
      "Me cuentas tu idea y te doy un presupuesto claro, sin letra chica.",
    duration: "Día 1",
  },
  {
    step: "02",
    title: "Diseño y estructura",
    description:
      "Ves cómo quedará tu web antes de lanzarla, y apruebas cada pantalla.",
    duration: "Semana 1",
  },
  {
    step: "03",
    title: "Desarrollo y optimización",
    description:
      "Programo rápido y dejo tu web lista para celulares y para Google.",
    duration: "Semana 2-3",
  },
  {
    step: "04",
    title: "Lanzamiento y soporte",
    description:
      "Tu web queda online con capacitación para que sepas usarla sola.",
    duration: "Semana 4",
  },
] as const;

export const FAQ = [
  {
    q: "¿Cuánto tiempo demora tener mi página lista?",
    a: "Una landing page tarda entre 5 y 7 días. Una web de negocio tarda de 2 a 3 semanas y una tienda online, de 3 a 4. El plazo empieza cuando recibo el anticipo y tus textos.",
  },
  {
    q: "¿Incluye dominio (.com) y alojamiento (hosting)?",
    a: "Sí. Dejo tu dominio y tu hosting configurados y funcionando. El primer año lo cubro dentro del proyecto; después pagas la renovación directamente al proveedor y te aviso antes.",
  },
  {
    q: "¿La página se verá bien en celulares?",
    a: "Sí. Diseño primero para celular y reviso cada sección en pantallas pequeñas antes de entregar. Más del 70% de tus visitas va a llegar desde el teléfono.",
  },
  {
    q: "¿Cómo realizamos el pago y qué necesito para empezar?",
    a: "Pagas 50% al aprobar la propuesta y 50% al entregar. Para empezar necesito tu logo, tus fotos si tienes y una idea de lo que quieres. Si no tienes textos, los escribo yo.",
  },
] as const;
