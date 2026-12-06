/**
 * data.js — Datos estructurados de la monografía sobre Milton Friedman.
 * Fuente única para módulos interactivos, citas célebres, debates y legado.
 */

export const SPENDING_QUADRANTS = {
  q1: {
    id: 'q1',
    roman: 'Cuadrante I',
    title: 'Tu dinero en ti mismo',
    axisSummary: 'Dinero propio · Beneficiario: tú',
    costScore: 96,
    costLabel: 'Muy alto',
    costTone: 'high',
    qualityScore: 96,
    qualityLabel: 'Muy alto',
    qualityTone: 'high',
    exampleTitle: 'Tu compra semanal en el mercado',
    exampleBody:
      'Comparas precios, revisas la fecha de caducidad y eliges exactamente lo que valoras. Cada euro que ahorras se queda en tu bolsillo y cada error lo pagas tú.',
    diagnosis:
      'Máxima eficiencia: quien paga el coste y quien disfruta el valor son la misma persona.'
  },
  q2: {
    id: 'q2',
    roman: 'Cuadrante II',
    title: 'Tu dinero en otros',
    axisSummary: 'Dinero propio · Beneficiario: otra persona',
    costScore: 88,
    costLabel: 'Alto',
    costTone: 'high',
    qualityScore: 44,
    qualityLabel: 'Moderado / bajo',
    qualityTone: 'mid',
    exampleTitle: 'Un regalo de cumpleaños para un conocido',
    exampleBody:
      'Vigilas muy bien cuánto gastas porque sale de tu cuenta, pero nunca conoces las preferencias del destinatario tan bien como él mismo.',
    diagnosis:
      'Control estricto del presupuesto, pero desajuste frecuente entre el precio pagado y el valor percibido.'
  },
  q3: {
    id: 'q3',
    roman: 'Cuadrante III',
    title: 'Dinero de otros en ti mismo',
    axisSummary: 'Dinero ajeno · Beneficiario: tú',
    costScore: 22,
    costLabel: 'Bajo',
    costTone: 'low',
    qualityScore: 92,
    qualityLabel: 'Muy alto',
    qualityTone: 'high',
    exampleTitle: 'Una cena de trabajo con tarjeta de empresa',
    exampleBody:
      'Te importa mucho comer en un gran restaurante y disfrutar del servicio, pero la cuenta no afecta a tu saldo personal, así que miras menos la columna de precios.',
    diagnosis:
      'Fuerte exigencia de calidad acompañada de escasa disciplina en el coste.'
  },
  q4: {
    id: 'q4',
    roman: 'Cuadrante IV',
    title: 'Dinero de otros en otros',
    axisSummary: 'Dinero ajeno · Beneficiario: terceros',
    costScore: 14,
    costLabel: 'Muy bajo',
    costTone: 'low',
    qualityScore: 20,
    qualityLabel: 'Muy bajo',
    qualityTone: 'low',
    exampleTitle: 'Un programa público gestionado a distancia',
    exampleBody:
      'Quien aprueba el presupuesto no aporta ese dinero de su patrimonio ni utiliza personalmente el servicio financiado. La distancia diluye ambos incentivos.',
    diagnosis:
      'Desalineación estructural: ni el coste ni la calidad repercuten de forma directa en quien decide.'
  }
};

export const FAMOUS_QUOTES = [
  {
    text: '«Uno de los grandes errores consiste en juzgar las políticas y los programas por sus intenciones en lugar de por sus resultados.»',
    source: 'Entrevista con Richard Heffner, The Open Mind (1975)',
    context:
      'Regla central de su método: una ley bien intencionada puede dañar precisamente al grupo que prometía proteger.'
  },
  {
    text: '«La inflación es siempre y en todo lugar un fenómeno monetario.»',
    source: 'La contrarrevolución en la teoría monetaria (1970)',
    context:
      'Síntesis de décadas de investigación histórica junto a Anna Schwartz sobre la evolución del dinero y los precios.'
  },
  {
    text: '«Una sociedad que antepone la igualdad a la libertad acabará sin ninguna de las dos. Una sociedad que antepone la libertad acabará logrando un alto grado de ambas.»',
    source: 'Libertad de elegir (1980)',
    context:
      'Resumen de su defensa del mercado abierto como motor de movilidad social frente a la planificación central.'
  },
  {
    text: '«No existe una sola persona en el mundo capaz de fabricar este lápiz.»',
    source: 'Serie documental Libertad de elegir (1980)',
    context:
      'Inspirado en Leonard Read, usó un simple lápiz de madera para ilustrar cómo el sistema de precios coordina a miles de desconocidos sin una autoridad central.'
  }
];

