import { Block } from '../types';

export const block2: Block = {
  id: 'block-2',
  title: 'BLOQUE 2: Streaming, Tributación y Guerras de Atención',
  caseStudy: {
    title: 'StreamPlus: Entre el "Impuesto Netflix" y el Océano de TikTok',
    context: `StreamPlus es una plataforma regional de streaming (VOD) enfocada en contenido original hispanohablante. Durante los últimos cuatro años, han consolidado el 18% del mercado latinoamericano, compitiendo dignamente contra gigantes globales. Su propuesta de valor ha girado históricamente en torno a la "hiper-localización" de contenido, invirtiendo de manera agresiva en la producción de miniseries basadas en crónicas urbanas locales, comedias situacionales regionales y documentales que un gigante de Silicon Valley tendría dificultades para curar con el mismo nivel de autenticidad cultural.

Sin embargo, el escenario competitivo en Perú y otros países de la región andina ha sufrido un quiebre estructural drástico este último trimestre. Como se advirtió en los titulares de los principales diarios financieros transnacionales, la autoridad tributaria local (SUNAT) aprobó e implementó la recaudación obligatoria del Impuesto General a las Ventas (IGV, equivalente al 18%) a todos los servicios digitales y plataformas de streaming operadas por proveedores no domiciliados. Este "Shock Tributario" destruye de un plumazo la histórica ventaja de operar en la llamada "zona gris" fiscal, forzando a la empresa a tributar como cualquier proveedor formal tradicional. Adicional a esto, las fuertes presiones macroeconómicas (inflación subyacente focalizada en la canasta básica familiar) han comprimido severamente el nivel general de los ingresos discrecionales de los hogares de clase media, forzando recortes extremos en gastos de ocio pasivo.

Por el lado del comportamiento de los consumidores, el modelo de streaming lineal de larga duración (episodios de 45 a 60 minutos) se enfrenta a una acelerada y silenciosa erosión en la batalla por la economía de la atención. Plataformas sociales como TikTok y ecosistemas algorítmicos apalancados en formatos cortos (YouTube Shorts) representan ahora un océano expansivo de sustitutos asimétricos y altamente adictivos. Estas redes logran monetizar la atención fragmentada del usuario de forma puramente publicitaria, sin necesidad de cobrar jamás una membresía mensual (Suscripción Directa) a la tarjeta de crédito del individuo. Esta amenaza dual (el cerco tributario legislativo y el secuestro atencional de las plataformas gratuitas algorítmicas) ha sumido a la gerencia general corporativa en una parálisis, forzándolos a reevaluar todo su modelo de captura de valor en una región con alta volatilidad macroeconómica.`,
    ecosystem: `Análisis del Macroentorno (PESTEL):
- Político/Legal: SUNAT exige la recolección del 18% de IGV a las plataformas (Factor Fiscal Obligatorio).
- Económico: La inflación comprime los ingresos discrecionales.

Análisis del Microentorno (Las 5 Fuerzas de Porter):
- Amenaza de Sustitutos (Crítica): TikTok y YouTube Shorts representan sustitutos asimétricos gratuitos.
- Proveedores (Casas Productoras Locales): Concentradas y con alto poder logístico, los costos de producción han subido.
- Compradores: Se organizan informalmente para compartir contraseñas, diluyendo el ingreso real mensual.`,
    architecture: `StreamPlus opera con una estructura Descentralizada por Geografías (M-Form Geográfico), donde cada "Country Manager" tiene presupuesto propio y KPIs aislados que se centran en el volumen de inscripciones del mes, y no en la rentabilidad o retención regional LTV.
Esta estructura sufre un desajuste porque la Sede Central en Miami exige consolidar gastos en shows "Pan-Regionales", mientras las filiales se niegan a cooperar.`,
    tippingPoint: `El dilema "Impuesto y Estructura".
Opción X: Trasladar el 100% del impuesto al usuario (subir precio a $11.80), centralizar las adquisiciones y cortar gastos locales.
Opción Y: Asumir parte del impuesto internamente ($10.90 con Ad-Tier), e implementar Micro-segmentación con shows en vivo hiper-locales asumiendo pérdida de rentabilidad absoluta en el corto plazo pero defendiendo el Life Time Value.`,
    annexes: [
      {
        title: 'Anexo 1: Proyección Económica Unitaria (Mensual/Usuario)',
        headers: ['Métrica', 'Status Quo ($10)', 'Opción X ($11.80)', 'Opción Y ($10.90 Ads)'],
        rows: [
          ['Precio Pagado por Usuario', 10.00, 11.80, 10.90],
          ['IGV Retenido (18%)', 0.00, 1.80, 1.66],
          ['Ingreso Empresa Base', 10.00, 10.00, 9.24],
          ['Ingreso Publicitario', 0.00, 0.00, 2.50],
          ['Costo Unitario de Cont/Servidor', 6.50, 5.00, 7.50],
          ['Masa Base Proyectada (Usuarios)', '2,000k', '1,840k', '2,170k']
        ]
      }
    ]
  },
  questions: [
    {
      id: 'q1',
      type: 'strategy',
      text: 'El impuesto de SUNAT a StreamPlus genera presión directa sobre su rentabilidad y estructura de precios, lo que bajo el modelo Porter empuja indirectamente a fortalecer a:',
      options: [
        { id: 'o1', text: 'Los competidores tradicionales y Proveedores.' },
        { id: 'o2', text: 'La Amenaza de Sustitutos gratuitos (TikTok) al reducir el valor relativo percibido (VfM).' },
        { id: 'o3', text: 'Los compradores de suscripciones corporativas B2B.' },
        { id: 'o4', text: 'Las barreras de entrada técnicas.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Variables PESTEL afectan el Atractivo Industrial de Porter. Al subir el precio por imposición fiscal sin añadir valor al software, el consumidor con menor poder adquisitivo opta por el sustituto elástico (Zero-Cost TikTok).'
    },
    {
      id: 'q2',
      type: 'quantitative',
      text: 'Calcule el Margen de Contribución Unitario para la Opción X y la Opción Y utilizando el Anexo 1.',
      options: [
        { id: 'o1', text: 'X: $5.00 | Y: $4.24' },
        { id: 'o2', text: 'X: $6.80 | Y: $2.50' },
        { id: 'o3', text: 'X: $1.80 | Y: $1.66' },
        { id: 'o4', text: 'X: $10.00 | Y: $11.74' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Opc X: (Ingreso Base $10) - (Costo $5) = $5. Opc Y: (Base $9.24) + (Pub $2.50) - (Costo $7.50) = $4.24. Importante notar que el IGV nunca pertenece a la empresa, solo es retenido, por ello no se suma al margen.'
    },
    {
      id: 'q3',
      type: 'strategy',
      text: 'Según el concepto de Micro-segmentación, el plan corporativo "Opción Y" busca dividir a la audiencia mediante:',
      options: [
        { id: 'o1', text: 'Clasificarlos geográficamente por continentes.' },
        { id: 'o2', text: 'Comportamientos de sensibilidad al precio e interés en aceptar interrupciones publicitarias.' },
        { id: 'o3', text: 'Idioma y nivel de tecnología usada.' },
        { id: 'o4', text: 'La legalidad de la cuenta compartida.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: La micro-segmentación (cómo competir) categoriza por estilos de vida y comportamiento económico; separando a usuarios dispuestos a gastar "tiempo vs dinero" en el entorno digital de crisis económica.'
    },
    {
      id: 'q4',
      type: 'quantitative',
      text: 'Cual es la Masa Total de Margen de Contribución proyectada para la Opción Y (2,170k usuarios) asumiendo su margen calculado anteriormente?',
      options: [
        { id: 'o1', text: '$15,000,000' },
        { id: 'o2', text: '$9,200,800' },
        { id: 'o3', text: '$16,275,000' },
        { id: 'o4', text: '$20,000,000' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: 2,170,000 * $4.24 = $9,200,800. Esto demuestra masa volumétrica de beneficios de ecosistemas de escala de red a pesar del bajo margen marginal.'
    },
    {
      id: 'q5',
      type: 'strategy',
      text: 'La principal tensión en la Arquitectura de StreamPlus, explicable por el Modelo de Congruencia Nadler-Tushman, es:',
      options: [
        { id: 'o1', text: 'Un desfase ambiental.' },
        { id: 'o2', text: 'Fallo estructural entre la estrategia centralizada (Miami busca eficiencia) y los KPIs informales e incentivos locales (Country managers focalizan suscripciones efímeras).' },
        { id: 'o3', text: 'Exceso de Liderazgo corporativo autoritario.' },
        { id: 'o4', text: 'Una ventaja ineludible en el organigrama.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Las métricas asimétricas son letales. Promover volumen local de corto plazo socava el portafolio corporativo. Recompensas desalineadas con la Tarea de rentabilidad general.'
    },
    {
      id: 'q6',
      type: 'quantitative',
      text: '¿Cuánto absorbe en dólares StreamPlus del IGV en la Opción Y si mantiene su precio final para el cliente a solo $10.90?',
      options: [
        { id: 'o1', text: '$1.00 absorbidos.' },
        { id: 'o2', text: 'Asume $0.76 por suscriptor (Gap entre los $10.00 orgánicos y los $9.24 que entran ahora como base).' },
        { id: 'o3', text: 'No absorbe nada, lo paga el usuario.' },
        { id: 'o4', text: 'Totalidad de $1.80' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: A $10.90, Base imponible = $9.24. Histórico era $10. Sufrimiento de margen de $0.76. Esto castiga los estados de P&L operativamente a favor de defender la cuota de mercado.'
    },
    {
      id: 'q7',
      type: 'strategy',
      text: 'Elegir la Opción X e ir por un "Océano Rojo" en adquisiciones consolidando desde Miami busca:',
      options: [
        { id: 'o1', text: 'Economías de escala bajando drásticamente el Costo de Contenido.' },
        { id: 'o2', text: 'Cerrar la plataforma en México.' },
        { id: 'o3', text: 'Integrarse con creadores de Tiktok.' },
        { id: 'o4', text: 'Evadir impuestos en Estados Unidos.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: La centralización burocrática abate costos de transacción pero paraliza agilidad. En el cuadro su costo cae a $5.00.'
    },
    {
      id: 'q8',
      type: 'quantitative',
      text: 'La base Status Quo es 2,000,000, y el margen Status Quo es $3.50 (10 - 6.5). ¿Masa Total de Status Quo vs Opción X (1,840k usuarios a $5.00)?',
      options: [
        { id: 'o1', text: 'SQ: $7M / X: $9.2M' },
        { id: 'o2', text: 'SQ: $10M / X: $11M' },
        { id: 'o3', text: 'SQ: $5M / X: $5M' },
        { id: 'o4', text: 'SQ: $20M / X: $21M' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: 2,000,000 * 3.50 = 7,000,000. \n1,840,000 * 5.00 = 9,200,000. Centralizar el dolor de precio genera $2.2M extra corto plazo asumiendo desangre basal.'
    },
    {
      id: 'q9',
      type: 'strategy',
      text: '¿A qué equivale que los competidores sustitutos como TikTok operen con "costos de cambio nulos"?',
      options: [
        { id: 'o1', text: 'Fidelidad extrema de sus usuarios.' },
        { id: 'o2', text: 'A una barrera de salida cero para el cliente abriendo total exposición para StreamPlus.' },
        { id: 'o3', text: 'Alta economía de alcance tecnológica.' },
        { id: 'o4', text: 'Ambidestreza corporativa.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Cuanto más barato o libre sea migrar (cero frictions) más intenso fluye la erosión y churn de una base que "abandona momentáneamente.'
    },
    {
      id: 'q10',
      type: 'quantitative',
      text: 'Si CAC de Opc Y es $15. El Margen Y es $4.24. Calculando por meses asumiendo todo retenido un año. Return on Investment (ROI) final anual neto por usuario nuevo?',
      options: [
        { id: 'o1', text: '~$35.88 Beneficio Neto por usuario' },
        { id: 'o2', text: '$10.00 Beneficio' },
        { id: 'o3', text: '$55.00 Beneficio' },
        { id: 'o4', text: '$20.00 Beneficio' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: (4.24 * 12 meses) = 50.88 Bruto. - $15 de Inversión = 35.88 Neto. Validando ratios económicos fuertes para subsidio ad-based.'
    },
    {
      id: 'q11',
      type: 'strategy',
      text: 'En el Marco de la Ventaja Competitiva Integral, ¿por qué la Opción Y incluye shows en vivo hiper-locales?',
      options: [
        { id: 'o1', text: 'Para competir pasivamente en precios.' },
        { id: 'o2', text: 'Aumentar "Diferenciación percibida y Costos de Oportunidad emocionales" anclando la lealtad al creador local que un global no puede proveer.' },
        { id: 'o3', text: 'Obtener subvenciones legales de SUNAT.' },
        { id: 'o4', text: 'Sellar alianzas estáticas funcionales orgánicas.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Ventaja VRIO se fortalece si el atributo (acceso exclusivo a tu influencer) es difícil de imitar y copiar operativamente por Netflix (basado en escala y no guerrilla).'
    },
    {
      id: 'q12',
      type: 'quantitative',
      text: 'Elasticidad Cruzada Básica: Si subir un 18% el precio genera fuga del 12% mensual, la elasticidad calculada (Absoluta ΔQ / ΔP) nos indica que el servicio Netflix local en ese umbral es:',
      options: [
        { id: 'o1', text: 'Elasticidad Unitaria Perfecta.' },
        { id: 'o2', text: 'Relativamente Inelástico (<1) a ese punto, indicando que aún monopoliza un segmento duro a pesar del sangrado.' },
        { id: 'o3', text: 'Altamente Elástico.' },
        { id: 'o4', text: 'Bienes de Giffen.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: 12% / 18% = 0.66. Al ser menor a 1, la masa perdura de forma inelástica al shock tributario de primera ola.'
    },
    {
      id: 'q13',
      type: 'strategy',
      text: 'La concentración de casas productoras, subiendo precios 35%, ilustra en Porter:',
      options: [
        { id: 'o1', text: 'Baja del poder adquisitivo global.' },
        { id: 'o2', text: 'Barreras a la salida altas en software.' },
        { id: 'o3', text: 'Aumento severo del poder de Negociación del Proveedor cuando el "contenido" es escaso y la competencia por streaming es altísima.' },
        { id: 'o4', text: 'Desequilibrio corporativo de clientes orgánicos.' }
      ],
      correctOptionId: 'o3',
      rationale: 'RATIONALE MIT/HARVARD: Content is King. Al proliferar plataformas, la curva de demanda productora explota. Capturan el excedente económico (subiendo 35% fees) frente al distribuidor final.'
    },
    {
      id: 'q14',
      type: 'quantitative',
      text: 'Si el margen se retrae por Opción Y y los productores escalan 35%. Suponga que el "Costo de Servidor/Cont" subiendo de 6.5 a 7.5 en el Anexo 1 es totalmente causa del lado "Productor". ¿Cuál es el markup porcentual aproximado en el costo base si asumimos $1 de los $6.5 es puramente aumento de productor?',
      options: [
        { id: 'o1', text: '10%' },
        { id: 'o2', text: '15.3%' },
        { id: 'o3', text: '20%' },
        { id: 'o4', text: '25%' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: GAP $1.00 sobre base previa de $6.50 es ~15.3% de presión directa en la matriz de Costo de Ventas.'
    },
    {
      id: 'q15',
      type: 'strategy',
      text: 'Fomentar la Opción Y de Micro-segmentación publicitaria es fundamentalmente:',
      options: [
        { id: 'o1', text: 'Una estrategia B2B y B2C cruzada asumiendo subsidio de dos frentes (Redes de Doble Punta / Multi-sided markets).' },
        { id: 'o2', text: 'Monopolio vertical publicitario.' },
        { id: 'o3', text: 'Sustitución algorítmica pasiva.' },
        { id: 'o4', text: 'Lobby legal.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Redes Doble Punta (Two-Sided). Subsidian al consumidor limitando el fee, cobrandole al anunciante (Tercero) por acceso al commodity atencional retenido.'
    },
    {
      id: 'q16',
      type: 'quantitative',
      text: 'Calcule los ingresos mensuales publicitarios asumiendo que 10% de la Base de Opción Y se va a otros países de zona gris (Zero Ads), por ende solo 90% ven anuncios. (Base Activa Ad-Y = 1,953,000 usuarios * 2.50).',
      options: [
        { id: 'o1', text: '$4,882,500' },
        { id: 'o2', text: '$3,500,000' },
        { id: 'o3', text: '$2,500,000' },
        { id: 'o4', text: '$6,000,000' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: 90% de 2.17M = 1.953M reales ad-users. * $2.50 = $4.88M. Ingresos alternos blindando P&L en crisis macroeconómicas.'
    },
    {
      id: 'q17',
      type: 'strategy',
      text: 'Cuando los suscriptores realizan "Account Sharing" (contraseñas cruzadas), frente al marco regulatorio rígido, esta fricción fomenta que la plataforma evalúe desarrollar:',
      options: [
        { id: 'o1', text: 'Campañas de RSE locales.' },
        { id: 'o2', text: 'Costos de Agencia vía sistemas de bloqueo tecnológico (DRM y IP Tracking) para retomar poder corporativo.' },
        { id: 'o3', text: 'Asociaciones con bancos.' },
        { id: 'o4', text: 'Macro-segmentación por sexo.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Costos de Agencia y Transacción. Prevenir el abuso de la red requiere alto Capex técnico para recuperar elasticidad de cliente único.'
    },
    {
      id: 'q18',
      type: 'quantitative',
      text: 'Asuma retención del 70% a 12 meses en Y (Churn Anualizado 30%). Pérdidas absolutas sobre 2.17M = 651k usuarios. Si Adquisición es $20, Cargas de Rotación Oculta?',
      options: [
        { id: 'o1', text: '$13.02 Millones en rotación Cíclica oculta' },
        { id: 'o2', text: '$5 Millones' },
        { id: 'o3', text: '$1.5 Millones' },
        { id: 'o4', text: '$20.00' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: 651,000 perdidos anualmente al 30% * 20 de CAC = 13.02 Millones.'
    },
    {
      id: 'q19',
      type: 'strategy',
      text: 'La principal excusa de una gerencia miope para ignorar el daño en la Opción X (modelo Océano Rojo Genérico) es que:',
      options: [
        { id: 'o1', text: 'Estarán conformes al régimen legal.' },
        { id: 'o2', text: 'Se nublan por el Margen Promedio ($5.00 a corto plazo) ignorando la implosión silenciosa del LTV (Retención colapsa al 45%).' },
        { id: 'o3', text: 'Existen barreras burocráticas.' },
        { id: 'o4', text: 'Los competidores están quebrados.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: El sesgo del Margen a Corto Plazo (Short-termism). Inflan resultados reportados un trimestre aniquilando años de lealtad.'
    },
    {
      id: 'q20',
      type: 'quantitative',
      text: 'LTV para Opc X: Margen 5.00 y asumimos aproximado Churn Anual 55% equivalente 4.5% mensual. LTV de X aprox: ($5 / 0.045 = 111.11). Si LTV Status Quo fue $70, ¿qué demuestra esto financieramente?',
      options: [
        { id: 'o1', text: 'Destruye todo el valor de la empresa.' },
        { id: 'o2', text: 'A pesar del "desangre masivo", los perfiles Premium retenidos con alto margen en X compensan el LifeTime Value promediado ($111 frente a $70).' },
        { id: 'o3', text: 'Baja el ticket y destruye P&L.' },
        { id: 'o4', text: 'Queda absolutamente igual.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Paradoja matemática. Segmentar drásticamente elimina masa ruidosa y retiene élite (menor cantidad de usuarios asumen alto profit y LTV per capita es altísimo).'
    }
  ]
};
