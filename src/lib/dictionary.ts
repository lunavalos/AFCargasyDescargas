export type Locale = "es" | "en";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    capacities: string;
    services: string;
    gallery: string;
    contact: string;
    quote: string;
    callNow: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    displayTitle: string;
    taglineLine1: string;
    taglineLine2: string;
    brandPrefix: string;
    description: string;
    watchVideo: string;
    quoteNow: string;
    exploreServices: string;
    scrollHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    corridorLabel: string;
    corridorValue: string;
    cta: string;
    metrics: {
      value: string;
      numeric?: number;
      suffix?: string;
      prefix?: string;
      label: string;
      detail: string;
    }[];
  };
  capacities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    railcarsTitle: string;
    railcars: {
      code: string;
      name: string;
      detail: string;
    }[];
    commoditiesTitle: string;
    commodities: string[];
  };
  infrastructure: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: {
      value: string;
      label: string;
    }[];
    quoteCta: string;
    whatsappCta: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      tag: string;
      image: string;
    }[];
    warehousingTitle: string;
    warehousingDescription: string;
  };
  videos: {
    eyebrow: string;
    title: string;
    subtitle: string;
    youtubeCta: string;
    clips: {
      id: string;
      title: string;
      subtitle: string;
      src: string;
      poster: string;
    }[];
  };
  whyUs: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      text: string;
    }[];
    cta: string;
  };
  location: {
    eyebrow: string;
    title: string;
    description: string;
    nearbyTitle: string;
    nearbyCities: string[];
    parksTitle: string;
    parks: {
      time: string;
      name: string;
    }[];
    entryTitle: string;
    entryDescription: string;
    directionsCta: string;
  };
  clients: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    quoteCta: string;
    whatsappCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressLines: string[];
    entryLabel: string;
    entryText: string;
    phonesLabel: string;
    emailLabel: string;
    scheduleLabel: string;
    scheduleLines: string[];
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    sendingButton: string;
    successTitle: string;
    successBody: string;
    errorBody: string;
    sendErrorBody: string;
    recaptchaErrorBody: string;
    recaptchaNoticePrefix: string;
    recaptchaPrivacyLabel: string;
    recaptchaAndLabel: string;
    recaptchaTermsLabel: string;
    recaptchaNoticeSuffix: string;
  };
  footer: {
    tagline: string;
    privacyButton: string;
    rights: string;
    privacyTitle: string;
    close: string;
  };
}

export const CONTACT_INFO = {
  email: "contacto@afcargasydescargas.com",
  phones: [
    { display: "(844) 231-1308", href: "tel:+528442311308" },
    { display: "(844) 416-0870", href: "tel:+528444160870" },
    { display: "(844) 416-0880", href: "tel:+528444160880" },
  ],
  whatsappUrl: "https://wa.me/+528442311308",
  youtubeUrl: "https://www.youtube.com/watch?v=Mqs6ILkuvpg",
  youtubeEmbedId: "Mqs6ILkuvpg",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1800!2d-100.9923594!3d25.4692672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86886de2bd2df999%3A0x825bbba4d1782704!2sAF%20Cargas%20y%20Descargas!5e0!3m2!1ses!2smx!4v1",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=25.4692672,-100.9923594",
};

export const CLIENT_LOGOS = [
  { src: "/images/marcas/01.webp", alt: "Socio Comercial 1" },
  { src: "/images/marcas/03.webp", alt: "Socio Comercial 2" },
  { src: "/images/marcas/04.webp", alt: "Socio Comercial 3" },
  { src: "/images/marcas/05.webp", alt: "Socio Comercial 4" },
  { src: "/images/marcas/06.webp", alt: "Socio Comercial 5" },
  { src: "/images/marcas/07.webp", alt: "Socio Comercial 6" },
  { src: "/images/marcas/08.webp", alt: "Socio Comercial 7" },
  { src: "/images/marcas/09.webp", alt: "Socio Comercial 8" },
  { src: "/images/marcas/10.webp", alt: "Socio Comercial 9" },
  { src: "/images/marcas/11.webp", alt: "Socio Comercial 10" },
  { src: "/images/marcas/12.webp", alt: "Socio Comercial 11" },
  { src: "/images/marcas/acero-prime.png", alt: "Acero Prime" },
];

export const GALLERY_IMAGES = Array.from({ length: 12 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    id: num,
    full: `/images/gallery/${num}.jpg`,
    thumb: `/images/gallery/thumb-${num}.webp`,
  };
});

