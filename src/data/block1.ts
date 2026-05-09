import { Block } from '../types';

export const block1: Block = {
  id: 'block-1',
  title: 'BLOQUE 1: Dinámicas de Entorno y Estrategia Competitiva Móvil',
  caseStudy: {
    title: 'AeroDrive LATAM: Entre la Informalidad Regulada y la Hipercompetencia',
    context: `AeroDrive es una plataforma tecnológica global de movilidad (ride-hailing) que ingresó a Perú hace cinco años con la promesa de revolucionar el transporte urbano. Inicialmente, su propuesta de valor se centró en la seguridad, precios dinámicos predecibles y pagos digitales. En sus primeros tres años, experimentaron un crecimiento interanual del 120%, acaparando el 65% del mercado limeño de aplicaciones de transporte. Sin embargo, el panorama ha cambiado drásticamente.
    
El mercado peruano presenta paradojas organizacionales severas. Por un lado, AeroDrive opera bajo estrictos estándares corporativos internacionales, reportando métricas de adopción digital y eficiencia de rutas a su sede en San Francisco. Por otro lado, la operación local se enfrenta a decisiones del Congreso (Aprobación de la Ley Nº 31096 que permite taxis colectivos informales hasta 2031) que legalizan modelos de transporte altamente riesgosos pero económicamente imbatibles para las masas. Además, han surgido presiones legislativas que intentan topar las comisiones de los aplicativos al 20%, erosionando los ya frágiles márgenes unitarios.

La dirección estratégica regional (AeroDrive LATAM) se ha dado cuenta de que aplicar un modelo "plug-and-play" traído de mercados desarrollados está fallando. Los usuarios peruanos son altamente sensibles al precio (Macro-segmentación socioeconómica), y la lealtad tanto de los pasajeros como de los conductores —los proveedores en este ecosistema bidireccional— es prácticamente inexistente (altos niveles de multihoming). Un conductor típico en Lima tiene abiertas tres aplicaciones simultáneamente: AeroDrive, un competidor asiático de bajo costo (InRide), y otro enfocado en flotas propias.`,
    
    ecosystem: `Utilizando herramientas de diagnóstico sistémico, el entorno competitivo de AeroDrive revela fuerzas dispares. 

Análisis del Macroentorno (PESTEL):
- Político/Legal: El "Shock Regulatorio". Las extensiones a leyes pro-informalidad (taxis colectivos hasta 2031) elevan dramáticamente el "precio techo" al que AeroDrive puede cobrar. Simultáneamente, propuestas para fijar las comisiones al 20% limitan el poder de monetización (Slides UTEC).
- Tecnológico/Ecológico: La inminente tendencia a vehículos eléctricos (UE prohibiendo combustión al 2035) genera presión para que AeroDrive incentive el cambio de flota, pero la falta de infraestructura de carga local eleva los costos de transición al límite.

Análisis del Microentorno (Las 5 Fuerzas de Porter):
- Rivalidad Competitiva (Extrema): Competidores como 'InRide' usan modelos de subasta de precios en tiempo real que destruyen el valor y fuerzan a AeroDrive a guerras de tarifas que drenan su presupuesto operativo.
- Sustitutos (Alta Amenaza): A nivel de micro-segmentación (jóvenes universitarios y oficinistas en distritos financieros), los scooters eléctricos y bicicletas compartidas representan sustitutos inelásticos para distancias cortas (última milla), canibalizando un 15% del volumen histórico de AeroDrive.
- Poder de los Proveedores (Conductores): Han formado sindicatos digitales de facto a través de grupos de WhatsApp, orquestando "apagones" de la app en zonas específicas para inducir artificialmente las tarifas dinámicas y maximizando su poder de negociación.`,
    
    architecture: `AeroDrive opera actualmente con una arquitectura organizacional fuertemente matricial, diseñada para eficiencia operativa pero criticada por su lentitud. Aplica una división basada en silos funcionales: 'City Managers', 'Growth Hackers', y 'Policy Affairs' operan con KPIs aislados. 

Bajo la lente del Modelo de Congruencia de Nadler-Tushman, existe un desajuste crónico: la tarea crítica del negocio hoy requiere adaptación local hiper-rápida (Capacidades dinámicas), pero la estructura formal, los sistemas de recompensa (pagados por volumen de viajes, no por retención marginal), y la cultura corporativa castigan la experimentación descentralizada. Tensión cultural: La empresa matriz valora la escalabilidad global estandarizada, mientras que la subsidiaria en Perú requiere "tácticas de guerrilla".`,
    
    tippingPoint: `El CEO de LATAM se enfrenta a una decisión existencial en la próxima reunión de directorio. 

Opción A (Explotación - Eficiencia Operativa): Mantener la estructura rígida, reducir la comisión algorítmica forzadamente del 25% al 20% anticipándose a la ley para retener a los conductores frente a modelos de subasta, y automatizar agresivamente el servicio al cliente para compensar márgenes. Enfoque puro en volumen.

Opción B (Exploración - Flexibilidad Estratégica / Ambidestreza Organizacional): Implementar una estructura separada (Skunkworks) que pivote el modelo de negocio. Renunciar al estrato de precio bajo (donde ganan los colectivos legalizados) y enfocarse en una micro-segmentación "Premium B2B/B2C" lanzando una flota cerrada 100% eléctrica mediante leasing corporativo. Esto requeriría una reorganización total, nuevos recursos (VRIO) pero aislaría a la empresa del caos legislativo regulatorio actual.

El dilema radica en que abrazar la Opción B genera altísimos costos de transacción a corto plazo y alienará a la base de usuarios actual; sin embargo, seguir con la Opción A es competir en un "océano rojo" contra legisladores informales y plataformas que queman capital subsidiando la demanda.`,
    
    annexes: [
      {
        title: 'Anexo 1: Evaluación de Economía Unitaria por Viaje (Proyección a 12 meses)',
        headers: ['Métrica (\'USD)', 'Status Quo (25% Com)', 'Opción A (20% Com)', 'Opción B (Flota EV Premium)'],
        rows: [
          ['Ticket Promedio (Gross Booking)', 6.50, 6.00, 14.50],
          ['Take Rate (Comisión Bruta)', 1.62, 1.20, 4.35],
          ['Incentivo al Conductor (Subsidio)', 0.85, 0.40, 1.50],
          ['Margen de Contribución por Viaje', 0.77, 0.80, 2.85],
          ['Burn Rate Mensual Operativo', '-$450k', '-$400k', '-$1.2M']
        ]
      },
      {
        title: 'Anexo 2: Análisis de Elasticidad y Retención (Trimestral)',
        headers: ['Segmento Org.', 'Churn Rate Conductores', 'Multihoming Rate (%)', 'CAC Usuarios'],
        rows: [
          ['Actual (Guerra de Precios)', '18%', '85%', '$15.50'],
          ['Predicción Opc. A', '8%', '75%', '$12.00'],
          ['Predicción Opc. B', '2%', '5%', '$45.00']
        ]
      }
    ]
  },
  questions: [
    {
      id: 'q1',
      type: 'strategy',
      text: 'Analizando el entorno bajo la matriz PESTEL (Slide 14-16), ¿qué fenómeno representa la extensión de operaciones de "taxis colectivos" hasta 2031, y cómo impacta directamente el modelo de Porter en AeroDrive?',
      options: [
        { id: 'o1', text: 'Constituye un factor Social que aumenta el Poder de Negociación de los Clientes por exceso de oferta.' },
        { id: 'o2', text: 'Es un factor Legal/Político que intensifica drásticamente la Amenaza de Sustitutos y artificializa el techo de precios.' },
        { id: 'o3', text: 'Es un factor Económico que consolida la Rivalidad Interna entre plataformas tecnológicas existentes.' },
        { id: 'o4', text: 'Representa una fuerza Tecnológica indirecta que deprime las barreras de entrada al sector de Ride-Hailing.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Los "taxis colectivos" no operan bajo dinámica de plataforma (API/Algoritmos), por lo que en el ecosistema estricto, no son "Rivalidad" tradicional, sino "Sustitutos" asimétricos legalmente blindados por un factor PESTEL Político. Error común de Junior Analyst: Confundir los colectivos informales con competidores directos de software o considerarlo un tema puramente social. Al tener marco legal hasta 2031, el sustituto compite con ventajas desleales (Costo 0 en safety compliance).'
    },
    {
      id: 'q2',
      type: 'strategy',
      text: 'Evaluando la propuesta de la Opción B (Flota 100% Eléctrica), aplique el framework VRIO de capacidades corporativas. En el escenario peruano descrito, ¿qué condición falla críticamente en hacer de esta flota una ventaja competitiva sostenible a largo plazo en el día 1?',
      options: [
        { id: 'o1', text: 'No es Valioso (V), ya que el mercado limeño prioriza costo sobre ecología.' },
        { id: 'o2', text: 'No es Raro (R), porque otros competidores también compran autos.' },
        { id: 'o3', text: 'Fallo en la Organización (O), debido a que la arquitectura matricial y recompensas actuales castigan proyectos que exigen capital intensivo a largo plazo en favor de volumen.' },
        { id: 'o4', text: 'Fallo en Inimitable (I), ya que conseguir vehículos eléctricos carece de propiedad intelectual propia.' }
      ],
      correctOptionId: 'o3',
      rationale: 'RATIONALE MIT/HARVARD: Según el contexto organizativo, AeroDrive tiene "desajuste crónico" (Nadler-Tushman): sus KPIs premian volumen y sus gerentes operan en silos. Aunque la flota sea valiosa e inmtable inicialmente (requiere alto capex), AeroDrive "falla en O (Organized to capture value)" porque sus sistemas formales internos sofocarán económicamente este proyecto Skunkworks si no aplican ambidestreza real. Un junior asumiría que el problema es que "no es raro", perdiendo de vista la arquitectura interna.'
    },
    {
      id: 'q3',
      type: 'strategy',
      text: 'Los conductores que se sincronizan en WhatsApp para provocar "tarifas dinámicas" reflejan un cambio drástico en:',
      options: [
        { id: 'o1', text: 'Micro-segmentación reactiva de la demanda.' },
        { id: 'o2', text: 'Aumento del Poder de Negociación de Proveedores mediante coordinación cartelizada informal.' },
        { id: 'o3', text: 'La aparición de una nueva amenaza de entrantes.' },
        { id: 'o4', text: 'La integración vertical hacia adelante de los proveedores.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: En la dinámica de plataformas bidireccionales, los conductores fungen como Proveedores de capacidad operativa. Individualmente tienen poder nulo, pero la tecnología de redes sociales (WhatsApp) les permite actuar como un monopolio artificial instantáneo (Cartel), alterando la matriz clásica de Porter donde la "fragmentación del proveedor" antes favorecía a la empresa. Esto eleva dramáticamente los costos de transacción para AeroDrive.'
    },
    {
      id: 'q4',
      type: 'strategy',
      text: 'Para ejecutar la Opción B, AeroDrive requiere desarrollar "Ambidestreza Organizacional". ¿Cuál es el diseño estructural óptimo para no destruir el negocio Core mientras se explora el nuevo nicho?',
      options: [
        { id: 'o1', text: 'Integración cruzada (Cross-functional) de todos los equipos al nuevo proyecto rotando al CEO.' },
        { id: 'o2', text: 'Ambidestreza Estructural: Un equipo totalmente independiente y separado físicamente para la flota EV, con sus propios KPIs, reportando solo al Nivel C.' },
        { id: 'o3', text: 'Estructura Matricial: Usar a los mismos líderes de Ops actuales y agregarles responsabilidades de gestión de flota EV.' },
        { id: 'o4', text: 'Ambidestreza Secuencial: Frenar 100% las operaciones convencionales por 6 meses para migrar la base instalada a autos híbridos.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: La exploración de negocios radicales (Flota EV con alta fricción y Capex) requiere Ambidestreza Estructural (Separación física/Lógica). Mezclarlos en una estructura matricial (O3) o integral (O1) garantiza que el negocio tradicional, oprimido por metas de muy corto plazo (quema de USD 400k), asesinará por la espalda la innovación por competir por los mismos recursos (inercia estructural).'
    },
    {
      id: 'q5',
      type: 'quantitative',
      text: 'Calcule la variación porcentual del "Margen de Contribución Total Esperado" por 10,000 viajes si AeroDrive transiciona del Status Quo a la Opción A, considerando el Anexo 1.',
      options: [
        { id: 'o1', text: 'Disminuye 15%' },
        { id: 'o2', text: 'Aumenta 3.89%' },
        { id: 'o3', text: 'Aumenta 25%' },
        { id: 'o4', text: 'Disminuye 6.2%' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Matemáticas Puras. Status Quo Margen = 0.77. Para 10k viajes = $7,700. Opción A Margen = 0.80. Para 10k viajes = $8,000. Variación % = (8000 - 7700) / 7700 = 300 / 7700 = 0.03896 = ~3.89%. Contra-intuitivamente (y esto es el Tipping Point), reducir la comisión bruta (Take Rate cae de 1.62 a 1.20) genera un MAYOR margen de contribución porque AeroDrive ahorra masivamente en Subsidios/Incentivos (cae de 0.85 a 0.40) debido a que los conductores se quedan orgánicamente con el 80% (menor fricción).'
    },
    {
      id: 'q6',
      type: 'quantitative',
      text: 'Para la Opción B, se requiere adquirir 300 usuarios premium nuevos al mes. Usando el Anexo 2, ¿cuánto capital adicional mensual se ' + "quemará" + '(Burn Rate) EXCLUSIVAMENTE en marketing de adquisición respecto al gasto para lograr esos mismos 300 usuarios en el Status Quo?',
      options: [
        { id: 'o1', text: '$45,000' },
        { id: 'o2', text: '$13,500' },
        { id: 'o3', text: '$8,850' },
        { id: 'o4', text: '$15,500' }
      ],
      correctOptionId: 'o3',
      rationale: 'RATIONALE MIT/HARVARD: Status Quo CAC = $15.50. Costo para 300 = $4,650. Opción B CAC = $45.00. Costo para 300 = $13,500. El gasto "adicional" respecto al histórico sería 13,500 - 4,650 = $8,850. Junior Analyst error: Calcular el valor total de $13,500 en lugar del gasto diferencial de la política (costo marginal estratégico).'
    },
    {
      id: 'q7',
      type: 'quantitative',
      text: 'A nivel de "Economía de Retención", evalúe el costo de reposición mensual de conductores. Asuma una base rotativa inicial de 5,000 conductores. Si el Status Quo tiene un Churn de 18% (Anexo 2) y retener cuesta $0, pero re-adquirir a los perdidos cuesta $100 c/u. ¿Cuánto dinero ahorra la empresa si implementa la Opción A (Churn al 8%) en el primer mes?',
      options: [
        { id: 'o1', text: '$40,000' },
        { id: 'o2', text: '$90,000' },
        { id: 'o3', text: '$50,000' },
        { id: 'o4', text: '$100,000' }
      ],
      correctOptionId: 'o3',
      rationale: 'RATIONALE MIT/HARVARD: Matemáticas: Base = 5000. \nStatus Quo Churn = 18% de 5000 = 900 perdidos. Costo reposición = 900 * $100 = $90,000.\nOpción A Churn = 8% de 5000 = 400 perdidos. Costo = 400 * $100 = $40,000.\nAhorro = 90,000 - 40,000 = $50,000. Esto justifica por qué reducir la comisión de forma contable aparente (take rate) en realidad "expande" el balance vía supresión de costos ocultos de rotación (fricciones algorítmicas).'
    },
    {
      id: 'q8',
      type: 'strategy',
      text: 'Cuando los usuarios optan por scooters para "la última milla" en vez de usar AeroDrive, están demostrando una dinámica donde la amenaza se dispara a causa de:',
      options: [
        { id: 'o1', text: 'Bajos altos costos de cambio de Proveedor y alta macro-segmentación.' },
        { id: 'o2', text: 'Bajos costos de cambio (Switching Costs) del consumidor y fragmentación del micro-entorno.' },
        { id: 'o3', text: 'Rivalidad de industria madura con commodities no diferenciados.' },
        { id: 'o4', text: 'Barreras de salida para bicicletas compartidas reguladas por el estado.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Los sustitutos amenazan severamente cuando el "Costo de Cambio" para el usuario es cercano a cero (Swithcing Cost). El usuario solo requiere instalar un app de scooters y decidir la modalidad en el momento in-situ. Este riesgo afecta fundamentalmente la micro-segmentación (solo viajes de menos de 3km en área financiera), drenando rentabilidad de los trayectos más eficientes.'
    },
    {
      id: 'q9',
      type: 'strategy',
      text: 'El "Multihoming Rate" del 85% entre los conductores es un claro síntoma patológico de:',
      options: [
        { id: 'o1', text: 'Un ecosistema de mercado de doble tracción sin barreras de exclusividad (Lock-in effect fallido) y alta asimetría de lealtad.' },
        { id: 'o2', text: 'Un modelo de negocios con altas economías de escala del lado de la demanda.' },
        { id: 'o3', text: 'Un poder de los compradores mitigado por los efectos de red locales.' },
        { id: 'o4', text: 'Una ventaja sostenida basada en recursos heterogéneos y aislados.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: El multi-homing ocurre cuando los actores de una red (Network effects) mantienen presencia en múltiples plataformas competidoras simultáneamente. Indica un fallo rotundo en establecer barreras de exclusividad o Costos de Retiro (Lock-in). Las plataformas luchan sin cesar porque los mismos proveedores de inventario (conductores) sirven al competidor de la puerta de al lado en tiempo real, aniquilando los monopolios de red defensivos.'
    },
    {
      id: 'q10',
      type: 'quantitative',
      text: 'Para justificar financieramente el pivote a la Opción B frente a su Burn Rate (Anexo 1), asuma que la empresa opera a perpetuidad pero este mes tiene que cubrir los $1.2M de déficit. Considerando el Margen de Contribución por viaje de la Opción B ($2.85). ¿Cuántos viajes MÁS (adicionales a los actuales) se necesitaría lograr para alcanzar el punto de equilibrio operativo asumiendo costos fijos cubiertos por este Burn Rate?',
      options: [
        { id: 'o1', text: '~421,052 viajes' },
        { id: 'o2', text: '~314,500 viajes' },
        { id: 'o3', text: '1,000,000 viajes' },
        { id: 'o4', text: '~285,150 viajes' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Cálculo de Break-Even sobre el déficit. Meta déficit = $1,200,000. Margen unitario Opción B = $2.85. Cantidad requerida = 1,200,000 / 2.85 = 421,052.63 viajes. Un analista senior del MIT observaría que lograr ~420k viajes al mes en segmento exclusivamente "Premium EV" es logísticamente inverosímil en el año 1 con alto CAC, infiriendo graves peligros de liquidez en la estrategia exploratoria (Opción B).'
    },
    {
      id: 'q11',
      type: 'strategy',
      text: 'Analizando las barreras de entrada del sector de "Ride-Hailing" (Slide 27), ¿por qué Didi o InRide pudieron penetrar fácilmente un mercado previamente dominado al 65% por AeroDrive?',
      options: [
        { id: 'o1', text: 'Por los altos subsidios de capital que deprimen artificialmente las barreras asimétricas y la falta de "switch costs" reales en el código de software.' },
        { id: 'o2', text: 'Por el fallo de AeroDrive en crear economías de escala a nivel algorítmico.' },
        { id: 'o3', text: 'Debido a regulaciones proteccionistas que favorecen apps foráneas (Variables Legales).' },
        { id: 'o4', text: 'Por alta lealtad irracional en nichos de macro-segmentos B2B.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Barrera Dèbil (Amenaza de Nuevos Entrantes). En negocios digitales, si el ecosistema no cuenta con efecto de red defendible (Lock-in) ni Hardware propietario cautivo, la barrera se desploma. Capital externo (Didi/InRide subsidiando tarifas al 10%) es el único pase necesario. AeroDrive creyó erróneamente que tener base de datos equivalía a lealtad.'
    },
    {
      id: 'q12',
      type: 'strategy',
      text: '¿En qué se diferencian conceptualmente el Macro-entorno Económico y el Micro-entorno Competitivo dentro del dilema de la Opción A de AeroDrive?',
      options: [
        { id: 'o1', text: 'El económico influye en el poder adquisitivo del usuario; el competitivo abarca los rivales y sustitutos como los scooters.' },
        { id: 'o2', text: 'Ambos analizan directamente el tamaño de la flota de AeroDrive.' },
        { id: 'o3', text: 'El económico afecta a la competencia de software; el competitivo abarca normativas de Congreso.' },
        { id: 'o4', text: 'No hay diferencias en un entorno de plataforma de doble punta.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: PESTEL Económico evalúa la recesión/inflación de la macro (poder adquisitivo bajo en Lima que hace insostenible elevar tarifas). Porter Micro-entorno evalúa las entidades actoras (Rivales, InRide, Scooters). Junior Analyst confunde fuerzas indirectas y directas.'
    },
    {
      id: 'q13',
      type: 'quantitative',
      text: 'Si el Burn Rate histórico mensual es -$450,000 para mantener el modelo al 25% de comisión, y la Opción A arroja un Burn Rate de -$400,000 (Anexo 1). Si el costo de capital de AeroDrive es 12% anual. ¿Cuál es el Valor Presente (aprox, perpetuidad) de los flujos de "ahorro en burn rate" si escogen la Opción A hoy?',
      options: [
        { id: 'o1', text: '$5,000,000' },
        { id: 'o2', text: '$600,000' },
        { id: 'o3', text: '$416,666' },
        { id: 'o4', text: '$1,200,000' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Ahorro mensual = $50,000. Ahorro anualizado = $50,000 * 12 = $600,000. Valor de la perpetuidad de ahorros = Flujo / Costo de Capital = $600,000 / 0.12 = $5,000,000. El recorte táctico crea inmenso valor financiero a la organización.'
    },
    {
      id: 'q14',
      type: 'strategy',
      text: 'Bajo la perspectiva de Competencia de Plataformas y Arquitectura, ¿qué estructura de Océano debe perseguir la Opción B (Flota 100% EV)?',
      options: [
        { id: 'o1', text: 'Un Océano Rojo agresivo, reduciendo precios en vehículos caros para quebrar a los taxis colectivos.' },
        { id: 'o2', text: 'Un Océano Azul estructural, abandonando la competencia de algoritmos basura y creando valor único B2B por compliance ESG.' },
        { id: 'o3', text: 'Matriz BCG: Tratar a EV como "Perro" y ordeñar ganancias a corto plazo.' },
        { id: 'o4', text: 'Océano Morado, que significa fusión e integración vertical para lograr barreras de salida extremas corporativas.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Un Océano Azul exige dejar de competir en fronteras definidas por rivales (Lima informal). Las empresas top adoptan B2B Corporate Leasing EV porque escapan a las regulaciones de la masa, se alinean a las políticas pro-ambientales (Macroentorno: Europa al 2035 de los slides) y eleva sus márgenes (Ticket $14.50).'
    },
    {
      id: 'q15',
      type: 'quantitative',
      text: 'Para la Opción A con 10,000 viajes, el Take Rate cae, pero el Incentivo cae también. Usando Anexo 1, compare la Rentabilidad Bruta como porcentaje del Gross Booking (Margen Bruto %). ¿Cuál es la de la Opción A y del Status Quo?',
      options: [
        { id: 'o1', text: 'Quo: 24.9% vs Opc A: 15%' },
        { id: 'o2', text: 'Quo: 11.8% vs Opc A: 13.3%' },
        { id: 'o3', text: 'Quo: 50% vs Opc A: 60%' },
        { id: 'o4', text: 'Quo: 30% vs Opc A: 18%' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: MB% = Margen Unitario / Ticket. \nSTQ: 0.77 / 6.50 = 0.1184 = ~11.8%.\nOpc A: 0.80 / 6.00 = 0.1333 = ~13.3%.\nEl margen proporcional (eficiencia de cada dólar que el usuario paga) mejora, corroborando estadísticamente la justificación del pivote tarifario ante el shock PESTEL.'
    },
    {
      id: 'q16',
      type: 'strategy',
      text: 'Desde la teoría de "Macro-segmentación" (Slide 30), el hecho de aplicar la Opción B implica focalizarse prioritariamente por:',
      options: [
        { id: 'o1', text: 'Regiones Geográficas periféricas.' },
        { id: 'o2', text: 'Condiciones de Sector Económico y Nivel Socioeconómico (B2B Premium) aislando al resto del mercado peruano.' },
        { id: 'o3', text: 'Idioma y Estilos de micro-uso exclusivo millennial universitario.' },
        { id: 'o4', text: 'La edad de los conductores.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Macro segmentación (donde competir) enmarca cortes grandes: Nivel Socioeconómico Superior y Sectores Corporativos (ESG de flotas EV). Micro-segmentación entra a variables psico-conductuales, pero la Opción B exige repensar "a qué país o sector granítico" (ej. B2B Premium excluyendo mercado informal masivo).'
    },
    {
      id: 'q17',
      type: 'quantitative',
      text: 'Si AeroDrive decide implementar "Ambidestreza Estructural" separando el Skunkworks EV (Opción B) de las operaciones base (Opción A). El presupuesto de operación debe dividirse. Si se destinan -$2Millones anuales extras para EV. ¿Cuántos viajes promedio mensuales (a margen Opc. B de $2.85) deben hacerse en el año 1 SOLAMENTE para devolver ese CapEx extraordinario?',
      options: [
        { id: 'o1', text: '~701,754 en el año (58,479 al mes)' },
        { id: 'o2', text: '500,000 en el año' },
        { id: 'o3', text: '1,000,000 en el año' },
        { id: 'o4', text: '14,500 al mes' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Matemáticas directas: 2,000,000 / 2.85 = 701,754.38 viajes al año. Mensualmente = 58,479. Mide la magnitud de demanda inelástica requerida (Costos Fijos Asignados a Proyecto / Margen de Contribución), justificando los riesgos de una arquitectura independiente separada.'
    },
    {
      id: 'q18',
      type: 'strategy',
      text: 'Cuando AeroDrive prioriza su arquitectura en Silos Funcionales ("City Managers" con KPIs separados), incurre en altos costos de:',
      options: [
        { id: 'o1', text: 'Coordinación Transaccional para innovar integradamente, un pecado mortal en el modelo de Congruencia organizacional de Nadler-Tushman.' },
        { id: 'o2', text: 'Monopolio vertical sobre los proveedores.' },
        { id: 'o3', text: 'Licencias de Propiedades Intelectuales (PI).' },
        { id: 'o4', text: 'Márgenes brutos logísticos frente al congreso.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Los Silos Funcionales fomentan óptimos locales a costa del óptimo global. Fallan en la TAREA crítica (innovación rápida contra Uber/Didi), generando un "Desajuste Organizacional Causal" porque Policy Affairs no habla con Ops ni Growth de manera orgánica. Romper esto exige ambidestreza (cross-functional teams O Skunkworks).'
    },
    {
      id: 'q19',
      type: 'quantitative',
      text: 'En el Anexo 2, examine el CAC (Costo de Adquisición de Clientes) de la Opción B frente a su Margen ($2.85). Asumiendo una tasa de retención (cohort life) donde un usuario Premium hace 5 viajes al mes perpetuamente y un descuento algorítmico simple (10% mensual de attrition real + costo del dinero). ¿En cuántos meses exactos, nominalmente sin descontar, amortiza el CAC?',
      options: [
        { id: 'o1', text: '1 mes.' },
        { id: 'o2', text: '3.15 meses.' },
        { id: 'o3', text: '15.7 meses.' },
        { id: 'o4', text: '6 meses.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Usuario Opc. B hace 5 viajes * M.C. $2.85 = $14.25 Margen Bruto generado por usuario/mes. CAC = $45. Plazo de recuperación (Payback nominal) = $45 / 14.25 = 3.157 meses. Un Payback de ~3.15 meses en negocios B2B mobility SaaS es extraordinario a nivel analítico general, validando de manera matemática el atractivo de abandonar la guerra ruinosa de precios.'
    },
    {
      id: 'q20',
      type: 'strategy',
      text: 'Para la entrega formal de este análisis de comité estratégico a la junta directiva (Directiva de Estrategia UTEC Project Final Slide 9), el equipo decide justificar su Posición Competitiva combinando las fuerzas del Micro y Macro entorno. ¿Qué conclusión transversal define mejor el Océano de AeroDrive?',
      options: [
        { id: 'o1', text: 'Las fuerzas del Macro-entorno dictan el marco legal, pero la letal fragmentación del Micro-entorno (inDriver/Scooters) neutraliza cualquier defensa pasiva, exigiendo innovación de Arquitectura interna (Capabilities) urgente.' },
        { id: 'o2', text: 'Invertir en marketing eliminará los efectos exógenos PESTEL.' },
        { id: 'o3', text: 'El Micro-entorno ha demostrado no ser determinante si se ajustan en un 5% las comisiones logísticas.' },
        { id: 'o4', text: 'La única solución a Taxis Colectivos (PESTEL) es formar fusiones horizontales bajo un monopolio puro.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Corolario Maestro. La estrategia moderna (Grant, Porter) estipula que un análisis aislado de la industria (5 Fuerzas) colapsa si el PESTEL cambia y viceversa. Pero el antídoto clave (y esto define un A+) es que sin "capacidades internas reestructuradas" (La Organización), los análisis externos son diagnósticos huecos sin cura posible. AeroDrive demanda transformación organizacional (Ambidestreza) para sobrevivir la amenaza dual legal y hiper-rival.'
    }
  ]
};
