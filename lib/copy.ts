import type { Lang } from "@/lib/types"

export type Copy = {
  skip: string
  nav: { home: string; cabin: string; area: string; services: string; request: string }
  hero: {
    kicker: string
    title: string
    lead: string
    primary: string
    secondary: string
    score: string
  }
  story: { eyebrow: string; title: string; p1: string; p2: string }
  facts: { label: string; value: string }[]
  host: { eyebrow: string; title: string; body: string; more: string }
  reviewsTitle: string
  reviewsLead: string
  reviews: { name: string; place: string; quote: string }[]
  scores: { label: string; value: string }[]
  homeCta: { title: string; body: string; button: string }
  gallery: {
    title: string
    lead: string
    all: string
    house: string
    garden: string
    island: string
    open: string
    close: string
    prev: string
    next: string
    count: string
  }
  cabin: {
    eyebrow: string
    title: string
    lead: string
    sleepTitle: string
    sleepBody: string
    kitchenTitle: string
    kitchenBody: string
    outsideTitle: string
    outsideBody: string
    rulesTitle: string
    rules: string[]
    practicalTitle: string
    practical: { label: string; value: string }[]
  }
  area: {
    eyebrow: string
    title: string
    lead: string
    p1: string
    p2: string
    nearTitle: string
    near: { place: string; distance: string; note: string }[]
    doTitle: string
    doItems: string[]
    mapTitle: string
    mapLink: string
    addressLabel: string
    address: string
    servicesLink: string
  }
  services: {
    eyebrow: string
    title: string
    lead: string
    score: string
    p1: string
    p2: string
    whatsapp: string
    stay: string
    offeringsTitle: string
    offerings: { title: string; body: string }[]
    alsoTitle: string
    also: string[]
    practicalTitle: string
    practical: { label: string; value: string }[]
    reviewsTitle: string
    reviewsLead: string
    reviews: { name: string; quote: string }[]
    ctaTitle: string
    ctaBody: string
    maps: string
    posterAlt: string
  }
  form: {
    eyebrow: string
    title: string
    lead: string
    asideTitle: string
    aside: string[]
    asideActivity: string[]
    kindLabel: string
    kindStay: string
    kindActivity: string
    name: string
    email: string
    phone: string
    phoneHint: string
    checkIn: string
    checkOut: string
    guests: string
    guestOne: string
    guestTwo: string
    arrival: string
    arrivalUnset: string
    arrivalUnsure: string
    pets: string
    note: string
    noteHint: string
    activity: string
    activityUnset: string
    activities: Record<
      | "volcanoes"
      | "kayak"
      | "coffee"
      | "petroglyphs"
      | "tierra-colorada"
      | "scooter",
      string
    >
    date: string
    question: string
    questionHint: string
    rules: string
    submit: string
    submitActivity: string
    sending: string
    errors: {
      name: string
      email: string
      dates: string
      missing: string
      past: string
      arrival: string
      rules: string
      activity: string
      date: string
      question: string
      send: string
    }
    successTitle: string
    successBody: string
    copy: string
    copied: string
    mail: string
    another: string
    savedTitle: string
    savedEmpty: string
    remove: string
    nights: string
    petsYes: string
    petsNo: string
    price: string
    priceActivity: string
  }
  google: {
    listing: string
    review: string
    cabin: { eyebrow: string; title: string; body: string; score: string }
    tours: { eyebrow: string; title: string; body: string; score: string }
    reviews: {
      count: string
      all: string
      cabin: { eyebrow: string; title: string; lead: string }
      tours: { eyebrow: string; title: string; lead: string }
    }
  }
  footer: {
    line: string
    note: string
    booking: string
    cabin: string
    tours: string
    reviewCabin: string
    reviewTours: string
  }
  action: { stay: string; tours: string; hint: string }
  pull: { value: string; label: string }[]
  steps: { title: string; text: string }[]
}