export const PRIVACY_NOTICE_TEXT = `De acuerdo a lo Previsto en la “Ley Federal de Protección de Datos Personales”, en sus artículos 1º, 2º, 3º fracción II, VIII, IX, X, XI y XIV, 4º, 5º fracción I, art. 17º y artículo 22º fracción II, declara AF Cargas y Descargas S.A. de C.V., ser una empresa legalmente constituida de conformidad con las leyes mexicanas, con domicilio en Juan Odonojú #987, Col. Virreyes Colonial, CP 25225, Saltillo, Coahuila, México; y como responsable del tratamiento de sus datos personales, hace de su conocimiento que la información de nuestros clientes es tratada de forma estrictamente confidencial por lo que al proporcionar sus datos personales, tales como:

• Nombre Completo.
• Dirección.
• Teléfonos de Hogar, Oficina y móviles.
• Correo Electrónico.

Estos serán utilizados única y exclusivamente para los siguientes fines:
• Información y Prestación de Servicios.
• Actualización de la Base de Datos.
• Cualquier finalidad análoga o compatible con las anteriores.

En el caso de Datos sensibles, tales como:
• Datos Financieros (Ingresos, Estados de Cuenta, y demás relacionados).
• Datos Patrimoniales (Bienes Materiales, Inmuebles, y demás relacionados).
• Datos Personales (Cónyuge, Estado Civil, Nacionalidad, Educación, Hijos, y demás relacionados).
• Referencias familiares y no familiares (Nombre, Dirección, Teléfono, relación, etc.).

Estos serán utilizados única y exclusivamente para los siguientes fines:
• Información y Prestación de Servicios.
• Cualquier finalidad análoga o compatible con la anterior.

Para prevenir el acceso no autorizado a sus datos personales y con el fin de asegurar que la información sea utilizada para los fines establecidos en este aviso de privacidad, hemos establecido diversos procedimientos con la finalidad de evitar el uso o divulgación no autorizados de sus datos, permitiéndonos tratarlos debidamente.

Así mismo, le informamos que sus datos personales no serán transmitidos para ser tratados por personas distintas a esta empresa. Todos sus datos personales son tratados de acuerdo a la legislación aplicable y vigente en el país, por ello le informamos que usted tiene en todo momento los derechos (ARCO) de acceder, rectificar, cancelar u oponerse al tratamiento que le damos a sus datos personales; derecho que podrá hacer valer a través del Área de Privacidad encargada de la seguridad de tratamiento de datos personales en los siguientes medios de contacto: Teléfono (844)-416-0870, o por medio de su correo electrónico: contacto@afcargasydescargas.com.

A través de estos canales usted podrá actualizar sus datos y especificar el medio por el cual desea recibir información, ya que en caso de no contar con esta especificación de su parte, AF Cargas y Descargas S.A. de C.V. establecerá libremente el canal que considere pertinente para enviarle información.

Este aviso de privacidad podrá ser modificado por AF Cargas y Descargas S.A. de C.V., dichas modificaciones serán oportunamente informadas a través de correo electrónico, teléfono, o cualquier otro medio de comunicación que AF Cargas y Descargas S.A. de C.V. determine para tal efecto.

ATENTAMENTE
AF Cargas y Descargas S.A. de C.V.`;