export const DIALECTIC_DEBATES = [
  {
    id: 'salario-minimo',
    number: '01',
    objection: '«Subir el salario mínimo protege a los trabajadores con menos recursos.»',
    turn: '«Si fijar un salario mínimo crea prosperidad por decreto, ¿por qué detenernos en una cifra modesta y no fijarlo en cien dólares la hora?»',
    argument:
      'El salario mínimo no obliga a nadie a contratar; solo prohíbe trabajar a quien produce menos que esa tarifa legal. Su efecto real es desplazar del empleo formal a jóvenes sin experiencia y trabajadores menos cualificados, cerrándoles el primer peldaño para formarse y progresar.'
  },
  {
    id: 'codicia-inflacion',
    number: '02',
    objection: '«La codicia empresarial es la culpable de la inflación.»',
    turn: '«¿Acaso los empresarios eran menos codiciosos hace diez años, cuando los precios apenas subían, o sufrieron todos un ataque repentino de avaricia a la vez?»',
    argument:
      'El afán de beneficio es constante en el tiempo y no explica cambios bruscos en el nivel general de precios. Las empresas solo pueden subir precios de forma generalizada y sostenida cuando el banco central inyecta más dinero en la economía del que respalda la producción real.'
  },
  {
    id: 'monopolios-estado',
    number: '03',
    objection: '«Sin regulación estatal, las grandes empresas crearían monopolios incontrolables.»',
    turn: '«Señale un solo monopolio privado duradero en la historia que no haya sobrevivido gracias a aranceles, licencias o privilegios otorgados por el Estado.»',
    argument:
      'En un mercado abierto, el dominio de una empresa que innova es temporal porque sus beneficios atraen competidores. Los monopolios persistentes y abusivos surgen cuando la regulación levanta barreras legales de entrada que protegen a los actores ya establecidos frente a nuevos rivales.'
  },
  {
    id: 'capitalismo-desigualdad',
    number: '04',
    objection: '«El capitalismo solo aumenta la desigualdad y beneficia a los ricos.»',
    turn: '«¿Con qué sistema real —y no con qué utopía sobre el papel— estamos comparando la economía de libre mercado?»',
    argument:
      'La desigualdad más extrema de la historia ha existido en sociedades feudales, coloniales o colectivistas donde el acceso a los bienes dependía del poder político. El libre intercambio ha sido el mayor mecanismo conocido para abaratar bienes cotidianos, reducir la pobreza masiva y ampliar la movilidad social.'
  }
];

export const LEGACY_MILESTONES = [
  {
    year: '1957',
    title: 'Hipótesis de la renta permanente',
    summary:
      'Las familias deciden su consumo según los ingresos que esperan sostener a largo plazo, por lo que los cheques o estímulos puntuales tienen poco impacto duradero.'
  },
  {
    year: '1962',
    title: 'Impuesto Negativo sobre la Renta (NIT)',
    summary:
      'Propuso sustituir el laberinto de subsidios condicionados por una transferencia fiscal automática que garantiza un suelo de ingresos sin penalizar volver a trabajar.'
  },
  {
    year: '1968',
    title: 'Tasa natural de desempleo y crítica a la curva de Phillips',
    summary:
      'Anticipó que generar inflación no reduce el paro de forma permanente y predijo la estanflación de los años setenta: precios altos con desempleo elevado.'
  },
  {
    year: '1953 · 1971',
    title: 'Tipos de cambio flexibles',
    summary:
      'Defendió que las divisas debían cotizar libremente según la oferta y la demanda en vez de sostener paridades fijas artificiales, adelantando el fin de Bretton Woods.'
  },
  {
    year: '1970 · 1973',
    title: 'Abolición del servicio militar obligatorio',
    summary:
      'Desde la Comisión Gates argumentó que la leva forzosa era un impuesto oculto e injusto sobre los jóvenes, impulsando el paso al ejército profesional voluntario en EE. UU.'
  }
];