export const copy: Record<Lang, Copy> = {
  es: {
    skip: "Ir al contenido",
    nav: { home: "La casa", cabin: "Cabaña", area: "Balgüe", services: "Tours", request: "Reservar" },
    hero: {
      kicker: "Balgüe · Isla de Ometepe",
      title: "Cabaña El Ojoche",
      lead: "Una casa de madera y bambú, una hamaca bajo el techo de teja, y un jardín donde los bananos cuelgan sobre la mesa. La casa entera es tuya.",
      primary: "Pedir estas fechas",
      secondary: "Ver las 19 fotos",
      score: "9,2 · maravilloso · 25 reseñas",
    },
    story: {
      eyebrow: "Una cabaña, no una habitación de hotel",
      title: "Suelo rojo, mosquitero, y café en la mesa del jardín.",
      p1: "El Ojoche es un apartamento con entrada propia: una habitación, un baño, una cocina pequeña y unos 35 metros cuadrados. Cocinas, duermes bajo un mosquitero, y en la mañana te sientas afuera entre las plantas.",
      p2: "La casa está en Balgüe, a unos 900 metros del centro y a unos minutos a pie de los restaurantes. Los huéspedes la califican con 9,2. Limpieza: 9,8. Anfitrión: 9,9.",
    },
    facts: [
      { label: "Huéspedes", value: "2" },
      { label: "Habitación", value: "1" },
      { label: "Baño", value: "1" },
      { label: "Superficie", value: "35 m²" },
      { label: "Cocina", value: "Cocina pequeña, refrigeradora, mesa" },
      { label: "Afuera", value: "Jardín, porche, hamaca" },
      { label: "Wifi", value: "Gratis" },
      { label: "Mascotas", value: "Bienvenidas, sin cargo" },
      { label: "Estacionamiento", value: "Gratis, privado, cerca" },
      { label: "Pago", value: "Solo efectivo" },
    ],
    host: {
      eyebrow: "Junior",
      title: "El anfitrión vive en la isla.",
      body: "Los huéspedes hablan de Junior y de su esposa como de personas que se fijan en lo que te hace falta. Junior también es guía: sube contigo al Maderas, consigue una bici o un taxi de vuelta al ferry. El masaje y los tratamientos se piden aparte.",
      more: "Ver los tours y el scooter",
    },
    reviewsTitle: "Lo que los huéspedes se llevaron",
    reviewsLead: "Fragmentos de reseñas públicas. Los puntajes salen de 25 estadías.",
    reviews: [
      {
        name: "Kelly",
        place: "Australia",
        quote:
          "Junior was an excellent host and always made sure we had everything we needed. The cabin is very cute and we loved having the use of the kitchen.",
      },
      {
        name: "Alexandra",
        place: "Canadá",
        quote:
          "It is so mindfully built and on the most beautiful land with a medicine herb garden. I am so glad I stayed there.",
      },
      {
        name: "Corinne",
        place: "Estados Unidos",
        quote:
          "Total immersion in the Ometepe lifestyle. Beautiful cabana, very exotic and island like. Comfortable bed, and a little kitchen.",
      },
      {
        name: "Lewis",
        place: "Reino Unido",
        quote:
          "Great spot to stay in Ometepe, perfect location with everything you need. Junior has lived on the island his whole life and is a very good tour guide.",
      },
      {
        name: "Marina",
        place: "Francia",
        quote:
          "Junior and his wife are great hosts. We did the Maderas volcano together and I learned a lot about the local culture and nature.",
      },
      {
        name: "Aniek",
        place: "Países Bajos",
        quote:
          "We booked for 4 nights but extended it for a whole week. It was so nice to have our own apartment and garden. Super clean.",
      },
    ],
    scores: [
      { label: "Anfitrión", value: "9,9" },
      { label: "Limpieza", value: "9,8" },
      { label: "Comodidad", value: "9,3" },
      { label: "Ubicación", value: "9,1" },
      { label: "Calidad-precio", value: "9,0" },
      { label: "Instalaciones", value: "8,9" },
    ],
    homeCta: {
      title: "Las fechas siguen libres hasta que Junior diga que sí.",
      body: "Una solicitud no es una reserva. Eliges las noches, Junior confirma en persona, y pagas en efectivo al llegar. El precio depende de las fechas y no está fijado en este sitio.",
      button: "Ir a la solicitud",
    },
    gallery: {
      title: "Diecinueve fotos de la casa y de la isla",
      lead: "La misma serie de la página de alquiler: la cabaña, el jardín, y lo que se ve cuando sales con Junior.",
      all: "Todo",
      house: "La casa",
      garden: "El jardín",
      island: "La isla",
      open: "Ampliar foto",
      close: "Cerrar",
      prev: "Foto anterior",
      next: "Foto siguiente",
      count: "foto",
    },
    cabin: {
      eyebrow: "La estadía",
      title: "Lo que la casa te da, y lo que no promete.",
      lead: "Una cama grande. Una ducha fría, que en esta isla molesta menos de lo que parece. Un ventilador, no aire acondicionado. Una cocina que alcanza para el café, la fruta y la cena.",
      sleepTitle: "Dormir",
      sleepBody:
        "La habitación tiene paredes de bambú, suelo rojo y una cama con mosquitero. La casa es para dos. No hay cama extra ni cuna. Los niños son bienvenidos, si caben con ustedes en esa cama.",
      kitchenTitle: "Cocinar",
      kitchenBody:
        "Hay una cocina pequeña con refrigeradora y una mesa. El desayuno no está incluido. El Bambú queda a unos minutos a pie, la pizzería un poco más lejos.",
      outsideTitle: "Afuera",
      outsideBody:
        "El porche tiene hamaca y suelo rojo. El jardín es grava, piedra, bananos y flores. Los huéspedes también hablan de un jardín de hierbas medicinales. La vista desde la casa es el jardín, no el lago. El lago se ve cuando sales.",
      rulesTitle: "Reglas de la casa",
      rules: [
        "Entrada de 14:00 a 20:00. Avisa antes a qué hora llegas.",
        "Salida hasta las 11:00.",
        "Máximo dos huéspedes.",
        "No se fuma.",
        "No hay fiestas.",
        "Las mascotas pueden entrar, sin cargo extra.",
        "Solo se paga en efectivo.",
        "No hay edad mínima.",
      ],
      practicalTitle: "Datos prácticos",
      practical: [
        { label: "Dirección", value: "500 metros al norte de la entrada de la fábrica de chocolate El Pital, comarca Balgüe" },
        { label: "Entrada", value: "14:00–20:00" },
        { label: "Salida", value: "hasta las 11:00" },
        { label: "Wifi", value: "Gratis" },
        { label: "Estacionamiento", value: "Privado y gratis, un poco fuera del patio" },
        { label: "Transporte", value: "De pago, si lo pides" },
        { label: "Bici y carro", value: "Se alquilan con Junior" },
        { label: "Masaje", value: "Si lo pides, también en pareja" },
      ],
    },
    area: {
      eyebrow: "Isla de Ometepe",
      title: "Dos volcanes en un lago de agua dulce.",
      lead: "Ometepe está en el Lago de Nicaragua. El Concepción y el Maderas ocupan cada uno una mitad de la isla. Balgüe queda al pie del Maderas, del lado este.",
      p1: "Se llega en ferry desde San Jorge, cerca de Rivas. Desde Moyogalpa o San José del Sur se cruza la isla hasta Balgüe. Junior puede conseguir un taxi, también de vuelta al muelle.",
      p2: "Las fotos del agua, la niebla y la laguna del cráter son de esas salidas, no de la ventana del cuarto. La casa está a la sombra del jardín.",
      nearTitle: "Cerca",
      near: [
        { place: "Centro de Balgüe", distance: "900 m", note: "A pie" },
        { place: "Restaurante El Bambú", distance: "750 m", note: "A pie" },
        { place: "Pizzería Mediterranea", distance: "1,4 km", note: "A pie o en bici" },
        { place: "Playa Santo Domingo", distance: "3,4 km", note: "La playa entre los volcanes" },
        { place: "Cascada San Ramón", distance: "15 km", note: "Cascada en el Maderas" },
        { place: "Chocolate El Pital", distance: "500 m", note: "La casa queda al norte de la entrada" },
      ],
      doTitle: "Lo que se hace desde aquí",
      doItems: [
        "Subir el Maderas con Junior, hasta la laguna del cráter en el bosque.",
        "Salir en kayak por el agua quieta.",
        "Ir en bici a Santo Domingo o más adentro de la isla.",
        "Caminar, y si los perros se animan, se suman.",
        "Pescar, o quedarte un rato en la isla, si te dan ganas.",
      ],
      mapTitle: "Dónde está la casa",
      mapLink: "Abrir el mapa",
      addressLabel: "Cómo llegar",
      address:
        "De la entrada a la fábrica de chocolate El Pital, 500 metros al norte, comarca Balgüe, Isla de Ometepe, Nicaragua.",
      servicesLink: "Las salidas con Junior, y el scooter",
    },
    services: {
      eyebrow: "Ojoche Adventure · Balgüe",
      title: "Tours y aventuras en la isla.",
      lead: "El cartel de Junior: volcanes, kayak, café, petroglifos y la vista de Tierra Colorada y Punta Gorda. El scooter se pide aparte.",
      score: "5,0 · 22 reseñas en Google",
      p1: "Quien fue con él escribe del Concepción, del Maderas, de la cascada San Ramón, del kayak al atardecer y del Río Istián. El cartel suma el tour de café, los petroglifos y Tierra Colorada con Punta Gorda. Nació en Balgüe, y arma la salida aunque le escribas el día anterior.",
      p2: "El precio no está fijado aquí. Se acuerda con Junior. El teléfono público de la ficha es +505 8715 3670, también por WhatsApp.",
      whatsapp: "Escribir por WhatsApp",
      stay: "Pedir la cabaña",
      offeringsTitle: "Lo que se pide",
      offerings: [
        {
          title: "Volcanes",
          body: "El Concepción es empinado. Un grupo contó unas cinco horas. El Maderas llega a la laguna del cráter y es exigente. La cascada San Ramón está en esa ladera. Zapatos cerrados, comida y agua.",
        },
        {
          title: "Kayak",
          body: "Paseo en kayak, también al atardecer, y por el Río Istián. Aves, plantas y el agua quieta del lago.",
        },
        {
          title: "Tour de café",
          body: "Está en el cartel de Junior. El lugar y la hora no están publicados aquí. Se acuerdan con él.",
        },
        {
          title: "Petroglifos",
          body: "Una salida a ver piedras grabadas de la isla. En el cartel aparece la espiral. Junior confirma el sitio.",
        },
        {
          title: "Tierra Colorada y Punta Gorda",
          body: "La tierra roja y la vista hacia Punta Gorda, el mirador del cartel, al este de la isla.",
        },
        {
          title: "Scooter",
          body: "La ficha de Google incluye alquiler de scooter. La tarifa del día no está publicada. Se pide directo.",
        },
      ],
      alsoTitle: "También desde la casa",
      also: [
        "Bici y carro, si los necesitas para moverte.",
        "Masaje, también en pareja.",
        "Pesca, si te dan ganas.",
      ],
      practicalTitle: "Antes de salir",
      practical: [
        { label: "Teléfono", value: "+505 8715 3670" },
        { label: "Dónde", value: "FFPM+4H, Balgüe, en la misma cabaña" },
        { label: "Idioma", value: "Español e inglés" },
        { label: "Aviso", value: "Se puede organizar el día anterior" },
        { label: "Precio", value: "A consultar. Aquí no está fijado" },
        { label: "Volcanes", value: "Zapatos cerrados, comida y bastante agua" },
      ],
      reviewsTitle: "Lo que cuentan de las salidas",
      reviewsLead: "Fragmentos de reseñas públicas de la ficha de Google. Cinco estrellas, 22 reseñas.",
      reviews: [
        {
          name: "Emily Barlow",
          quote:
            "We hiked Volcan Concepción with Junior and it was a really great experience. He is a calm, friendly and knowledgeable guide.",
        },
        {
          name: "Kat",
          quote:
            "He took three of us to hike Maderas. We never felt rushed and we had plenty of time to relax in the crater.",
        },
        {
          name: "Anita Sieben",
          quote:
            "I did two tours with him: the Maderas hike and San Ramón waterfall, plus sunset kayaking. The prices were reasonable.",
        },
        {
          name: "Marie Lugo",
          quote:
            "Hicimos dos tours con Junior, el del mirador y el del kayak. Explica las aves y las plantas.",
        },
      ],
      ctaTitle: "Escribe antes de contar con la salida.",
      ctaBody:
        "Un mensaje no reserva el volcán ni el scooter. Junior confirma si ese día puede, y el precio.",
      maps: "Ver la ficha en Google",
      posterAlt:
        "Cartel de Ojoche Adventure: volcanes, kayak, tour de café, petroglifos y la vista de Tierra Colorada y Punta Gorda. WhatsApp +505 8715 3670.",
    },
    form: {
      eyebrow: "Contacto",
      title: "Escribe a Junior.",
      lead: "Puedes pedir noches en la cabaña, o preguntar por un tour o el scooter. Al enviarlo, Junior recibe un correo. Nada queda reservado hasta que él responda.",
      asideTitle: "Antes de enviar",
      aside: [
        "La casa es para dos personas.",
        "El precio depende de las fechas. Aquí no está fijado.",
        "Se paga al llegar, en efectivo.",
        "Junior confirma en persona si esas noches están libres.",
      ],
      asideActivity: [
        "Elige la actividad y el día que te interesa.",
        "Cuéntale qué quieres saber: horario, dificultad, precio.",
        "Junior responde por correo o WhatsApp.",
        "Nada queda apartado hasta que él diga que sí.",
      ],
      kindLabel: "¿Qué necesitas?",
      kindStay: "Pedir noches en la cabaña",
      kindActivity: "Preguntar por un tour o el scooter",
      name: "Nombre",
      email: "Correo",
      phone: "Teléfono o WhatsApp",
      phoneHint: "No es obligatorio. Sirve si Junior quiere escribirte pronto.",
      checkIn: "Llegada",
      checkOut: "Salida",
      guests: "Huéspedes",
      guestOne: "1 huésped",
      guestTwo: "2 huéspedes",
      arrival: "Hora de llegada",
      arrivalUnset: "Elige una hora",
      arrivalUnsure: "Todavía no sé",
      pets: "Llevo una mascota",
      note: "Mensaje para Junior",
      noteHint: "El ferry, la comida, una caminata, una bici. Lo que tenga que saber.",
      activity: "Actividad",
      activityUnset: "Elige una actividad",
      activities: {
        volcanoes: "Volcanes",
        kayak: "Kayak",
        coffee: "Tour de café",
        petroglyphs: "Petroglifos",
        "tierra-colorada": "Tierra Colorada y Punta Gorda",
        scooter: "Scooter",
      },
      date: "Día que te interesa",
      question: "Tu pregunta",
      questionHint: "Horario, dificultad, precio, cuántas personas. Lo que quieras saber.",
      rules: "Leí las reglas: dos huéspedes, no fumar, no fiestas, pago en efectivo.",
      submit: "Enviar la solicitud",
      submitActivity: "Enviar la pregunta",
      sending: "Enviando…",
      errors: {
        name: "Escribe tu nombre.",
        email: "Esto no parece un correo.",
        dates: "La salida tiene que ser después de la llegada.",
        missing: "Elige la fecha de llegada y la de salida.",
        past: "La fecha no puede estar en el pasado.",
        arrival: "Elige una hora aproximada.",
        rules: "Marca las reglas de la casa.",
        activity: "Elige una actividad.",
        date: "Elige el día.",
        question: "Escribe tu pregunta.",
        send: "No se pudo enviar ahora. Inténtalo de nuevo, o escribe a Junior por WhatsApp.",
      },
      successTitle: "El mensaje llegó a Junior.",
      successBody:
        "También quedó en este navegador. Hasta que él responda, nada queda reservado.",
      copy: "Copiar el mensaje",
      copied: "Copiado",
      mail: "Abrir en el correo",
      another: "Otro mensaje",
      savedTitle: "Mensajes en este navegador",
      savedEmpty: "Todavía no hay mensajes en este navegador.",
      remove: "Quitar",
      nights: "Noches",
      petsYes: "Con mascota",
      petsNo: "Sin mascota",
      price: "Precio a consultar",
      priceActivity: "Tours y scooter a consultar",
    },
    google: {
      listing: "Ver el perfil en Google",
      review: "Dejar una reseña en Google",
      cabin: {
        eyebrow: "Google · la cabaña",
        title: "¿Te quedaste en El Ojoche? ¡Tu reseña nos alegra muchísimo!",
        body: "Si la casa, el jardín o la bienvenida de Junior te gustaron, déjale una reseña en Google. Para él vale muchísimo, y a otros viajeros les ayuda a encontrar la cabaña.",
        score: "4,8 · 19 reseñas en Google",
      },
      tours: {
        eyebrow: "Google · los tours",
        title: "¿Saliste con Junior? ¡Cuéntalo en Google!",
        body: "Una reseña después del volcán, el kayak o el scooter le llena de gusto. De verdad se lo agradece, y se lo agradecemos contigo.",
        score: "5,0 · 22 reseñas en Google",
      },
      reviews: {
        count: "reseñas en Google",
        all: "Ver todas las reseñas en Google",
        cabin: {
          eyebrow: "Google",
          title: "Lo que dejan escrito de la cabaña",
          lead: "Unas reseñas públicas de la ficha de Google. El promedio es 4,8.",
        },
        tours: {
          eyebrow: "Google",
          title: "Lo que dejan escrito de las salidas",
          lead: "Unas reseñas públicas de la ficha de Google. El promedio es 5,0.",
        },
      },
    },
    footer: {
      line: "Cabaña El Ojoche · Balgüe, Isla de Ometepe",
      note: "Alquiler directo. Este sitio no forma parte de Booking.com.",
      booking: "La ficha de donde salen estas fotos",
      cabin: "Google: la cabaña",
      tours: "Google: los tours",
      reviewCabin: "Reseña de la cabaña en Google",
      reviewTours: "Reseña de los tours en Google",
    },
    action: {
      stay: "Pedir la cabaña",
      tours: "Ver los tours",
      hint: "Junior responde en persona. Nada queda reservado hasta que él diga que sí.",
    },
    pull: [
      { value: "9,2", label: "Maravilloso · 25 reseñas" },
      { value: "9,9", label: "Así califican al anfitrión" },
      { value: "2", label: "La casa entera, para ustedes" },
    ],
    steps: [
      { title: "Eliges las noches", text: "Fechas, huéspedes y una hora de llegada." },
      { title: "Junior confirma", text: "Nada queda reservado hasta que él diga que sí." },
      { title: "Pagas al llegar", text: "En efectivo. El precio depende de las fechas." },
    ],
  },
  en: {
    skip: "Skip to content",
    nav: { home: "The house", cabin: "Cabin", area: "Balgüe", services: "Tours", request: "Book" },
    hero: {
      kicker: "Balgüe · Ometepe Island",
      title: "Cabaña El Ojoche",
      lead: "A house of wood and bamboo, a hammock under the tiled roof, and a garden where the bananas hang over the table. The whole place is yours.",
      primary: "Request these nights",
      secondary: "See all 19 photos",
      score: "9.2 · wonderful · 25 reviews",
    },
    story: {
      eyebrow: "A cabin, not a hotel room",
      title: "Red floor, mosquito net, and coffee at the garden table.",
      p1: "El Ojoche is an apartment with its own entrance: one bedroom, one bathroom, a kitchenette and about 35 square metres. You cook, you sleep under a net, and in the morning you sit outside among the plants.",
      p2: "The house is in Balgüe, about 900 metres from the village centre and a few minutes’ walk from restaurants. Guests score it 9.2. Cleanliness is 9.8. The host is 9.9.",
    },
    facts: [
      { label: "Guests", value: "2" },
      { label: "Bedroom", value: "1" },
      { label: "Bathroom", value: "1" },
      { label: "Size", value: "35 m²" },
      { label: "Kitchen", value: "Kitchenette, fridge, dining table" },
      { label: "Outside", value: "Garden, porch, hammock" },
      { label: "Wifi", value: "Free" },
      { label: "Pets", value: "Welcome, no extra charge" },
      { label: "Parking", value: "Free, private, nearby" },
      { label: "Payment", value: "Cash only" },
    ],
    host: {
      eyebrow: "Junior",
      title: "The host lives on the island.",
      body: "Guests write about Junior and his wife as people who notice what you need. Junior is also a guide: he takes you up Maderas, sorts a bike, or a taxi back to the ferry. Massage can be arranged if you ask.",
      more: "See the tours and the scooter",
    },
    reviewsTitle: "What guests took home",
    reviewsLead: "Short lines from public reviews. The scores come from 25 stays.",
    reviews: [
      {
        name: "Kelly",
        place: "Australia",
        quote:
          "Junior was an excellent host and always made sure we had everything we needed. The cabin is very cute and we loved having the use of the kitchen.",
      },
      {
        name: "Alexandra",
        place: "Canada",
        quote:
          "It is so mindfully built and on the most beautiful land with a medicine herb garden. I am so glad I stayed there.",
      },
      {
        name: "Corinne",
        place: "United States",
        quote:
          "Total immersion in the Ometepe lifestyle. Beautiful cabana, very exotic and island like. Comfortable bed, and a little kitchen.",
      },
      {
        name: "Lewis",
        place: "United Kingdom",
        quote:
          "Great spot to stay in Ometepe, perfect location with everything you need. Junior has lived on the island his whole life and is a very good tour guide.",
      },
      {
        name: "Marina",
        place: "France",
        quote:
          "Junior and his wife are great hosts. We did the Maderas volcano together and I learned a lot about the local culture and nature.",
      },
      {
        name: "Aniek",
        place: "Netherlands",
        quote:
          "We booked for 4 nights but extended it for a whole week. It was so nice to have our own apartment and garden. Super clean.",
      },
    ],
    scores: [
      { label: "Host", value: "9.9" },
      { label: "Cleanliness", value: "9.8" },
      { label: "Comfort", value: "9.3" },
      { label: "Location", value: "9.1" },
      { label: "Value", value: "9.0" },
      { label: "Facilities", value: "8.9" },
    ],
    homeCta: {
      title: "The dates stay open until Junior says yes.",
      body: "A request is not a reservation. You choose the nights, Junior confirms in person, and you pay cash when you arrive. The price depends on the dates and is not fixed on this site.",
      button: "Go to the request",
    },
    gallery: {
      title: "Nineteen photos of the house and the island",
      lead: "The same set as on the rental listing: the cabin, the garden, and what you see when you head out with Junior.",
      all: "All",
      house: "The house",
      garden: "The garden",
      island: "The island",
      open: "Enlarge photo",
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
      count: "photo",
    },
    cabin: {
      eyebrow: "The stay",
      title: "What the house gives you, and what it does not promise.",
      lead: "One large bed. A cold shower, which guests on this island mind less than it sounds. A fan, not air conditioning. A kitchen enough for coffee, fruit and a supper.",
      sleepTitle: "Sleep",
      sleepBody:
        "The bedroom has bamboo walls, a red floor and a bed with a mosquito net. The house is for two guests. There is no extra bed and no crib. Children are welcome, if the two of you fit in that bed.",
      kitchenTitle: "Cook",
      kitchenBody:
        "There is a kitchenette with a fridge and a dining table. Breakfast is not included. El Bambú is a few minutes’ walk, the pizzeria a little farther.",
      outsideTitle: "Outside",
      outsideBody:
        "The porch has a hammock and a red floor. The garden is gravel, stone, bananas and flowers. Guests also mention a medicinal herb garden. The view from the house is the garden, not the lake. You see the lake when you step out.",
      rulesTitle: "House rules",
      rules: [
        "Check-in from 14:00 to 20:00. Tell the house what time you will arrive.",
        "Check-out by 11:00.",
        "Two guests at most.",
        "No smoking.",
        "No parties.",
        "Pets are welcome, at no extra charge.",
        "Cash only.",
        "No minimum age.",
      ],
      practicalTitle: "Practical",
      practical: [
        { label: "Address", value: "500 metres north of the entrance to the El Pital chocolate factory, comarca Balgüe" },
        { label: "Check-in", value: "14:00–20:00" },
        { label: "Check-out", value: "by 11:00" },
        { label: "Wifi", value: "Free" },
        { label: "Parking", value: "Free private parking, just off the property" },
        { label: "Shuttle", value: "Paid, if you ask" },
        { label: "Bike and car", value: "Hire through Junior" },
        { label: "Massage", value: "On request, including for two" },
      ],
    },
    area: {
      eyebrow: "Isla de Ometepe",
      title: "Two volcanoes in a freshwater lake.",
      lead: "Ometepe sits in Lake Nicaragua. Concepción and Maderas each take one half of the island. Balgüe is at the foot of Maderas, on the east side.",
      p1: "You arrive by ferry from San Jorge, near Rivas. From Moyogalpa or San José del Sur you cross the island to Balgüe. Junior can arrange a taxi, including back to the boat.",
      p2: "The photos of the water, the mist and the crater lake are from those outings, not from the bedroom window. The house itself sits in the shade of the garden.",
      nearTitle: "Nearby",
      near: [
        { place: "Centre of Balgüe", distance: "900 m", note: "Walk" },
        { place: "Restaurant El Bambú", distance: "750 m", note: "Walk" },
        { place: "Pizzería Mediterranea", distance: "1.4 km", note: "Walk or cycle" },
        { place: "Santo Domingo beach", distance: "3.4 km", note: "The beach between the volcanoes" },
        { place: "San Ramón waterfall", distance: "15 km", note: "A waterfall on Maderas" },
        { place: "El Pital chocolate", distance: "500 m", note: "The house is north of the entrance" },
      ],
      doTitle: "From here",
      doItems: [
        "Walk up Maderas with Junior, to the crater lake in the cloud forest.",
        "Kayak on the still water.",
        "Cycle to Santo Domingo or farther around the island.",
        "Walk, with the dogs if they come along.",
        "Fish, or spend an hour on the island itself, if you want that.",
      ],
      mapTitle: "Where the house is",
      mapLink: "Open the map",
      addressLabel: "How you get there",
      address:
        "De la entrada a la fábrica de chocolate El Pital, 500 metros al norte, comarca Balgüe, Isla de Ometepe, Nicaragua.",
      servicesLink: "Junior’s outings, and the scooter",
    },
    services: {
      eyebrow: "Ojoche Adventure · Balgüe",
      title: "Tours and adventures on the island.",
      lead: "Junior’s poster: volcanoes, kayaking, coffee, petroglyphs, and the view at Tierra Colorada and Punta Gorda. The scooter is separate.",
      score: "5.0 · 22 Google reviews",
      p1: "People who went with him write about Concepción, Maderas, San Ramón waterfall, sunset kayaking, and Río Istián. His poster also lists a coffee tour, petroglyphs, and Tierra Colorada with Punta Gorda. He was born in Balgüe, and he can set a trip up even if you write the day before.",
      p2: "The price is not fixed on this site. You agree it with Junior. The public number on the listing is +505 8715 3670, also on WhatsApp.",
      whatsapp: "Write on WhatsApp",
      stay: "Ask for the cabin",
      offeringsTitle: "What you can ask for",
      offerings: [
        {
          title: "Volcanoes",
          body: "Concepción is steep. One group was out for about five hours. Maderas reaches the crater lake and is a hard hike. San Ramón waterfall is on that same slope. Closed shoes, food, and water.",
        },
        {
          title: "Kayak",
          body: "A kayak trip, including at sunset, and along Río Istián. Birds, plants, and the still water of the lake.",
        },
        {
          title: "Coffee tour",
          body: "It is on Junior’s poster. The place and the hour are not published here. You agree them with him.",
        },
        {
          title: "Petroglyphs",
          body: "A trip to see carved stones on the island. The poster shows the spiral stone. Junior confirms the site.",
        },
        {
          title: "Tierra Colorada and Punta Gorda",
          body: "The red earth and the view toward Punta Gorda, the lookout on the poster, on the east side of the island.",
        },
        {
          title: "Scooter",
          body: "The Google listing includes scooter rental. The day rate is not published. You ask him directly.",
        },
      ],
      alsoTitle: "Also from the house",
      also: [
        "A bike or a car, if you need to get around.",
        "A massage, including for two.",
        "Fishing, if you want that.",
      ],
      practicalTitle: "Before you go",
      practical: [
        { label: "Phone", value: "+505 8715 3670" },
        { label: "Where", value: "FFPM+4H, Balgüe, at the same cabin" },
        { label: "Language", value: "Spanish and English" },
        { label: "Notice", value: "Can be arranged the day before" },
        { label: "Price", value: "On request. Not fixed here" },
        { label: "Volcanoes", value: "Closed shoes, food, and plenty of water" },
      ],
      reviewsTitle: "What people say about the trips",
      reviewsLead: "Short lines from public Google reviews. Five stars, 22 reviews.",
      reviews: [
        {
          name: "Emily Barlow",
          quote:
            "We hiked Volcan Concepción with Junior and it was a really great experience. He is a calm, friendly and knowledgeable guide.",
        },
        {
          name: "Kat",
          quote:
            "He took three of us to hike Maderas. We never felt rushed and we had plenty of time to relax in the crater.",
        },
        {
          name: "Anita Sieben",
          quote:
            "I did two tours with him: the Maderas hike and San Ramón waterfall, plus sunset kayaking. The prices were reasonable.",
        },
        {
          name: "Marie Lugo",
          quote:
            "Hicimos dos tours con Junior, el del mirador y el del kayak. Explica las aves y las plantas.",
        },
      ],
      ctaTitle: "Write before you count on the trip.",
      ctaBody:
        "A message does not reserve the volcano or the scooter. Junior confirms whether he can that day, and the price.",
      maps: "See the Google listing",
      posterAlt:
        "Ojoche Adventure poster: volcanoes, kayaking, a coffee tour, petroglyphs, and the Tierra Colorada and Punta Gorda view. WhatsApp +505 8715 3670.",
    },
    form: {
      eyebrow: "Contact",
      title: "Write to Junior.",
      lead: "You can ask for nights in the cabin, or ask about a tour or the scooter. When you send it, Junior gets an email. Nothing is reserved until he replies.",
      asideTitle: "Before you send",
      aside: [
        "The house is for two people.",
        "The price depends on the dates. It is not fixed here.",
        "You pay on arrival, in cash.",
        "Junior confirms in person whether the nights are free.",
      ],
      asideActivity: [
        "Pick the activity and the day you have in mind.",
        "Tell him what you want to know: time, difficulty, price.",
        "Junior replies by email or WhatsApp.",
        "Nothing is held until he says yes.",
      ],
      kindLabel: "What do you need?",
      kindStay: "Ask for nights in the cabin",
      kindActivity: "Ask about a tour or the scooter",
      name: "Name",
      email: "Email",
      phone: "Phone or WhatsApp",
      phoneHint: "Optional. Useful if Junior wants to reach you quickly.",
      checkIn: "Arrival",
      checkOut: "Departure",
      guests: "Guests",
      guestOne: "1 guest",
      guestTwo: "2 guests",
      arrival: "Arrival time",
      arrivalUnset: "Choose a time",
      arrivalUnsure: "Not sure yet",
      pets: "I am bringing a pet",
      note: "Note for Junior",
      noteHint: "The ferry, food, a hike, a bike. Whatever he should know.",
      activity: "Activity",
      activityUnset: "Choose an activity",
      activities: {
        volcanoes: "Volcanoes",
        kayak: "Kayak",
        coffee: "Coffee tour",
        petroglyphs: "Petroglyphs",
        "tierra-colorada": "Tierra Colorada and Punta Gorda",
        scooter: "Scooter",
      },
      date: "Day you have in mind",
      question: "Your question",
      questionHint: "Timing, difficulty, price, how many people. Whatever you want to know.",
      rules: "I have read the house rules: two guests, no smoking, no parties, cash payment.",
      submit: "Send the request",
      submitActivity: "Send the question",
      sending: "Sending…",
      errors: {
        name: "Add your name.",
        email: "That does not look like an email address.",
        dates: "Departure has to be after arrival.",
        missing: "Choose an arrival date and a departure date.",
        past: "The date cannot be in the past.",
        arrival: "Choose roughly when you will arrive.",
        rules: "Tick the house rules.",
        activity: "Choose an activity.",
        date: "Choose the day.",
        question: "Write your question.",
        send: "It could not be sent just now. Try again, or write to Junior on WhatsApp.",
      },
      successTitle: "The message reached Junior.",
      successBody:
        "It is also kept in this browser. Until he replies, nothing is held.",
      copy: "Copy the message",
      copied: "Copied",
      mail: "Open in your mail",
      another: "Another message",
      savedTitle: "Messages on this device",
      savedEmpty: "No messages in this browser yet.",
      remove: "Remove",
      nights: "Nights",
      petsYes: "Pet coming",
      petsNo: "No pet",
      price: "Price on request",
      priceActivity: "Tours and scooter on request",
    },
    google: {
      listing: "See the Google profile",
      review: "Leave a Google review",
      cabin: {
        eyebrow: "Google · the cabin",
        title: "Did you stay at El Ojoche? A review would mean the world.",
        body: "If the house, the garden, or Junior’s welcome stayed with you, please leave a Google review. It helps him enormously, and it helps the next travelers find the cabin.",
        score: "4.8 · 19 Google reviews",
      },
      tours: {
        eyebrow: "Google · the tours",
        title: "Did you go out with Junior? Tell Google about it.",
        body: "A review after the volcano, the kayak, or the scooter makes him genuinely happy. We would be hugely grateful, and so would he.",
        score: "5.0 · 22 Google reviews",
      },
      reviews: {
        count: "Google reviews",
        all: "See every review on Google",
        cabin: {
          eyebrow: "Google",
          title: "What guests wrote about the cabin",
          lead: "A few public reviews from the Google listing. The average is 4.8.",
        },
        tours: {
          eyebrow: "Google",
          title: "What people wrote about the outings",
          lead: "A few public reviews from the Google listing. The average is 5.0.",
        },
      },
    },
    footer: {
      line: "Cabaña El Ojoche · Balgüe, Isla de Ometepe",
      note: "A direct rental. This site is not part of Booking.com.",
      booking: "The listing these photos come from",
      cabin: "Google: the cabin",
      tours: "Google: the tours",
      reviewCabin: "Review the cabin on Google",
      reviewTours: "Review the tours on Google",
    },
    action: {
      stay: "Ask for the cabin",
      tours: "See the tours",
      hint: "Junior answers himself. Nothing is booked until he says yes.",
    },
    pull: [
      { value: "9.2", label: "Wonderful · 25 reviews" },
      { value: "9.9", label: "How guests score the host" },
      { value: "2", label: "The whole house, for you" },
    ],
    steps: [
      { title: "You pick the nights", text: "Dates, guests, and a time of arrival." },
      { title: "Junior confirms", text: "Nothing is reserved until he says yes." },
      { title: "You pay on arrival", text: "In cash. The price depends on the dates." },
    ],
  },
}