export const dictionaries: Record<Locale, Dictionary> = {
  es: {
    meta: {
      title: "AF Cargas y Descargas | Servicio de Ferrocarril Crossdock en Saltillo",
      description:
        "Empresa dedicada a la logística con más de 30 años de experiencia ofreciendo el Servicio de Ferrocarril crossdock para la industria intra-México y Estados Unidos - Canadá - México.",
    },
    nav: {
      home: "Inicio",
      about: "Nosotros",
      capacities: "Capacidades",
      services: "Servicios",
      gallery: "Galería",
      contact: "Contacto",
      quote: "Cotizar Ahora",
      callNow: "Llamar (844) 416-0870",
      languageLabel: "ES",
    },
    hero: {
      eyebrow: "SALTILLO, COAHUILA · DESDE 1990",
      displayTitle: "A.F. CARGAS Y DESCARGAS",
      taglineLine1: "SERVICIO DE FERROCARRIL CROSSDOCK",
      taglineLine2: "Más de 30 años de experiencia.",
      brandPrefix: "AF Cargas y Descargas",
      description:
        "— más de 30 años de experiencia en logística ferroviaria crossdock para la industria intra-México y Estados Unidos – Canadá – México.",
      watchVideo: "Ver Video",
      quoteNow: "Cotizar Ahora",
      exploreServices: "Ver Servicios",
      scrollHint: "Desliza para explorar",
    },
    about: {
      eyebrow: "Nosotros",
      title: "MÁS DE 30 AÑOS EN LOGÍSTICA FERROVIARIA",
      lead: "Somos una empresa dedicada a la logística, con más de 30 años de experiencia ofreciendo el Servicio de Ferrocarril crossdock listo para enviar y recibir productos para la industria intra-México y Estados Unidos - Canadá - México.",
      body: "Brindamos servicios a la industria en general, especialmente a la manufactura de productos industriales y automotrices, compañías acereras y muchas más. Contamos con montacargas para manejar de 6,000 libras hasta 20 toneladas y grúa viajera de 25 toneladas. Tenemos experiencia en el ramo ferroviario desde 1990 y somos socios de negocio de las principales compañías ferroviarias de México, Estados Unidos y Canadá.",
      corridorLabel: "Cobertura Ferroviaria",
      corridorValue: "Intra-México · Estados Unidos · Canadá · México",
      cta: "Cotizar Ahora",
      metrics: [
        {
          value: "1990",
          numeric: 1990,
          label: "Experiencia desde",
          detail: "Más de 30 años en el ramo ferroviario",
        },
        {
          value: "4",
          numeric: 4,
          label: "Vías ferroviarias",
          detail: "Espuela de ferrocarril propia",
        },
        {
          value: "13",
          numeric: 13,
          label: "Furgones / día",
          detail: "Capacidad diaria de operación",
        },
        {
          value: "2,500",
          numeric: 2500,
          suffix: " m²",
          label: "Bodega cubierta",
          detail: "Área de almacenamiento industrial",
        },
        {
          value: "25",
          numeric: 25,
          suffix: " Ton",
          label: "Grúa viajera",
          detail: "Manejo de carga pesada y acero",
        },
        {
          value: "20",
          numeric: 20,
          suffix: " Ton",
          label: "Montacargas",
          detail: "Equipos de 6,000 lb hasta 20 toneladas",
        },
      ],
    },
    capacities: {
      eyebrow: "Capacidades",
      title: "EQUIPO FERROVIARIO Y MERCANCÍAS",
      subtitle:
        "Manejamos vagones de 50 pies, 60 pies, 86 pies, góndolas abiertas y cubiertas, Flat Cars, Centerbeam Car y Hopper Car con amplia variedad de productos industriales.",
      railcarsTitle: "Tipos de Vagones",
      railcars: [
        { code: "50' / 60' / 86'", name: "Furgones (Boxcars)", detail: "Vagones cerrados de 50, 60 y 86 pies" },
        { code: "GON", name: "Góndolas", detail: "Góndolas abiertas y cubiertas" },
        { code: "FLAT", name: "Flat Cars", detail: "Plataformas para carga sobredimensionada" },
        { code: "CB", name: "Centerbeam Car", detail: "Especializados para madera y materiales largos" },
        { code: "HOP", name: "Hopper Car", detail: "Vagones tolva para materiales a granel" },
      ],
      commoditiesTitle: "Productos que Manejamos",
      commodities: [
        "Autopartes",
        "Bobinas y placa de acero",
        "Barras y tubos de acero",
        "Carga paletizada",
        "Envases de metal / plástico",
        "Tablas de madera",
        "Maquinaria pesada",
        "Súper sacos",
        "Rollos de papel",
        "Loseta",
        "Electrodomésticos",
        "Plástico",
      ],
    },
    infrastructure: {
      eyebrow: "Infraestructura",
      title: "ESPUELA DE FERROCARRIL CON 4 VÍAS",
      description:
        "Espuela de ferrocarril con 4 vías, con capacidad para manejar 13 furgones por día. Contamos con servicio de patio de la compañía Kansas City Southern de México de Lunes a Sábado.",
      highlights: [
        { value: "4 Vías", label: "Espuela de ferrocarril" },
        { value: "13 / día", label: "Capacidad en furgones" },
        { value: "Lun – Sáb", label: "Servicio de patio KCSM" },
      ],
      quoteCta: "Cotizar Ahora",
      whatsappCta: "Enviar WhatsApp",
    },
    services: {
      eyebrow: "Nuestros Servicios",
      title: "SOLUCIONES DE CARGA, DESCARGA Y ALMACENAJE",
      subtitle:
        "Operación especializada para la industria manufacturera, automotriz y acerera.",
      items: [
        {
          id: "paletizado",
          title: "Carga y Descarga de Material Paletizado en Furgones",
          tag: "Crossdock",
          image: "/images/gallery/03.jpg",
        },
        {
          id: "automotriz",
          title: "Manejo de material automotriz",
          tag: "Industria Automotriz",
          image: "/images/gallery/07.jpg",
        },
        {
          id: "placa",
          title: "Carga, Descarga y Manejo de Placa",
          tag: "Acero",
          image: "/images/gallery/01.jpg",
        },
        {
          id: "bodega",
          title: "Almacenamiento de Materiales en Bodega de 2,500 m²",
          tag: "Almacenamiento",
          image: "/images/gallery/02.jpg",
        },
        {
          id: "rollos",
          title: "Carga, Descarga y Manejo de Rollos de Acero",
          tag: "Bobinas",
          image: "/images/gallery/10.jpg",
        },
        {
          id: "grua",
          title: "Grúa Viajera con capacidad de 25 Toneladas",
          tag: "Carga Pesada",
          image: "/images/gallery/05.jpg",
        },
      ],
      warehousingTitle: "Almacenamiento Industrial",
      warehousingDescription:
        "Contamos con un área de 2,500 m² y montacargas con capacidad de 6,000 libras y de 20 toneladas, así como grúa viajera de 25 toneladas.",
    },
    videos: {
      eyebrow: "Video Presentación",
      title: "NUESTRAS OPERACIONES EN ACCIÓN",
      subtitle:
        "Conoce nuestras maniobras ferroviarias, patio de espuelas y equipo en operación en Saltillo, Coahuila.",
      youtubeCta: "Ver Video Institucional en YouTube",
      clips: [
        {
          id: "v1",
          title: "Operación Ferroviaria Crossdock",
          subtitle: "Maniobras en espuela y furgones",
          src: "/videos/full.mp4",
          poster: "/images/gallery/10.jpg",
        },
        {
          id: "v2",
          title: "Patio y Manejo de Materiales",
          subtitle: "Montacargas y descarga en patio",
          src: "/videos/full (1).mp4",
          poster: "/images/gallery/07.jpg",
        },
        {
          id: "v3",
          title: "Bodega y Grúa Viajera 25 Ton",
          subtitle: "Infraestructura cubierta de 2,500 m²",
          src: "/videos/full (2).mp4",
          poster: "/images/gallery/05.jpg",
        },
      ],
    },
    whyUs: {
      title: "POR QUÉ TRABAJAR CON AF CARGAS Y DESCARGAS",
      subtitle:
        "Lo que debes saber antes de enviar o recibir tu carga por ferrocarril en Saltillo.",
      items: [
        {
          title: "Experiencia ferroviaria desde 1990",
          text: "Más de 30 años en el ramo ferroviario. Somos socios de negocio de las principales compañías ferroviarias de México, Estados Unidos y Canadá.",
        },
        {
          title: "Espuela propia de 4 vías",
          text: "Capacidad para manejar 13 furgones por día, con servicio de patio de Kansas City Southern de México de lunes a sábado.",
        },
        {
          title: "Ubicación estratégica",
          text: "A 10 minutos del complejo General Motors de Ramos Arizpe y del Parque Industrial FINSA, y cerca de Monterrey, Monclova, Torreón y Nuevo Laredo.",
        },
        {
          title: "Equipo para carga pesada",
          text: "Montacargas para manejar desde 6,000 libras hasta 20 toneladas y grúa viajera con capacidad de 25 toneladas.",
        },
        {
          title: "Almacenamiento bajo techo",
          text: "Bodega de 2,500 m² para resguardar tus materiales antes o después de la maniobra de carga y descarga.",
        },
        {
          title: "Horario amplio de atención",
          text: "Lunes a viernes de 8:00 am a 11:30 pm y sábados de 8:00 am a 3:00 pm.",
        },
      ],
      cta: "Cotizar Ahora",
    },
    location: {
      eyebrow: "Ubicación Estratégica",
      title: "EN EL CORAZÓN INDUSTRIAL DE SALTILLO",
      description:
        "Nuestras instalaciones están ubicadas en un punto estratégico y céntrico de la ciudad de Saltillo, Coahuila, a muy corta distancia de ciudades industriales clave como Monterrey, Monclova, Torreón y Nuevo Laredo. Estamos a 10 minutos del complejo General Motors de Ramos Arizpe y del Parque Industrial FINSA, a 15 minutos del Parque Industrial Ramos Arizpe, a 20 minutos del Parque Industrial Santa María y a 45 minutos del Parque Industrial Chrysler Derramadero.",
      nearbyTitle: "Conexión Regional",
      nearbyCities: ["Monterrey", "Monclova", "Torreón", "Nuevo Laredo"],
      parksTitle: "Tiempos a Parques Industriales",
      parks: [
        { time: "10 min", name: "Complejo General Motors de Ramos Arizpe" },
        { time: "10 min", name: "Parque Industrial FINSA" },
        { time: "15 min", name: "Parque Industrial Ramos Arizpe" },
        { time: "20 min", name: "Parque Industrial Santa María" },
        { time: "45 min", name: "Parque Industrial Chrysler Derramadero" },
      ],
      entryTitle: "Entrada de Mercancía",
      entryDescription: "Llegada por Blvd. Vito Alessio Robles y Prol. Martín Enríque.",
      directionsCta: "Cómo Llegar en Google Maps",
    },
    clients: {
      eyebrow: "Trayectoria",
      title: "NUESTROS CLIENTES Y SOCIOS COMERCIALES",
      subtitle:
        "Socios de negocio de las principales compañías ferroviarias y empresas industriales de México, Estados Unidos y Canadá.",
    },
    gallery: {
      eyebrow: "Galería",
      title: "INSTALACIONES Y MANIOBRAS",
      subtitle:
        "Explora nuestras vías ferroviarias, bodega de 2,500 m², grúa viajera de 25 toneladas y flota de montacargas.",
      closeLabel: "Cerrar vista ampliada",
      prevLabel: "Imagen anterior",
      nextLabel: "Imagen siguiente",
    },
    ctaBanner: {
      eyebrow: "Cargas y Descargas",
      title: "LISTOS PARA TU OPERACIÓN FERROVIARIA",
      description:
        "Servicio de Ferrocarril crossdock listo para enviar y recibir productos para la industria intra-México y Estados Unidos - Canadá - México.",
      quoteCta: "Cotizar Ahora",
      whatsappCta: "Enviar WhatsApp",
    },
    contact: {
      eyebrow: "Contacto",
      title: "CONTÁCTANOS AHORA",
      subtitle:
        "Envíanos un mensaje o comunícate directamente con nuestro equipo en Saltillo, Coahuila.",
      addressLabel: "Dirección",
      addressLines: [
        "Juan Odonojú #987",
        "Colonia Virreyes Colonial, CP 25225",
        "Saltillo, Coahuila, México",
      ],
      entryLabel: "Entrada de Mercancía",
      entryText: "Llegada por Blvd. Vito Alessio Robles y Prol. Martín Enríque",
      phonesLabel: "Teléfonos",
      emailLabel: "Correo Electrónico",
      scheduleLabel: "Horarios",
      scheduleLines: [
        "Lunes – Viernes: 8:00 am – 11:30 pm",
        "Sábado: 8:00 am – 3:00 pm",
      ],
      formTitle: "Envíanos un e-mail",
      formSubtitle: "Envíanos un mensaje a través de nuestro formulario de contacto:",
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre o empresa",
      emailFieldLabel: "Email",
      emailPlaceholder: "correo@empresa.com",
      phoneLabel: "Teléfono",
      phonePlaceholder: "(844) 000-0000",
      messageLabel: "Mensaje",
      messagePlaceholder: "Cuéntanos sobre tu carga, tipo de vagón o requerimiento...",
      submitButton: "Enviar Mensaje",
      sendingButton: "Enviando...",
      successTitle: "Mensaje recibido",
      successBody:
        "Gracias por contactarnos. Nuestro equipo revisará tu solicitud y responderá a la brevedad.",
      errorBody: "Por favor completa todos los campos requeridos.",
      sendErrorBody:
        "No se pudo enviar el mensaje en este momento. Inténtalo nuevamente o contáctanos por teléfono o WhatsApp.",
      recaptchaErrorBody:
        "No pudimos completar la verificación de seguridad (reCAPTCHA). Inténtalo nuevamente o contáctanos por teléfono o WhatsApp.",
      recaptchaNoticePrefix:
        "Este sitio está protegido por reCAPTCHA y se aplican la ",
      recaptchaPrivacyLabel: "Política de Privacidad",
      recaptchaAndLabel: " y los ",
      recaptchaTermsLabel: "Términos de Servicio",
      recaptchaNoticeSuffix: " de Google.",
    },
    footer: {
      tagline:
        "Servicio de Ferrocarril crossdock intra-México y Estados Unidos - Canadá - México desde 1990.",
      privacyButton: "Aviso de Privacidad",
      rights: "Derechos Reservados — AF Cargas y Descargas S.A. de C.V.",
      privacyTitle: "AVISO DE PRIVACIDAD",
      close: "Cerrar",
    },
  },

  en: {
    meta: {
      title: "AF Cargas y Descargas | Rail Crossdock Logistics in Saltillo, Mexico",
      description:
        "Company dedicated to logistics services with 30 years of experience offering Rail Crossdock shipping and receiving for industry intra-Mexico and USA - Canada - Mexico.",
    },
    nav: {
      home: "Home",
      about: "About Us",
      capacities: "Capacity",
      services: "Services",
      gallery: "Gallery",
      contact: "Contact Us",
      quote: "Contact Us Now",
      callNow: "Call (844) 416-0870",
      languageLabel: "EN",
    },
    hero: {
      eyebrow: "SALTILLO, COAHUILA · SINCE 1990",
      displayTitle: "A.F. CARGAS Y DESCARGAS",
      taglineLine1: "RAIL CROSSDOCK LOGISTICS",
      taglineLine2: "30 years of experience.",
      brandPrefix: "AF Cargas y Descargas",
      description:
        "— 30 years of experience offering Rail Crossdock service shipping and receiving products intra-Mexico and USA – Canada – Mexico.",
      watchVideo: "Watch Video",
      quoteNow: "Get a Quote",
      exploreServices: "Explore Services",
      scrollHint: "Scroll to explore",
    },
    about: {
      eyebrow: "About Us",
      title: "30 YEARS OF RAIL CROSSDOCK EXPERIENCE",
      lead: "We are a company dedicated to logistics services with 30 years of experience offering Rail Crossdock service, shipping and receiving products for industry intra-Mexico and USA - Canada - Mexico.",
      body: "We offer our services to all industries, especially industrial and automotive manufacturing, steel companies, and more. We have lift trucks that handle from 6,000 lb up to 20 tons and a bridge crane with 25 tons capacity. We have experience in the railroad trade since 1990 and are business partners of the main railway companies in Mexico, the US, and Canada.",
      corridorLabel: "Rail Corridor",
      corridorValue: "Intra-Mexico · USA · Canada · Mexico",
      cta: "Contact Us Now",
      metrics: [
        {
          value: "1990",
          numeric: 1990,
          label: "Railroad trade since",
          detail: "30 years of proven experience",
        },
        {
          value: "4",
          numeric: 4,
          label: "Railroad spurs",
          detail: "Private on-site rail siding",
        },
        {
          value: "13",
          numeric: 13,
          label: "Rail boxcars / day",
          detail: "Daily handling capacity",
        },
        {
          value: "2,500",
          numeric: 2500,
          suffix: " m²",
          label: "Warehousing area",
          detail: "Covered industrial storage",
        },
        {
          value: "25",
          numeric: 25,
          suffix: " Ton",
          label: "Bridge crane",
          detail: "Heavy steel & machinery handling",
        },
        {
          value: "20",
          numeric: 20,
          suffix: " Ton",
          label: "Lift trucks",
          detail: "6,000 lb up to 20 ton capacity",
        },
      ],
    },
    capacities: {
      eyebrow: "Capacity",
      title: "RAIL EQUIPMENT & COMMODITIES",
      subtitle:
        "We handle 50ft, 60ft, and 86ft Boxcars, Open and Covered Gondolas, Flat Cars, Centerbeam Cars, and Hopper Cars across a broad range of industrial commodities.",
      railcarsTitle: "Railcar Types",
      railcars: [
        { code: "50' / 60' / 86'", name: "Boxcars", detail: "50ft, 60ft, and 86ft enclosed boxcars" },
        { code: "GON", name: "Gondolas", detail: "Open and covered gondolas" },
        { code: "FLAT", name: "Flat Cars", detail: "Heavy and oversized freight platforms" },
        { code: "CB", name: "Centerbeam Car", detail: "Lumber and long structural materials" },
        { code: "HOP", name: "Hopper Car", detail: "Bulk commodity railcars" },
      ],
      commoditiesTitle: "Commodities We Handle",
      commodities: [
        "Auto Parts",
        "Steel Coils and Plate",
        "Steel Bars and Pipe",
        "Palletized Freight",
        "Metal / Plastic Containers",
        "Lumber",
        "Heavy Machinery",
        "Super Sacks",
        "Paper Rolls",
        "Tile",
        "Appliances",
        "Plastic",
      ],
    },
    infrastructure: {
      eyebrow: "Infrastructure",
      title: "4 RAILROAD SPURS ON SITE",
      description:
        "4 Railroad spurs with capacity to handle 13 Rail Boxcars per day. We have yard service from Kansas City Southern de Mexico from Monday to Saturday.",
      highlights: [
        { value: "4 Spurs", label: "On-site railroad tracks" },
        { value: "13 / day", label: "Rail boxcars capacity" },
        { value: "Mon – Sat", label: "KCSM yard service" },
      ],
      quoteCta: "Contact Us Now",
      whatsappCta: "Send WhatsApp",
    },
    services: {
      eyebrow: "Our Services",
      title: "LOADING, UNLOADING & WAREHOUSING",
      subtitle:
        "Specialized operations for manufacturing, automotive, and steel industries.",
      items: [
        {
          id: "paletizado",
          title: "Loading and unloading of palletized materials in railcars",
          tag: "Crossdock",
          image: "/images/gallery/03.jpg",
        },
        {
          id: "automotriz",
          title: "Automotive material handling",
          tag: "Automotive",
          image: "/images/gallery/07.jpg",
        },
        {
          id: "placa",
          title: "Loading, unloading and handling of steel plate",
          tag: "Steel",
          image: "/images/gallery/01.jpg",
        },
        {
          id: "bodega",
          title: "Warehousing facilities of 2,500 square meters",
          tag: "Warehousing",
          image: "/images/gallery/02.jpg",
        },
        {
          id: "rollos",
          title: "Loading, unloading and handling of steel coils",
          tag: "Coils",
          image: "/images/gallery/10.jpg",
        },
        {
          id: "grua",
          title: "Bridge crane with 25 tons capacity",
          tag: "Heavy Lift",
          image: "/images/gallery/05.jpg",
        },
      ],
      warehousingTitle: "Industrial Warehousing",
      warehousingDescription:
        "We have an area of 2,500 square meters, lift trucks that handle from 6,000 lb up to 20 tons, and a bridge crane with 25 tons capacity.",
    },
    videos: {
      eyebrow: "Video Presentation",
      title: "OUR OPERATIONS IN ACTION",
      subtitle:
        "Watch our rail crossdock maneuvers, 4-spur rail yard, and heavy equipment operating in Saltillo, Coahuila.",
      youtubeCta: "Watch Full Presentation on YouTube",
      clips: [
        {
          id: "v1",
          title: "Rail Crossdock Operations",
          subtitle: "Railcar switching and transloading",
          src: "/videos/full.mp4",
          poster: "/images/gallery/10.jpg",
        },
        {
          id: "v2",
          title: "Yard & Material Handling",
          subtitle: "Forklift loading and automotive racks",
          src: "/videos/full (1).mp4",
          poster: "/images/gallery/07.jpg",
        },
        {
          id: "v3",
          title: "Warehouse & 25-Ton Bridge Crane",
          subtitle: "2,500 m² indoor industrial facility",
          src: "/videos/full (2).mp4",
          poster: "/images/gallery/05.jpg",
        },
      ],
    },
    whyUs: {
      title: "WHY WORK WITH AF CARGAS Y DESCARGAS",
      subtitle:
        "What you should know before shipping or receiving your freight by rail in Saltillo.",
      items: [
        {
          title: "Railroad experience since 1990",
          text: "Over 30 years in the railroad trade. We are business partners of the main railway companies in Mexico, the US and Canada.",
        },
        {
          title: "Our own 4-spur rail yard",
          text: "Capacity to handle 13 rail boxcars per day, with yard service from Kansas City Southern de Mexico from Monday to Saturday.",
        },
        {
          title: "Strategic location",
          text: "10 minutes from the General Motors Ramos Arizpe complex and the FINSA Industrial Park, and close to Monterrey, Monclova, Torreón and Nuevo Laredo.",
        },
        {
          title: "Heavy-duty equipment",
          text: "Lift trucks that handle from 6,000 lb up to 20 tons and a bridge crane with 25 tons capacity.",
        },
        {
          title: "Indoor warehousing",
          text: "A 2,500 m² warehouse to keep your materials safe before or after loading and unloading.",
        },
        {
          title: "Extended service hours",
          text: "Monday to Friday from 8:00 am to 11:30 pm and Saturday from 8:00 am to 3:00 pm.",
        },
      ],
      cta: "Contact Us Now",
    },
    location: {
      eyebrow: "Strategic Location",
      title: "IN THE INDUSTRIAL HEART OF SALTILLO",
      description:
        "Our facilities are located at a strategic, central point in the city of Saltillo, Coahuila, at very short distances from key industrial cities such as Monterrey, Monclova, Torreón and Nuevo Laredo. We are 10 minutes from the General Motors Ramos Arizpe complex and the FINSA Industrial Park, 15 minutes from the Ramos Arizpe Industrial Park, 20 minutes from the Santa María Industrial Park and 45 minutes from the Chrysler Derramadero Industrial Park.",
      nearbyTitle: "Regional Connectivity",
      nearbyCities: ["Monterrey", "Monclova", "Torreón", "Nuevo Laredo"],
      parksTitle: "Drive Times to Industrial Parks",
      parks: [
        { time: "10 min", name: "General Motors Ramos Arizpe Complex" },
        { time: "10 min", name: "FINSA Industrial Park" },
        { time: "15 min", name: "Ramos Arizpe Industrial Park" },
        { time: "20 min", name: "Santa María Industrial Park" },
        { time: "45 min", name: "Chrysler Derramadero Industrial Park" },
      ],
      entryTitle: "Merchandise Entry",
      entryDescription: "Arrival from Blvd. Vito Alessio Robles and then Prol. Martín Enríque.",
      directionsCta: "Get Directions on Google Maps",
    },
    clients: {
      eyebrow: "Track Record",
      title: "OUR CLIENTS & COMMERCIAL PARTNERS",
      subtitle:
        "Business partners of the main railway companies and industrial leaders across Mexico, the United States, and Canada.",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "FACILITIES & OPERATIONS",
      subtitle:
        "Explore our 4 railroad spurs, 2,500 m² warehouse, 25-ton bridge crane, and heavy lift truck fleet.",
      closeLabel: "Close full view",
      prevLabel: "Previous image",
      nextLabel: "Next image",
    },
    ctaBanner: {
      eyebrow: "Loading & Unloading",
      title: "READY FOR YOUR RAIL OPERATION",
      description:
        "Rail Crossdock service shipping and receiving products for industry intra-Mexico and USA - Canada - Mexico.",
      quoteCta: "Contact Us Now",
      whatsappCta: "Send WhatsApp",
    },
    contact: {
      eyebrow: "Contact",
      title: "CONTACT US NOW",
      subtitle:
        "Send us a message or reach our operations team directly in Saltillo, Coahuila.",
      addressLabel: "Address",
      addressLines: [
        "Juan Odonojú #987",
        "Colonia Virreyes Colonial, Zip Code 25225",
        "Saltillo, Coahuila, Mexico",
      ],
      entryLabel: "Merchandise Entry",
      entryText: "Arrival from Blvd. Vito Alessio Robles and then Prol. Martín Enríque",
      phonesLabel: "Phone Numbers",
      emailLabel: "E-mail",
      scheduleLabel: "Schedule",
      scheduleLines: [
        "Monday – Friday: 8:00 am – 11:30 pm",
        "Saturday: 8:00 am – 3:00 pm",
      ],
      formTitle: "Send us an E-mail",
      formSubtitle: "You can send us a message through our contact form:",
      nameLabel: "Name",
      namePlaceholder: "Your name or company",
      emailFieldLabel: "Email",
      emailPlaceholder: "email@company.com",
      phoneLabel: "Phone",
      phonePlaceholder: "(844) 000-0000",
      messageLabel: "Message",
      messagePlaceholder: "Tell us about your freight, railcar type, or warehousing needs...",
      submitButton: "Send Message",
      sendingButton: "Sending...",
      successTitle: "Message received",
      successBody:
        "Thank you for reaching out. Our team will review your request and get back to you shortly.",
      errorBody: "Please fill in all required fields.",
      sendErrorBody:
        "Could not send your message right now. Please try again or reach us by phone or WhatsApp.",
      recaptchaErrorBody:
        "We could not complete the security verification (reCAPTCHA). Please try again or reach us by phone or WhatsApp.",
      recaptchaNoticePrefix:
        "This site is protected by reCAPTCHA and the Google ",
      recaptchaPrivacyLabel: "Privacy Policy",
      recaptchaAndLabel: " and ",
      recaptchaTermsLabel: "Terms of Service",
      recaptchaNoticeSuffix: " apply.",
    },
    footer: {
      tagline:
        "Rail Crossdock service intra-Mexico and USA - Canada - Mexico since 1990.",
      privacyButton: "Privacy Policy (Spanish)",
      rights: "All Rights Reserved — AF Cargas y Descargas S.A. de C.V.",
      privacyTitle: "AVISO DE PRIVACIDAD",
      close: "Close",
    },
  },
};
