import { Block } from '../types';

export const block3: Block = {
  id: 'block-3',
  title: 'BLOQUE 3: Océanos Minoristas y Dinámicas Socioculturales',
  caseStudy: {
    title: 'AndinaRetail: Consolidación, Tropicalización y Fast-Food',
    context: `AndinaRetail es un poderoso conglomerado multimarca que históricamente ha dominado tanto el espacio de las franquicias de comida rápida (fast-food) —con modelos operativos similares a los de grandes gigantes como KFC y Starbucks— como el altamente competitivo sector del retail, mediante el despliegue de supermercados en formato "hard discount" (descuento duro) en Perú y la región andina. Durante la última década, se surfearon exitosamente la gran ola del "pujante tigre sudamericano", beneficiándose enormemente del crecimiento sostenido de la clase media emergente, quienes adoptaron rápidamente la cultura de consumo empaquetado y de las salidas familiares a patios de comida urbanos en fines de semana.

Sin embargo, a puertas de su aniversario corporativo de plata, la junta del directorio ha empezado a notar serias "señales de agotamiento" financiero y cultural en el modelo de crecimiento matriz. Las utilidades libres se encuentran flat (planas) y los volúmenes de rotación por tienda están exhibiendo el primer retroceso semestral sostenido de su historia. Tras esto, la sede central ejecuta un agresivo cambio de timón: el nombramiento de un nuevo Chief Executive Officer (CEO) foráneo, un veterano ejecutivo norteamericano proveniente de cadenas de eficiencia global (similar a líderes ejecutivos de Chipotle y McDonald's), un perfil obsesionado con el throughput y la homogenización operativa asintótica de las cadenas de valor internacionales.

Durante su primera semana de auditoría presencial, este nuevo CEO descubrió, consternado, lo que la gerencia andina llamaba su "ventaja competitiva en tropicalización". El menú base del área principal de Fast-Food cuenta actualmente con más de 120 ítems activos —ofreciendo desde alitas de pollo con salsa anticuchera hasta sándwiches experimentales a base de ají amarillo—, lo que ha generado que las despensas ocultas se inunden de insumos micro-segmentados, inflando drásticamente los cuellos de botella logísticos. Ante ello, la directiva principal del CEO —que él considera innegociable bajo amenaza de cierre— es implementar una purga draconiana: eliminar el 30% del portafolio regional de todas las franquicias y estampar un plan maestro para reducir las agresivas campañas de descuentos promocionales que canibalizan los márgenes (imitando indirectamente la postura estricta de cadenas como Starbucks hoy en día); apostando el 100% de la expansión del capital CAPEX al austero y rentable formato de los supermercados Hard Discount (tipo hiper-cajas similares al fenómeno masivo de las tiendas de esquina "Mass" o Tiendas "D1"). Esta imposición vertical desató una especie de guerra fría y burocrática al interior de la central inter-divisiones operativas de Sudamérica.`,
    ecosystem: `Análisis del Macroentorno (PESTEL):
- Sociocultural: La "Tropicalización" es sagrada en Perú. Franquicias globales lograron éxito al mezclar menús internacionales con la cultura local (Ej: KFC Fiestas Patrias con siropes de miel, hamburguesas Bembos/Inca Kola, Mcdonald's con pan Ciabatta). Sin embargo, el nuevo CEO quiere estandarizar para ahorrar costos.
- Económico: La recesión técnica asimétrica y la alta inflación en la canasta básica.

Análisis del Microentorno (Las 5 Fuerzas de Porter):
- Clientes (Alto poder segmentado): Los clientes de supermercados se han polarizado. Hay quienes van a formatos hiper-Premium (Vivanda) y quienes van por precio absoluto a formatos "Hard Discount" de esquina.
- Proveedores: Agricultores locales fragmentados, pero la consolidación de AndinaRetail les da excesivo poder de negociación sobre ellos (Monopsonio parcial).`,
    architecture: `La Arquitectura Organizacional de AndinaRetail es Silo-Divisional. La División de Fast-Food no habla con la División de Supermercados, a pesar de que los clientes frecuentan ambos y compran proteínas similares. 
La tensión actual: El CEO quiere forzar una "Matriz de Centralización de Compras", comprando todo el pollo y vegetales para ambas divisiones junta para bajar precios de proveedor (Economía de Escala), pero los directores divisionales se oponen, argumentando que las mermas (perecederos) del fast-food son diametralmente distintas a las del supermercado.`,
    tippingPoint: `El Punto de Inflexión: "La Estandarización Fría vs La Tropicalización Costosa".
Opción A (La Vía Global): Implementar el plan del CEO. Recortar el 30% del menú (eliminar los platos de "fusión criolla" de KFC/Burger), centralizar compras al 100%, eliminar descuentos y focalizar las aperturas futuras solo en el formato "Hard Discount" de supermercados pequeños, que no requieran decoraciones caras, aprovechando la clase media golpeada.
Opción B (La Resistencia Local): Ignorar la directriz corporativa global. Mantener la Tropicalización, invirtiendo más en I+D de menús andinos (ej: Hamburguesas de alpaca, siropes peruanos) y aceptar que el margen bruto sea menor. Fomentar alianzas con la división de supermercados Premium ("Puntos de Venta Cruzada").`,
    annexes: [
      {
        title: 'Anexo 1: Márgenes Operativos por Formato de Tienda (Anualizado)',
        headers: ['Métrica', 'Supermercado Premium', 'Hard Discount', 'Fast-Food (Tropical)'],
        rows: [
          ['Ticket Promedio', 85.00, 15.00, 25.00],
          ['Costo de Ventas (COGS)', 50.00, 11.50, 8.00],
          ['Mark-Up de Precio %', '70%', '30%', '212%'],
          ['Costos Fijos / Tienda', '$80,000', '$9,000', '$25,000'],
          ['Frecuencia de Compra (Mes)', '2.5 veces', '8 veces', '2 veces']
        ]
      }
    ]
  },
  questions: [
    {
      id: 'q1',
      type: 'strategy',
      text: 'Cuando el CEO menciona "eliminar el 30% del menú y reducir descuentos" (similar al caso Starbucks), está aplicando un principio estratégico basado en:',
      options: [
        { id: 'o1', text: 'Incrementar el Costo de Agencia.' },
        { id: 'o2', text: 'Reducción de Complejidad Operativa (Paradoja de la Elección) para optimizar el Coste de Transacción y velocidad de servicio.' },
        { id: 'o3', text: 'Macro-segmentación climática.' },
        { id: 'o4', text: 'Cerrar la compañía por quiebra inminente.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Eliminar ítems marginales (Tail-end products) mejora drásticamente el flujo de Inventario, reduce el COGS y el desperdicio. Es un movimiento de Explotación de Eficiencia frente a Exploración de Innovación.'
    },
    {
      id: 'q2',
      type: 'quantitative',
      text: 'Analizando el Anexo 1, calcule el Margen Bruto (Ingreso - Costo de Ventas) en dólares absolutos por UN Ticket Promedio para los tres formatos: Super Premium, Hard Discount y Fast-Food.',
      options: [
        { id: 'o1', text: 'SP: $35.00 / HD: $3.50 / FF: $17.00' },
        { id: 'o2', text: 'SP: $50.00 / HD: $11.50 / FF: $25.00' },
        { id: 'o3', text: 'SP: $85.00 / HD: $15.00 / FF: $25.00' },
        { id: 'o4', text: 'SP: $20.00 / HD: $1.00 / FF: $10.00' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: \nPremium = 85.00 - 50.00 = $35.00. \nHard Discount = 15.00 - 11.50 = $3.50. \nFast Food = 25.00 - 8.00 = $17.00. Matemáticas directas para evaluar la creación de valor unitario.'
    },
    {
      id: 'q3',
      type: 'strategy',
      text: 'La acción de "Tropicalizar" el producto (KFC Fiestas Patrias con sirope de miel peruano), refleja qué fuerza del entorno PESTEL?',
      options: [
        { id: 'o1', text: 'Fuerzas Legales, leyes proteccionistas de la miel.' },
        { id: 'o2', text: 'Fuerzas Ecológicas.' },
        { id: 'o3', text: 'Fuerzas Socioculturales, adaptación inelástica a la idiosincrasia identitaria local para generar diferenciación emocional.' },
        { id: 'o4', text: 'Fuerzas Tecnológicas de alimentos.' }
      ],
      correctOptionId: 'o3',
      rationale: 'RATIONALE MIT/HARVARD: Variables Socioculturales determinan el "sabor" del mercado. Las corporaciones globales aprendieron (McDonalds fallando en Bolivia) que ignorar la cultura local destruye la adopción, por más eficiente que sea el algoritmo global.'
    },
    {
      id: 'q4',
      type: 'quantitative',
      text: 'Evalúe el "Valor Bruto de Cliente Mensual" (Ticket Promedio * Frecuencia Mensual) para Hard Discount versus Supermercado Premium. ¿Cuál rinde más ingreso bruto al mes por persona promedio?',
      options: [
        { id: 'o1', text: 'Premium: $212.50 / Hard Discount: $120.00. Premium rinde más ingreso total.' },
        { id: 'o2', text: 'Hard Discount rinde más.' },
        { id: 'o3', text: 'Ambos rinden igual, $100.' },
        { id: 'o4', text: 'Premium: $100.00 / Hard Discount: $110.00' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: \nPremium = $85 * 2.5 = $212.50 ingresos mensuales.\nHard Discount = $15 * 8 = $120.00 mensuales.\nA nivel de top line, el formato Premium extrae mayor share of wallet bruto del individuo. (Aunque a nivel de retorno sobre activos sea distinto).'
    },
    {
      id: 'q5',
      type: 'strategy',
      text: 'Bajo Porter y la segmentación, priorizar el crecimiento mediante la expansión en formato "Hard Discount" durante recesión se alinea con:',
      options: [
        { id: 'o1', text: 'Liderazgo en Diferenciación.' },
        { id: 'o2', text: 'Liderazgo General en Costos o Enfoque en Costos, apuntando a un segmento de alta sensibilidad al precio reduciendo servicios no esenciales.' },
        { id: 'o3', text: 'Estrategia de Océano Azul estructural.' },
        { id: 'o4', text: 'Integración Vertical.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Hard Discount es modelo puro de "Enfoque en Costos" (Porter). Eliminas anaqueles bonitos, música y marketing para transferir ese ahorro al precio final y capturar el volumen de la base piramidal (Masas).'
    },
    {
      id: 'q6',
      type: 'quantitative',
      text: 'Compare el volumen de clientes que necesita 1 tienda Hard Discount para cubrir sus Costos Fijos Mensuales frente a 1 Supermercado Premium. (Use Margen Bruto de Pregunta 2). ¿Formatos?',
      options: [
        { id: 'o1', text: 'HD: 2,571 tickets / SP: 2,285 tickets' },
        { id: 'o2', text: 'HD: 50 tickets / SP: 100 tickets' },
        { id: 'o3', text: 'HD: 9,000 / SP: 80,000' },
        { id: 'o4', text: 'HD: 1,500 tickets / SP: 2,285 tickets' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: \nHD Break Even (Tickets) = Fijos ($9,000) / Margen Unit ($3.50) = 2,571.4 tickets/mes. \nSP Break Even = Fijos ($80,000) / Margen Unit ($35.00) = 2,285.7 tickets/mes. \nAunque el SP es brutalmente más caro de mantener, su altísimo margen unitario lo hace necesitar menos visitas brutas que un Hard Discount para sobrevivir, revelando las fragilidades ocultas del bajo costo.'
    },
    {
      id: 'q7',
      type: 'strategy',
      text: 'Si AndinaRetail centralizara todas sus compras de insumos consolidando Fast-Food y Supermercados, estaría forzando sobre sus proveedores (Agricultores locales):',
      options: [
        { id: 'o1', text: 'Un ecosistema de Innovación Abierta.' },
        { id: 'o2', text: 'Un marcado aumento de la Concentración de Compradores (Monopsonio), elevando el Poder de Negociación a favor de AndinaRetail para asfixiar precios primarios.' },
        { id: 'o3', text: 'Sindicatos ilegales M-Form.' },
        { id: 'o4', text: 'Tensiones tecnológicas en ERP.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Porter 5 Fuerzas. Si eres el comprador dominante de vegetales a gran escala en el país, dictas el precio en reversa. El agricultor no tiene a quién más vender el remanente.'
    },
    {
      id: 'q8',
      type: 'quantitative',
      text: 'El "Mark-Up %" del Fast-Food es exorbitante (Facturan $25 sobre algo que costó $8. Marge: $17. Beneficio% sobre costo = 212.5%). Si la Opción A centraliza compras y logra reducir el COGS del Fast-Food en 15% ($8 a $6.80), y bajan los precios de venta en un 10% ($25 a $22.50) para estimular volumen. ¿Sube o baja el margen unitario bruto absoluto en dólares?',
      options: [
        { id: 'o1', text: 'Sube.' },
        { id: 'o2', text: 'Queda igual.' },
        { id: 'o3', text: 'Baja enormemente, el nuevo margen es de $0.' },
        { id: 'o4', text: 'Baja a $15.70, lo cual es menor a los $17.00 originales.' }
      ],
      correctOptionId: 'o4',
      rationale: 'RATIONALE MIT/HARVARD: \nAntes: Margen = 25 - 8 = $17. \nAhora: CV = 6.80. Nuevo Precio = 22.50. Nuevo Margen = 22.50 - 6.80 = $15.70.\nBajar el CV 15% NO compensa bajar el precio 10% porque la base de mark-up (el efecto multiplicador) castiga el precio absoluto fuertemente. El margen unitario se erosiona.'
    },
    {
      id: 'q9',
      type: 'strategy',
      text: 'La tensión "Estandarización Fría vs. Tropicalización", en teoría de Arquitectura, responde a un error en:',
      options: [
        { id: 'o1', text: 'Las métricas de marketing.' },
        { id: 'o2', text: 'Alinear la estructura formal global y centralizada (eficiencia) contra una Cultura Organizacional y tarea (innovación y validación local) que pide descentralización según el modelo de Congruencia Nadler-Tushman.' },
        { id: 'o3', text: 'Los proveedores no peruanos.' },
        { id: 'o4', text: 'Amenaza de Rivales externos pasivos.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Matriz Global-Local. Centralizar es eficiente. Descentralizar es adaptativo. Implementar las decisiones del CEO forzosamente romperá la Cultura y Desempeño local Peruano si no aplican un diseño "Transnacional" híbrido intermedio (Glolcalization).'
    },
    {
      id: 'q10',
      type: 'quantitative',
      text: 'Suponiendo que el Fast-Food requiere 1 tienda con CF de $25,000 para vender 2,000 tickets al mes (Margen $17 unit). Utilidad Operativa (EBIT aprox) actual = (2000*17) - 25,000 = $9,000/mes. Si ejecutan Opción A, logrando bajar CF a $20,000 (menor complejidad) pero pierden 15% del volumen de venta (2000 a 1700) por perder clientes que exigían comida fusión criolla. ¿Mejora o empeora la rentabilidad operativa mensual?',
      options: [
        { id: 'o1', text: 'Empeora, bajando a $8,900 de utilidad libre.' },
        { id: 'o2', text: 'Queda Break-Even.' },
        { id: 'o3', text: 'Sube a $15,000 mensuales, justificando la estandarización CEO global.' },
        { id: 'o4', text: 'Empeora, bajando a -$5,000 de utilidad.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: \nStatus Quo: (2000 * 17) - 25,000 = 34,000 - 25,000 = $9,000 EBIT.\nOpción A: (1700 * 17) - 20,000 = 28,900 - 20,000 = $8,900 EBIT.\nLa rentabilidad mensual baja de $9,000 a $8,900. Este es el trade-off clásico de reestructuración corporativa: destruyes caja a corto plazo a cambio de tener procesos "sencillos".'
    },
    {
      id: 'q11',
      type: 'strategy',
      text: 'El hecho de que los clientes de supermercados se hayan polarizado radicalmente entre "Hiper-Premium" y "Hard Discount", dejando los supermercados intermedios vacíos, demuestra:',
      options: [
        { id: 'o1', text: 'La muerte del "Stuck in the Middle" (Atrapado a la mitad) de Michael Porter, exigiendo posiciones estratégicas puras: Costo extremo o Diferenciación extrema.' },
        { id: 'o2', text: 'Una elasticidad de la demanda perfectamente uniforme.' },
        { id: 'o3', text: 'Que la rivalidad depende netamente del Poder de Proveedores informales.' },
        { id: 'o4', text: 'La ambidestreza organizacional macro-localizada.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Porter advierte que las empresas genéricas o intermedias ("Stuck in the Middle") son destruidas en recesiones. O eres el más barato (Hard Discount) o eres el mejor (Vivanda Premium). Querer ser promediador garantiza mediocridad en retención.'
    },
    {
      id: 'q12',
      type: 'quantitative',
      text: 'El margen bruto sobre ingresos del SP es ~41% (35/85) y del FF es 68% (17/25). ¿Cuál es el margen sobre ingresos del Hard Discount según el Anexo 1 ($15 ticket, $11.50 COGS)?',
      options: [
        { id: 'o1', text: '10%' },
        { id: 'o2', text: '23.3%' },
        { id: 'o3', text: '35%' },
        { id: 'o4', text: '75%' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Margen = $15 - $11.50 = $3.50. Rentabilidad sobre Margen bruto = 3.50 / 15.00 = 0.2333 = 23.33%. Es un modelo de márgenes "razor-thin" que compensa con brutal volumen de recompra local.'
    },
    {
      id: 'q13',
      type: 'strategy',
      text: '¿Bajo qué teoría organizacional oponerse a "Centralizar las Compras" de Fast-Food y Supermercados está justificado operativamente por los gerentes divisionales?',
      options: [
        { id: 'o1', text: 'Costos de Transacción (Williamson): Si bien el precio baja por el monopolio de compra (economía de alcance), los costos fijos de coordinación burocrática y asimetría de plazos para proteínas frescas de fast-food arruina la operación particular local.' },
        { id: 'o2', text: 'La Teoría de Restricciones Monetarias de Sunat.' },
        { id: 'o3', text: 'Fallo cultural exógeno ambiental.' },
        { id: 'o4', text: 'Aumento del ROE y mitigación ESG.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: La economía de escala no funciona si la fricción de coordinar es mayor al ahorro marginal. Las mermas de pollo crudo de supermercado y pollo marinado pre-cortado de fast food tienen supply chains distintos.'
    },
    {
      id: 'q14',
      type: 'quantitative',
      text: 'Opción B (La Resistencia): Suponga que al asociar "Venta cruzada" logran que 5% de los clientes de Super Premium (suponiendo 10,000 visitas/mes base de clientes) asistan también al Fast Food una vez al mes gastando el ticket promedio de FF ($25). Ganancia Bruta Extra Mensual Corporativa?',
      options: [
        { id: 'o1', text: '$12,500 de Venta Total' },
        { id: 'o2', text: '$8,500 en Margen de Contribución extra mensual' },
        { id: 'o3', text: '$17,000 en M.C.' },
        { id: 'o4', text: '$4,500' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: 5% de 10,000 = 500 clientes corporativos cruzados mensuales. \nVan al Fast Food (Margen Unit: $17). \n500 * $17 = $8,500 Netos Brutos extra. Los silos destruyen el Cross-Selling y este cálculo demuestra la perdida de sinergias.'
    },
    {
      id: 'q15',
      type: 'strategy',
      text: 'Cuando el CEO menciona a Starbucks que eliminó "descuentos promocionales y recortó menú 30%", su objetivo es migrar a AndinaRetail de una lógica organizacional "Orgánica/Flexible" hacia una lógica:',
      options: [
        { id: 'o1', text: 'Sustituta-Lateral pasiva.' },
        { id: 'o2', text: 'Mecánica / Burocracia Mecanizada (Mintzberg), priorizando estandarización extrema de procesos al estilo industrial para masificar volumen.' },
        { id: 'o3', text: 'Organización Ad-Hoc.' },
        { id: 'o4', text: 'Estructura en Red desintegrada totalmente.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Estructuras Orgánicas sirven para innovar (Comida Fusión local, menús que varían según distrito). Estructuras Mecánicas sirven para eficiencia absoluta (McDonalds y Starbucks uniformes). Pasas de un espectro al otro.'
    },
    {
      id: 'q16',
      type: 'quantitative',
      text: 'Matriz Económica de Expansión Corporativa: Si tienen $240,000 de capital de expansión anual (Capex base aproxx = CFx3) a invertir en nuevas sucursales. Si abrir un SP cuesta $240,000 (1 sucursal), o abrir HD cuesta $27,000 c/u (8 sucursales). Si logran operar TODAS a capacidad referencial Break-Even más un "extra" fijo de 2,000 tickets por mes en sus tiendas. Qué escenario rinde mayores Utilidades a la Matriz anualmente?',
      options: [
        { id: 'o1', text: 'El Super Premium genera $840k al año extra' },
        { id: 'o2', text: 'Las 8 Hard Discounts generan $672k al año extra' },
        { id: 'o3', text: 'Premium destruye valor, rinde $10k.' },
        { id: 'o4', text: 'Empatan en rentabilidad marginal.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Rentabilidad Marginal: Capacidad Base = 2000 tickets * M.Unit. \nSP: 1 * 2000 * 35 = $70,000 / mes * 12 = $840k anuales de ganancia neta.\nHD: 8 sucursales x 2000 * 3.5 = $56,000 / mes * 12 = $672k anuales.\nSorpresivamente, apostar capital asimétrico fuertemente en una unidad "Gorda Premium" rinde mayor ROI corporativo marginal de flujo libre en este ejercicio ficticio por la palanca de margen.'
    },
    {
      id: 'q17',
      type: 'strategy',
      text: 'AndinaRetail evaluando el "Micro-entorno de Compradores", ¿Por qué abrir un Vivanda (Premium) al costado de un Mass (Hard-Discount) NO eleva la rivalidad competitiva de AndinaRetail contra sí mismos (canibalización)?',
      options: [
        { id: 'o1', text: 'Porque el poder del proveedor monopoliza las carnes al por menor asumiendo costo cero.' },
        { id: 'o2', text: 'Porque abordan cortes de Micro-segmentación ortogonales; uno maximiza "Conveniencia del tiempo y status" y otro "Ahorro de subsistencia extrema", y sus Buyer-Personas no intersectan ni comparten misiones de compra (Stocking up vs Emergency).' },
        { id: 'o3', text: 'Porque están sujetos al mismo PESTEL legislativo.' },
        { id: 'o4', text: 'Porque AndinaRetail está exenta de las fuerzas de Michael Porter en el rubro andino por ser peruana.' }
      ],
      correctOptionId: 'o2',
      rationale: 'RATIONALE MIT/HARVARD: Caníbal es quien roba tu perfil de usuario. Puedes tener marcas del mismo rubro pared-con-pared siempre y cuando su propuesta de valor (BVP) resuelva Tareas del Usuario (JTBD) complementarias pero diametralmente excluyentes (Status vs Survival).'
    },
    {
      id: 'q18',
      type: 'quantitative',
      text: '¿Cuál es el Indice de "Eficiencia de Markup de Markdowns" indirecto (Rotación anual de los COGS)? Si el SP rota Inventario 12 veces, y HD rota 52 veces (semanal). Inversión media pasiva en COGS retenida mensualmente (Inventario pasivo / 12 meses asumiendo todo el CV base vendido es unitario): SP 50/1 * volumen vs HD 11.5 / 4.33 * volumen... Determine si financieramente "rotar más rápido compensa el bajo margen":',
      options: [
        { id: 'o1', text: 'Rotar el HD 52 veces con margen 23% destroza al Premium que tiene 41% pero rota solo una vez al mes por temas de Retorno de Capital Empleado (ROCE).' },
        { id: 'o2', text: 'No compensa.' },
        { id: 'o3', text: 'ROCE decreciente.' },
        { id: 'o4', text: 'Las mermas suben a $0.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: Concepto logístico crítico. "Penny profit but dollar volume". El formato HD puede vivir con márgenes enanos de $3.5 (23%) siempre que logre mover el inventario semanalmente (52 veces al año), mitigando su bajo margen por Alta Rotación de Activos (DuPont Equation).'
    },
    {
      id: 'q19',
      type: 'strategy',
      text: 'En el contexto de Reestructuración Corporativa (El CEO dictando recortes masivos). Según Nadler-Tushman, el Desajuste inicial se origina si:',
      options: [
        { id: 'o1', text: 'La estrategia informal (lo que los mandos medios hacían) no coincide con la Estrategia Formal dictaminada por la matriz, forzando fallos de cultura y pérdida del Capital Humano talentoso que renuncia en protesta.' },
        { id: 'o2', text: 'Los competidores bajan los precios.' },
        { id: 'o3', text: 'La SUNAT exige nuevos impuestos de Hard Discount de alimentos.' },
        { id: 'o4', text: 'TikTok reemplaza a los restaurantes.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: El Modelo de Congruencia dicta que un cambio de Gerencia que impone normas jerárquicas ("Formal System") altera drásticamente la "Cultura" (Trabajo informal local), desencadenando estrés organizacional que destruye utilidades hasta estabilizarse.'
    },
    {
      id: 'q20',
      type: 'quantitative',
      text: 'Evaluación Estratégica-Cuantitativa Global: Si la Opción A logra su objetivo a largo plazo de estandarización, ahorrando transversalmente $5M al año en costos fijos en LATAM, pero perdiendo la "Fidelidad Sociocultural" valorada en $7M al año de ingresos brutos orgánicos mermados (Margen Bruto de ese ingreso 50%). ¿Debería el CEO adoptar globalmente la Opción A o la Opción B basada en Impacto Directo a Corto Plazo de P&L Base?',
      options: [
        { id: 'o1', text: 'Adoptar A: Ahorras 5M libres en caja, y solo pierdes 3.5M efectivos de ese margen bruto.' },
        { id: 'o2', text: 'Adoptar B: 7M perdidos es mayor que 5M ahorrados.' },
        { id: 'o3', text: 'Empatan.' },
        { id: 'o4', text: 'Ahorro logístico rompe la demanda en corto.' }
      ],
      correctOptionId: 'o1',
      rationale: 'RATIONALE MIT/HARVARD: (Anclaje al Margen Relevante). Ingreso No es Caja Libre. $7M mermados al 50% de M.B = $3.5 Millones de pérdida de EBIT operativo real a caja. Ahorras Fijos por \n$5.0 Millones. Gap neto= +$1.5 Millones A FAVOR de la estandarización. Esto valida analiticamente por qué las transnacionales matan la creatividad local: el ahorro de Costo Fijo Burocrático aplasta matemáticamente el Gross Profit marginal de fidelidad.'
    }
  ]
};
