// Datos de escuelas, contraseñas y guías de examen interactivas
(function () {
  const SCHOOLS = {
    particular: {
      id: 'particular',
      theme: 'particular',
      logo: null,
      name: 'Alumno Particular del Profe Kenneth',
      shortName: 'Clases Particulares',
      password: 'ALUMNO2',
      description: 'Espacio reservado para asesorías y clases particulares con el maestro Kenneth.',
      status: 'empty',
      emptyTitle: 'Sección de Clases Particulares en preparación',
      emptyMessage: 'El maestro Kenneth aún no ha publicado guías en esta sección. Muy pronto estarán disponibles tus actividades personalizadas. ¡Mientras tanto, puedes visitar la Tiendita de Nova!',
      subjects: []
    },
    pruneda: {
      id: 'pruneda',
      theme: 'pruneda',
      logo: 'assets/logo-pruneda.png',
      name: 'Escuela Secundaria N° 5 "Francisco Pruneda Alanís"',
      shortName: 'Secundaria N° 5 Pruneda',
      password: 'Secundaria5',
      description: 'Selecciona tu materia para resolver la guía interactiva, ganar monedas y recibir consejos de Nova.',
      status: 'ready',
      subjects: [
        {
          id: 'esp2',
          name: 'Español 2° Año',
          icon: '📖',
          grade: '2° de Secundaria',
          title: 'Guía de Español 2° — "El banco del patio"',
          summary: 'Comprensión lectora, recursos estéticos (símil, metáfora, hipérbole, personificación), tipos de narrador y comentario crítico.',
          ready: true,
          readingTitle: '“El banco del patio”',
          readingParagraphs: [
            'Aquella mañana de diciembre, el frío era un gato helado que se colaba por las mangas de los suéteres. En el patio de la secundaria, las voces de los estudiantes rebotaban como pelotas de goma contra las paredes. Valeria, que acababa de llegar de un rancho de la sierra, se sentó sola en el último banco. Sentía que su silencio pesaba mil toneladas.',
            'Desde lejos, Diego la observaba. Una semana antes, él mismo se había burlado de la forma de hablar de Valeria frente a todo el grupo, y ahora aquella risa le raspaba la conciencia como una piedra en el zapato. Decir “perdón” toma apenas unos segundos, pero a Diego le pareció que cruzar el patio hasta ese banco le tomaría cien años.',
            '—Hola —dijo por fin, con la voz temblorosa—. Quería decirte que lo que hice estuvo mal. Me burlé de tu manera de hablar y no debí hacerlo.',
            'Valeria levantó la mirada. Sus ojos brillaban como dos linternas en la oscuridad.',
            '—Gracias por decírmelo —respondió—. En mi pueblo decimos que las palabras son como semillas: pueden dar flores o espinas.',
            'Diego se sentó a su lado. Ella le contó de los atardeceres en la sierra, cuando el sol se escondía tras los cerros como un niño tímido, y de las leyendas que su abuelo narraba junto al fogón. Diego escuchó sin interrumpir y descubrió que escuchar también era una forma de pedir perdón.',
            'Cuando sonó el timbre, el patio ya no parecía tan frío. Los dos caminaron juntos hacia el salón, y la mañana, que había empezado gris, se llenó de colores.'
          ],
          tipsForTen: [
            'Distingue bien entre símil y metáfora: el símil SIEMPRE usa nexos comparativos como "como" o "parece", mientras que la metáfora identifica directamente un elemento con otro sin nexos.',
            'Recuerda que la hipérbole es una exageración evidente ("pesaba mil toneladas", "le tomaría cien años") y la personificación da cualidades humanas a objetos o fenómenos ("el sol se escondía como un niño tímido").',
            'En los cuentos, fíjate en las tres partes de la estructura: planteamiento (presenta a los personajes y el conflicto), nudo (el momento de mayor tensión o acción, aquí cuando Diego pide perdón) y desenlace (cierre de la historia).',
            'Para tus preguntas abiertas, siempre incluye un ejemplo real o cita breve de la lectura y explica con tus propias palabras qué significa.',
            'En el comentario crítico literario no basta decir "me gustó": escribe tu opinión, menciona un recurso estético del texto y justifica por qué te pareció efectivo.'
          ],
          questions: [
            {
              id: 1,
              section: 'I. Opción Múltiple',
              topic: 'Comprensión lectora y conflicto narrativo',
              text: '1. ¿Cuál es el conflicto que da origen a la historia?',
              options: [
                { key: 'a', text: 'Valeria se perdió en la sierra y no encontró el camino a la escuela.' },
                { key: 'b', text: 'Diego se burló de la forma de hablar de Valeria y ella quedó aislada.' },
                { key: 'c', text: 'Valeria y Diego compitieron por un lugar en el último banco.' },
                { key: 'd', text: 'El grupo castigó a Diego por llegar tarde al salón.' }
              ],
              correct: 'b',
              explanation: 'El problema central surge porque una semana antes Diego se burló de la manera de hablar de Valeria frente al grupo, lo que provocó que ella se sintiera aislada y él cargara con culpa.'
            },
            {
              id: 2,
              section: 'I. Opción Múltiple',
              topic: 'Recursos estéticos: Hipérbole',
              text: '2. En la oración “Sentía que su silencio pesaba mil toneladas”, el recurso estético utilizado es:',
              options: [
                { key: 'a', text: 'Símil' },
                { key: 'b', text: 'Personificación' },
                { key: 'c', text: 'Hipérbole' },
                { key: 'd', text: 'Metáfora' }
              ],
              correct: 'c',
              explanation: 'Es una hipérbole porque exagera enormemente el peso del silencio ("mil toneladas") para transmitir la intensidad de la tristeza y soledad de Valeria.'
            },
            {
              id: 3,
              section: 'I. Opción Múltiple',
              topic: 'Recursos estéticos: Símil',
              text: '3. ¿Qué recurso se identifica en “las voces de los estudiantes rebotaban como pelotas de goma”?',
              options: [
                { key: 'a', text: 'Símil, porque compara usando el nexo “como”.' },
                { key: 'b', text: 'Hipérbole, porque exagera el volumen de las voces.' },
                { key: 'c', text: 'Personificación, porque las voces tienen emociones humanas.' },
                { key: 'd', text: 'Metáfora, porque dice que las voces son pelotas.' }
              ],
              correct: 'a',
              explanation: 'Se trata de un símil (comparación) porque relaciona el sonido de las voces con pelotas de goma utilizando explícitamente el nexo "como".'
            },
            {
              id: 4,
              section: 'I. Opción Múltiple',
              topic: 'Tipos de narrador',
              text: '4. ¿Qué tipo de narrador relata el cuento?',
              options: [
                { key: 'a', text: 'Narrador protagonista, en primera persona.' },
                { key: 'b', text: 'Narrador testigo, que solo cuenta lo que ve Valeria.' },
                { key: 'c', text: 'Narrador omnisciente, en tercera persona, que conoce lo que sienten los personajes.' },
                { key: 'd', text: 'Narrador en segunda persona, que le habla directamente al lector.' }
              ],
              correct: 'c',
              explanation: 'El cuento está escrito en tercera persona ("Valeria se sentó", "Diego la observaba") y el narrador sabe lo que ambos sienten por dentro ("sentía que su silencio...", "le raspaba la conciencia").'
            },
            {
              id: 5,
              section: 'I. Opción Múltiple',
              topic: 'Estructura del cuento: Desenlace',
              text: '5. ¿Qué momento del cuento corresponde al desenlace?',
              options: [
                { key: 'a', text: 'Valeria se sienta sola en el último banco.' },
                { key: 'b', text: 'Diego recuerda su burla y siente culpa.' },
                { key: 'c', text: 'Diego se acerca y le pide una disculpa.' },
                { key: 'd', text: 'Ambos caminan juntos al salón y la mañana “se llenó de colores”.' }
              ],
              correct: 'd',
              explanation: 'El desenlace es el cierre donde se resuelve el conflicto: tras reconciliarse y conversar, ambos caminan juntos al salón con un ambiente alegre.'
            },
            {
              id: 6,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Personificación',
              text: '6. ¿Qué concepto corresponde a la definición: “Atribuye acciones o cualidades humanas a animales, objetos o fenómenos de la naturaleza”?',
              options: [
                { key: 'a', text: 'Metáfora' },
                { key: 'b', text: 'Antología' },
                { key: 'c', text: 'Personificación' },
                { key: 'd', text: 'Hipérbole' },
                { key: 'e', text: 'Comentario crítico literario' }
              ],
              correct: 'c',
              explanation: 'La personificación (o prosopopeya) otorga rasgos, sentimientos o acciones humanas a seres inanimados o fenómenos naturales.'
            },
            {
              id: 7,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Comentario crítico literario',
              text: '7. ¿Qué concepto corresponde a: “Texto que expresa una opinión argumentada sobre una obra literaria, considerando sus recursos estéticos y su mensaje”?',
              options: [
                { key: 'a', text: 'Metáfora' },
                { key: 'b', text: 'Antología' },
                { key: 'c', text: 'Personificación' },
                { key: 'd', text: 'Hipérbole' },
                { key: 'e', text: 'Comentario crítico literario' }
              ],
              correct: 'e',
              explanation: 'El comentario crítico literario analiza y valora una obra con argumentos, fijándose tanto en su mensaje como en su lenguaje y recursos.'
            },
            {
              id: 8,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Hipérbole',
              text: '8. ¿Qué concepto corresponde a: “Exagera una característica o situación para darle mayor fuerza expresiva”?',
              options: [
                { key: 'a', text: 'Metáfora' },
                { key: 'b', text: 'Antología' },
                { key: 'c', text: 'Personificación' },
                { key: 'd', text: 'Hipérbole' },
                { key: 'e', text: 'Comentario crítico literario' }
              ],
              correct: 'd',
              explanation: 'La hipérbole consiste en aumentar o disminuir de forma exagerada la realidad para causar mayor impacto en el lector.'
            },
            {
              id: 9,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Metáfora',
              text: '9. ¿Qué concepto corresponde a: “Identifica un elemento con otro, a partir de una semejanza, sin usar nexos de comparación como ‘como’ o ‘parece’”?',
              options: [
                { key: 'a', text: 'Metáfora' },
                { key: 'b', text: 'Antología' },
                { key: 'c', text: 'Personificación' },
                { key: 'd', text: 'Hipérbole' },
                { key: 'e', text: 'Comentario crítico literario' }
              ],
              correct: 'a',
              explanation: 'A diferencia del símil, la metáfora afirma directamente que algo "es" otra cosa por su semejanza, sin emplear nexos comparativos.'
            },
            {
              id: 10,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Antología',
              text: '10. ¿Qué concepto corresponde a: “Colección organizada de textos, de uno o varios autores, reunidos en una sola obra”?',
              options: [
                { key: 'a', text: 'Metáfora' },
                { key: 'b', text: 'Antología' },
                { key: 'c', text: 'Personificación' },
                { key: 'd', text: 'Hipérbole' },
                { key: 'e', text: 'Comentario crítico literario' }
              ],
              correct: 'b',
              explanation: 'Una antología recopila y organiza textos seleccionados (cuentos, poemas, ensayos, etc.) bajo un criterio común.'
            },
            {
              id: 11,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Interpretación de metáforas/símiles en el mensaje del texto',
              text: '11. Valeria dice: “las palabras son como semillas: pueden dar flores o espinas”. ¿Cuál es la mejor interpretación de esta frase?',
              options: [
                { key: 'a', text: 'Que en la escuela es obligatorio aprender a sembrar plantas en el patio.' },
                { key: 'b', text: 'Que lo que decimos tiene consecuencias: puede apoyar y hacer sentir bien a otros ("flores") o herir y lastimar ("espinas").' },
                { key: 'c', text: 'Que es mejor quedarse callado para no cometer errores al hablar en público.' },
                { key: 'd', text: 'Que las palabras de las personas de la sierra son más difíciles de entender.' }
              ],
              correct: 'b',
              explanation: 'La frase compara el efecto de nuestras palabras con el crecimiento de una semilla: las palabras amables construyen amistad (flores) y las burlas lastiman (espinas).',
              suggestedAnswer: 'Significa que todo lo que decimos deja una huella en los demás: si usamos palabras respetuosas y amables cosechamos amistad y confianza ("flores"), pero si nos burlamos o agredimos causamos dolor y rechazo ("espinas"). Por ejemplo, en mi salón cuando felicitamos a un compañero que expone nervioso le damos seguridad, pero si alguien se ríe de él lo hacemos sentir mal.'
            },
            {
              id: 12,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Identificar personificaciones en el cuento',
              text: '12. ¿Cuál de las siguientes citas tomadas del cuento contiene una personificación (atribuir una cualidad o emoción humana a algo no humano)?',
              options: [
                { key: 'a', text: '“las voces de los estudiantes rebotaban como pelotas de goma”' },
                { key: 'b', text: '“Sentía que su silencio pesaba mil toneladas”' },
                { key: 'c', text: '“el sol se escondía tras los cerros como un niño tímido”' },
                { key: 'd', text: '“Sus ojos brillaban como dos linternas en la oscuridad”' }
              ],
              correct: 'c',
              explanation: 'En "el sol se escondía tras los cerros como un niño tímido", al sol se le atribuye la emoción y conducta humana de esconderse por timidez. Las opciones A y D son símiles sin rasgos humanos, y B es hipérbole.',
              suggestedAnswer: 'Una personificación del texto es: "el sol se escondía tras los cerros como un niño tímido" (porque le atribuye al sol la acción humana de esconderse con timidez). También puede mencionarse "el frío era un gato helado que se colaba por las mangas de los suéteres".'
            },
            {
              id: 13,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Resumen con planteamiento, nudo y desenlace',
              text: '13. ¿Qué resumen organiza correctamente el planteamiento, el nudo y el desenlace de “El banco del patio”?',
              options: [
                { key: 'a', text: 'Planteamiento: Diego y Valeria caminan juntos. Nudo: Suena el timbre. Desenlace: Diego se burla de Valeria.' },
                { key: 'b', text: 'Planteamiento: Valeria está sola porque Diego se burló de ella. Nudo: Diego vence su miedo, se acerca a pedirle perdón y escucha sus historias. Desenlace: Se reconcilian y entran juntos al salón.' },
                { key: 'c', text: 'Planteamiento: El abuelo cuenta leyendas. Nudo: Hace mucho frío en diciembre. Desenlace: Valeria regresa a la sierra.' },
                { key: 'd', text: 'Planteamiento: Todos juegan con pelotas de goma. Nudo: Valeria pierde su lugar. Desenlace: Diego se queda solo en el banco.' }
              ],
              correct: 'b',
              explanation: 'Un buen resumen respeta el orden lógico de la narración: inicio del conflicto (planteamiento), punto clave de disculpa y diálogo (nudo) y resolución amistosa (desenlace).',
              suggestedAnswer: 'Planteamiento: Valeria, alumna nueva de la sierra, se sienta sola en el patio tras sufrir la burla de Diego por su forma de hablar. Nudo: Arrepentido, Diego reúne valor para acercarse, le pide disculpas y la escucha hablar de su pueblo con atención. Desenlace: Ambos hacen las paces y caminan juntos hacia el salón mientras la mañana se siente alegre.'
            },
            {
              id: 14,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Escucha activa y sana convivencia',
              text: '14. El texto dice que Diego “descubrió que escuchar también era una forma de pedir perdón”. ¿Por qué escuchar con atención ayuda a la sana convivencia en el salón?',
              options: [
                { key: 'a', text: 'Porque así nadie habla durante las clases y no hay ruido.' },
                { key: 'b', text: 'Porque demuestra respeto, interés genuino y empatía hacia lo que sienten y viven nuestros compañeros.' },
                { key: 'c', text: 'Porque permite descubrir los defectos de los demás más rápido.' },
                { key: 'd', text: 'Porque evita tener que pedir disculpas cuando cometemos un error.' }
              ],
              correct: 'b',
              explanation: 'Escuchar sin interrumpir ni burlarse valida a la otra persona, genera empatía y resuelve malentendidos de forma pacífica.',
              suggestedAnswer: 'Escuchar con atención ayuda a la sana convivencia porque demuestra respeto y empatía hacia los compañeros. Cuando escuchamos sin interrumpir ni juzgar, la otra persona se siente valorada y comprendida, lo que reduce los conflictos y fortalece la amistad en el grupo.'
            },
            {
              id: 15,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Redacción de comentario crítico literario',
              text: '15. ¿Qué opción cumple con TODOS los elementos de un buen comentario crítico sobre el cuento (opinión, recurso estético y argumento)?',
              options: [
                { key: 'a', text: 'El cuento es corto y trata de dos niños en una secundaria.' },
                { key: 'b', text: 'No me gustó mucho porque hacía frío en diciembre y hablaron de la sierra.' },
                { key: 'c', text: 'Me pareció un cuento valioso porque muestra que pedir perdón repara la convivencia; me gustó la hipérbole "su silencio pesaba mil toneladas", pues logra que el lector sienta la tristeza de Valeria y reflexione sobre el daño de las burlas.' },
                { key: 'd', text: 'El texto usa muchas palabras difíciles y tiene diálogos con guiones largos.' }
              ],
              correct: 'c',
              explanation: 'Un comentario crítico completo incluye valoración personal ("Me pareció un cuento valioso"), cita un recurso estético ("hipérbole") y da una razón que sustenta la postura.',
              suggestedAnswer: '“El banco del patio” me pareció un cuento muy emotivo y necesario porque enseña la importancia de la empatía y de saber pedir disculpas. Me gustó mucho la hipérbole “su silencio pesaba mil toneladas”, ya que permite imaginar lo doloroso que es sentirse rechazado. Recomiendo su lectura porque invita a respetar la forma de hablar y el origen de cada compañero.'
            }
          ]
        },
        {
          id: 'hist2',
          name: 'Historia 2° Año',
          icon: '🏛️',
          grade: '2° de Secundaria',
          title: 'Guía de Historia 2° — "De la Reforma al Porfiriato"',
          summary: 'Guerra de Reforma, Leyes de Reforma, Intervención Francesa, Batalla del 5 de mayo, República Restaurada y Porfiriato.',
          ready: true,
          readingTitle: '“De la Reforma al Porfiriato: la nación en disputa”',
          readingParagraphs: [
            'En 1857, los liberales promulgaron una nueva Constitución que reconocía derechos y libertades y limitaba el poder de la Iglesia y del ejército. Los conservadores, defensores del orden tradicional, la rechazaron y, con el Plan de Tacubaya, desconocieron la Carta Magna. Así comenzó la Guerra de Reforma o de Tres Años (1858-1861), durante la cual existieron dos gobiernos al mismo tiempo: el de Benito Juárez, instalado en Veracruz, y el conservador, en la capital. Desde Veracruz, los liberales expidieron las Leyes de Reforma, que separaron a la Iglesia del Estado.',
            'Ambos bandos buscaron apoyo extranjero: los liberales firmaron el Tratado McLane-Ocampo con Estados Unidos y los conservadores, el Tratado Mon-Almonte con España. Al terminar la guerra, el país estaba en bancarrota y Juárez suspendió el pago de la deuda externa. Entonces Gran Bretaña, Francia y España firmaron la Convención de Londres, formaron la Alianza Tripartita y enviaron tropas a Veracruz. Cuando quedó claro que Francia pretendía intervenir en el gobierno de México, británicos y españoles se retiraron tras los Tratados de La Soledad. Los franceses avanzaron, pero fueron derrotados en Puebla el 5 de mayo de 1862.',
            'Francia regresó con más soldados y, en 1864, impuso a Maximiliano de Habsburgo como emperador. Mientras tanto, la “República itinerante” de Juárez siguió gobernando de un lugar a otro, apoyada por la resistencia popular y de los pueblos originarios. En 1867 Maximiliano fue fusilado en el Cerro de las Campanas y la República triunfó.',
            'Comenzó entonces la República Restaurada, con los gobiernos de Juárez y de Sebastián Lerdo de Tejada. Porfirio Díaz, héroe militar de la guerra contra el Imperio, se levantó contra la reelección de Juárez con el Plan de la Noria y contra la de Lerdo con el Plan de Tuxtepec, y llegó a la presidencia en 1876. Con el lema “Orden y progreso”, su gobierno impulsó los ferrocarriles y la inversión extranjera, pero también limitó la libertad de prensa, reprimió a la oposición y permitió que la tierra se concentrara en pocas manos.'
          ],
          tipsForTen: [
            'Memoriza la línea cronológica clave: 1857 (Constitución) → 1858-1861 (Guerra de Reforma) → 1862 (Batalla de Puebla) → 1864-1867 (Segundo Imperio de Maximiliano) → 1867 (República Restaurada) → 1876 (Porfirio Díaz llega al poder).',
            'No confundas los tratados: McLane-Ocampo fue de los liberales con Estados Unidos; Mon-Almonte fue de los conservadores con España.',
            'Distingue los planes de Díaz: Plan de la Noria (contra Juárez) y Plan de Tuxtepec (contra Lerdo de Tejada, con el que sí llegó a la presidencia).',
            'Al comparar el Porfiriato, recuerda siempre sus dos caras: modernización económica (ferrocarriles, inversión extranjera) frente a desigualdad social y falta de libertades políticas.',
            'Cuando el examen pida una hipótesis histórica, asegúrate de que tenga tres partes claras: premisa (situación), causa o interés (por qué actuaron así) y consecuencia.'
          ],
          questions: [
            {
              id: 1,
              section: 'I. Opción Múltiple',
              topic: 'Guerra de Reforma (1858-1861)',
              text: '1. ¿Qué caracterizó a la Guerra de Reforma (1858-1861)?',
              options: [
                { key: 'a', text: 'Solo existió un gobierno, el de Benito Juárez, en todo el país.' },
                { key: 'b', text: 'Hubo dos gobiernos al mismo tiempo: el liberal en Veracruz y el conservador en la capital.' },
                { key: 'c', text: 'Fue una guerra entre México y Francia por el pago de la deuda.' },
                { key: 'd', text: 'Fue un conflicto entre México y Estados Unidos por el territorio.' }
              ],
              correct: 'b',
              explanation: 'Durante la Guerra de Tres Años México quedó dividido entre dos gobiernos paralelos: el liberal encabezado por Benito Juárez desde Veracruz y el conservador en la Ciudad de México.'
            },
            {
              id: 2,
              section: 'I. Opción Múltiple',
              topic: 'Tratados McLane-Ocampo y Mon-Almonte',
              text: '2. ¿Qué enunciado distingue correctamente los tratados McLane-Ocampo y Mon-Almonte?',
              options: [
                { key: 'a', text: 'Ambos fueron firmados por los liberales con Estados Unidos.' },
                { key: 'b', text: 'El McLane-Ocampo lo firmaron los conservadores con España y el Mon-Almonte los liberales con Estados Unidos.' },
                { key: 'c', text: 'El McLane-Ocampo lo firmaron los liberales con Estados Unidos y el Mon-Almonte los conservadores con España.' },
                { key: 'd', text: 'Ambos fueron firmados por Maximiliano con Francia.' }
              ],
              correct: 'c',
              explanation: 'Los liberales negociaron el Tratado McLane-Ocampo con EE. UU. y los conservadores firmaron el Tratado Mon-Almonte con España para buscar respaldo internacional.'
            },
            {
              id: 3,
              section: 'I. Opción Múltiple',
              topic: 'Convención de Londres y Alianza Tripartita',
              text: '3. ¿Qué hecho llevó a Gran Bretaña, Francia y España a firmar la Convención de Londres?',
              options: [
                { key: 'a', text: 'La suspensión del pago de la deuda externa decretada por Juárez.' },
                { key: 'b', text: 'El fusilamiento de Maximiliano en el Cerro de las Campanas.' },
                { key: 'c', text: 'La promulgación de la Constitución de 1857.' },
                { key: 'd', text: 'El triunfo mexicano en la Batalla del 5 de mayo.' }
              ],
              correct: 'a',
              explanation: 'Tras la guerra el país quedó en bancarrota y Juárez decretó la suspensión temporal del pago de la deuda externa, lo que motivó la intervención de esas tres potencias.'
            },
            {
              id: 4,
              section: 'I. Opción Múltiple',
              topic: 'Batalla del 5 de mayo de 1862',
              text: '4. ¿Qué ocurrió el 5 de mayo de 1862?',
              options: [
                { key: 'a', text: 'Maximiliano de Habsburgo fue proclamado emperador de México.' },
                { key: 'b', text: 'Francia ocupó definitivamente la capital del país.' },
                { key: 'c', text: 'Se firmó la Alianza Tripartita en Londres.' },
                { key: 'd', text: 'El ejército mexicano derrotó a las fuerzas francesas en Puebla, aunque la guerra continuó.' }
              ],
              correct: 'd',
              explanation: 'El 5 de mayo de 1862 el ejército mexicano venció a los franceses en Puebla, frenando su avance temporalmente, aunque Francia envió refuerzos después.'
            },
            {
              id: 5,
              section: 'I. Opción Múltiple',
              topic: 'Contradicción política de Porfirio Díaz',
              text: '5. ¿Qué contradicción presenta la trayectoria política de Porfirio Díaz?',
              options: [
                { key: 'a', text: 'Siempre defendió la reelección de Benito Juárez.' },
                { key: 'b', text: 'Nunca participó en movimientos armados.' },
                { key: 'c', text: 'Llegó al poder con el Plan de Tuxtepec contra la reelección y después gobernó por más de tres décadas mediante reelecciones.' },
                { key: 'd', text: 'Gobernó solo cuatro años y se retiró de la vida política.' }
              ],
              correct: 'c',
              explanation: 'Díaz criticó la reelección de Juárez y Lerdo de Tejada para llegar a la presidencia bajo la bandera de "no reelección", pero terminó reeligiéndose por más de 30 años.'
            },
            {
              id: 6,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Convención de Londres',
              text: '6. ¿Qué concepto corresponde a: “Acuerdo firmado en 1861 por Gran Bretaña, Francia y España para exigir a México el pago de su deuda; dio origen a la Alianza Tripartita”?',
              options: [
                { key: 'a', text: 'Plan de Tuxtepec' },
                { key: 'b', text: 'Leyes de Reforma' },
                { key: 'c', text: 'Plan de Tacubaya' },
                { key: 'd', text: 'Cerro de las Campanas' },
                { key: 'e', text: 'Convención de Londres' }
              ],
              correct: 'e',
              explanation: 'La Convención de Londres (1861) unió a Gran Bretaña, Francia y España en la Alianza Tripartita para cobrar la deuda mexicana.'
            },
            {
              id: 7,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Plan de Tacubaya',
              text: '7. ¿Qué concepto corresponde a: “Plan que desconoció la Constitución de 1857 y detonó la Guerra de Reforma”?',
              options: [
                { key: 'a', text: 'Plan de Tuxtepec' },
                { key: 'b', text: 'Leyes de Reforma' },
                { key: 'c', text: 'Plan de Tacubaya' },
                { key: 'd', text: 'Cerro de las Campanas' },
                { key: 'e', text: 'Convención de Londres' }
              ],
              correct: 'c',
              explanation: 'El Plan de Tacubaya fue proclamado por los conservadores para anular la Constitución liberal de 1857, iniciando la Guerra de Reforma.'
            },
            {
              id: 8,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Plan de Tuxtepec',
              text: '8. ¿Qué concepto corresponde a: “Plan encabezado por Porfirio Díaz contra la reelección de Lerdo de Tejada, que lo llevó a la presidencia en 1876”?',
              options: [
                { key: 'a', text: 'Plan de Tuxtepec' },
                { key: 'b', text: 'Leyes de Reforma' },
                { key: 'c', text: 'Plan de Tacubaya' },
                { key: 'd', text: 'Cerro de las Campanas' },
                { key: 'e', text: 'Convención de Londres' }
              ],
              correct: 'a',
              explanation: 'Con el Plan de Tuxtepec (1876), Porfirio Díaz se levantó contra la reelección de Sebastián Lerdo de Tejada y obtuvo el poder.'
            },
            {
              id: 9,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Leyes de Reforma',
              text: '9. ¿Qué concepto corresponde a: “Conjunto de leyes liberales que separaron a la Iglesia del Estado y nacionalizaron los bienes del clero”?',
              options: [
                { key: 'a', text: 'Plan de Tuxtepec' },
                { key: 'b', text: 'Leyes de Reforma' },
                { key: 'c', text: 'Plan de Tacubaya' },
                { key: 'd', text: 'Cerro de las Campanas' },
                { key: 'e', text: 'Convención de Londres' }
              ],
              correct: 'b',
              explanation: 'Las Leyes de Reforma, expedidas por Juárez en Veracruz, establecieron el Estado laico y la separación entre la Iglesia y el gobierno.'
            },
            {
              id: 10,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Cerro de las Campanas',
              text: '10. ¿Qué concepto corresponde a: “Sitio de Querétaro donde fue fusilado Maximiliano en 1867, símbolo del triunfo de la República”?',
              options: [
                { key: 'a', text: 'Plan de Tuxtepec' },
                { key: 'b', text: 'Leyes de Reforma' },
                { key: 'c', text: 'Plan de Tacubaya' },
                { key: 'd', text: 'Cerro de las Campanas' },
                { key: 'e', text: 'Convención de Londres' }
              ],
              correct: 'd',
              explanation: 'En 1867 Maximiliano de Habsburgo fue fusilado en el Cerro de las Campanas (Querétaro), marcando el fin del Segundo Imperio y la restauración de la República.'
            },
            {
              id: 11,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Apoyo extranjero y riesgo para la soberanía',
              text: '11. ¿Por qué liberales y conservadores buscaron apoyo extranjero en la Guerra de Reforma y qué riesgo representó para la soberanía de México?',
              options: [
                { key: 'a', text: 'Porque querían aprender idiomas europeos y el riesgo fue olvidar el español.' },
                { key: 'b', text: 'Porque necesitaban dinero, armas y reconocimiento para vencer a su rival, poniendo en riesgo la independencia y el territorio del país ante potencias extranjeras.' },
                { key: 'c', text: 'Porque México no tenía población suficiente para trabajar en el campo.' },
                { key: 'd', text: 'Porque querían ceder voluntariamente la presidencia a España y Estados Unidos.' }
              ],
              correct: 'b',
              explanation: 'Al pedir ayuda económica y militar a potencias externas mediante tratados, ambos bandos comprometieron la autonomía nacional y abrieron la puerta a intervenciones.',
              suggestedAnswer: 'Ambos bandos buscaron apoyo extranjero porque necesitaban recursos económicos, armamento y respaldo político para derrotar a su oponente. Esto representó un grave riesgo para la soberanía de México, ya que comprometía el territorio y las decisiones internas del país frente a intereses de potencias como Estados Unidos y Europa.'
            },
            {
              id: 12,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Cronología de 1857 a 1867',
              text: '12. ¿Cuál línea del tiempo ordena correctamente 5 acontecimientos entre 1857 y 1867?',
              options: [
                { key: 'a', text: '1857: Batalla de Puebla → 1858: Fusilamiento de Maximiliano → 1862: Constitución → 1864: Guerra de Reforma → 1867: Convención de Londres.' },
                { key: 'b', text: '1857: Constitución liberal → 1858: Inicio de la Guerra de Reforma → 1862: Batalla del 5 de mayo en Puebla → 1864: Llegada de Maximiliano como emperador → 1867: Fusilamiento de Maximiliano y triunfo de la República.' },
                { key: 'c', text: '1857: Plan de Tuxtepec → 1861: Porfiriato → 1862: Leyes de Reforma → 1865: Plan de Tacubaya → 1867: Alianza Tripartita.' },
                { key: 'd', text: '1857: Tratados de La Soledad → 1859: Imperio de Maximiliano → 1862: Plan de la Noria → 1866: Constitución → 1867: Inicio de la Reforma.' }
              ],
              correct: 'b',
              explanation: 'La secuencia histórica exacta va de la Constitución (1857) y Guerra de Reforma (1858), pasando por la Batalla de Puebla (1862) y el Imperio (1864), hasta el triunfo republicano en 1867.',
              suggestedAnswer: '• 1857: Promulgación de la Constitución liberal que reconoció derechos y limitó privilegios. • 1858: Inicia la Guerra de Reforma tras el Plan de Tacubaya. • 1862 (5 de mayo): El ejército mexicano derrota a Francia en la Batalla de Puebla. • 1864: Francia impone a Maximiliano de Habsburgo como emperador. • 1867: Maximiliano es fusilado en el Cerro de las Campanas y triunfa la República.'
            },
            {
              id: 13,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Desarrollo económico vs. desigualdad en el Porfiriato',
              text: '13. Al comparar el desarrollo económico y social del Porfiriato, ¿qué relación existió entre modernización y desigualdad?',
              options: [
                { key: 'a', text: 'La modernización benefició por igual a campesinos, obreros y empresarios.' },
                { key: 'b', text: 'El impulso a los ferrocarriles e inversión extranjera modernizó la economía, pero se logró concentrando tierras en pocas manos y reprimiendo derechos sociales.' },
                { key: 'c', text: 'No hubo crecimiento económico ni ferrocarriles porque el gobierno prohibió la inversión.' },
                { key: 'd', text: 'La desigualdad desapareció gracias al reparto de tierras a todos los pueblos indígenas.' }
              ],
              correct: 'b',
              explanation: 'El progreso material del Porfiriato (ferrocarriles, inversión) estuvo acompañado de despojo de tierras, bajos salarios y falta de libertades para la mayoría de la población.',
              suggestedAnswer: 'Durante el Porfiriato hubo modernización económica mediante la construcción de ferrocarriles y la llegada de inversión extranjera; sin embargo, en lo social aumentó la desigualdad porque la tierra se concentró en pocas manos (grandes haciendas) y se reprimió a quienes protestaban. La relación es que el crecimiento económico benefició sobre todo a élites y extranjeros a costa del bienestar de campesinos y obreros.'
            },
            {
              id: 14,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Formulación de hipótesis histórica sobre el Porfiriato',
              text: '14. ¿Cuál opción formula una hipótesis histórica completa (premisa + causa/interés + consecuencia) sobre el trato del Porfiriato a la prensa y la oposición?',
              options: [
                { key: 'a', text: 'La prensa escribía periódicos todos los días.' },
                { key: 'b', text: 'Si el régimen porfirista necesitaba proyectar estabilidad para atraer inversión extranjera (premisa/interés), entonces limitó la libertad de prensa y reprimió a la oposición (acción), lo que provocó descontento acumulado y falta de democracia (consecuencia).' },
                { key: 'c', text: 'Porfirio Díaz gobernó muchos años y le gustaban los trenes.' },
                { key: 'd', text: 'Los opositores siempre estuvieron de acuerdo con el lema Orden y progreso.' }
              ],
              correct: 'b',
              explanation: 'Una hipótesis histórica conecta una premisa y un interés del actor histórico con una consecuencia comprobable en la sociedad.',
              suggestedAnswer: 'Si el gobierno de Porfirio Díaz buscaba mantener un control político absoluto para garantizar la estabilidad que exigían los inversionistas extranjeros (causa/interés), entonces censuró la libertad de prensa y reprimió a la oposición (premisa), lo que generó un fuerte descontento social que años después estallaría en la Revolución Mexicana (consecuencia).'
            },
            {
              id: 15,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Importancia histórica de la Batalla del 5 de mayo',
              text: '15. ¿Por qué sigue siendo importante recordar la Batalla del 5 de mayo de 1862 y la defensa de la soberanía?',
              options: [
                { key: 'a', text: 'Porque fue la única guerra que existió en el siglo XIX.' },
                { key: 'b', text: 'Porque recuerda que la unidad y defensa de la soberanía permitieron enfrentar a un ejército invasor superior, reafirmando el derecho de México a decidir su propio destino.' },
                { key: 'c', text: 'Porque ese día se promulgó la Constitución de 1857.' },
                { key: 'd', text: 'Porque terminó de inmediato con el gobierno de Benito Juárez.' }
              ],
              correct: 'b',
              explanation: 'El 5 de mayo simboliza el valor de la defensa nacional y la autodeterminación frente a intervenciones extranjeras.',
              suggestedAnswer: 'Recordar la Batalla del 5 de mayo de 1862 es fundamental porque representa la defensa de la soberanía nacional frente a una potencia extranjera como Francia. Aunque el ejército mexicano enfrentó a fuerzas consideradas superiores, la victoria en Puebla demostró que la unidad y la resistencia del pueblo podían defender el derecho de México a gobernarse libremente sin imposiciones externas.'
            }
          ]
        },
        {
          id: 'esp3',
          name: 'Español 3° Año',
          icon: '🎭',
          grade: '3° de Secundaria',
          title: 'Guía de Español 3° — "Palabras que tienden puentes"',
          summary: 'Estilos de comunicación (agresivo, pasivo, asertivo), variantes lingüísticas, diálogo intercultural, géneros literarios y figuras retóricas.',
          ready: true,
          readingTitle: '“Palabras que tienden puentes”',
          readingParagraphs: [
            'Aquel lunes, el salón de tercero B era una olla de presión a punto de estallar. La maestra de Español había pedido formar equipos para escribir una antología con textos sobre la convivencia en la secundaria, pero nadie quería trabajar con Ismael, un compañero recién llegado de Oaxaca.',
            '—Ese chavo habla bien raro —murmuró Brayan, y varios soltaron la risa.',
            'Camila, que estaba sentada junto a Ismael, sintió que la sangre le hervía. Su enojo era un volcán a punto de estallar.',
            '—¡Eres un tonto, ya cállate! —le gritó a Brayan, y el salón quedó en un silencio tan pesado que hasta el pizarrón pareció contener la respiración.',
            'Ismael se puso de pie con calma.',
            '—Me incomoda que se rían de mi forma de hablar —dijo—. Allá en mi pueblo a los niños les decimos chamacos y aquí les dicen morros. No es raro, es distinto. Les pido que me escuchen sin burlarse.',
            'Brayan bajó la mirada. Sintió que habían pasado mil años desde su burla, pero por fin dijo “perdón”. Camila también reconoció que gritar no había ayudado a nadie.',
            'Entonces la maestra propuso que cada quien aportara desde su talento: Ismael escribiría un poema sobre su pueblo; Brayan, un cuento sobre un niño que aprende a escuchar; y Camila, un guion de teatro con diálogos para presentarlo en el recital literario de El Cercado, en Santiago.',
            'Al terminar la clase, las palabras que antes habían sido piedras se convirtieron en puentes.'
          ],
          tipsForTen: [
            'Domina los 3 estilos de comunicación: Pasivo (calla y evita defenderse), Agresivo (grita, insulta o descalifica como Camila al principio) y Asertivo (dice lo que siente con calma, claridad y respeto como Ismael).',
            'Recuerda que las palabras regionales ("chamacos" vs "morros") NO son errores gramaticales: son variantes lingüísticas que enriquecen el español.',
            'Diferencia los 3 grandes géneros literarios: Narrativo (cuenta una historia como el cuento), Lírico (expresa emociones en verso como el poema) y Dramático (hecho para representarse con diálogos y acotaciones como el guion teatral).',
            'Para reescribir una frase agresiva en asertiva, usa la fórmula: "Me siento [emoción] cuando [situación], por favor [petición respetuosa]".',
            'Al identificar figuras retóricas, explica también qué efecto producen en el lector (por ejemplo, exagerar la tensión o visualizar mejor una emoción).'
          ],
          questions: [
            {
              id: 1,
              section: 'I. Opción Múltiple',
              topic: 'Estilos de comunicación: Agresivo',
              text: '1. ¿Qué estilo de comunicación utilizó Camila al responderle a Brayan?',
              options: [
                { key: 'a', text: 'Pasivo, porque evitó expresar lo que sentía.' },
                { key: 'b', text: 'Agresivo, porque gritó y descalificó a su compañero.' },
                { key: 'c', text: 'Asertivo, porque expresó su opinión con respeto.' },
                { key: 'd', text: 'Intercultural, porque habló en la lengua de Ismael.' }
              ],
              correct: 'b',
              explanation: 'Aunque Camila quería defender a Ismael, gritó e insultó ("¡Eres un tonto, ya cállate!"), lo cual corresponde a una comunicación agresiva que aumenta la tensión.'
            },
            {
              id: 2,
              section: 'I. Opción Múltiple',
              topic: 'Comunicación asertiva',
              text: '2. ¿Qué característica de la comunicación asertiva se muestra en el mensaje de Ismael?',
              options: [
                { key: 'a', text: 'Evita responder para no generar un conflicto.' },
                { key: 'b', text: 'Grita para imponer su opinión sobre los demás.' },
                { key: 'c', text: 'Expresa lo que siente con claridad y respeto, sin agredir.' },
                { key: 'd', text: 'Culpa a otros de todo lo que ocurre en el salón.' }
              ],
              correct: 'c',
              explanation: 'Ismael habla con calma, explica qué le incomoda y pide respeto directamente sin insultar ni humillar a nadie: esa es la esencia de la asertividad.'
            },
            {
              id: 3,
              section: 'I. Opción Múltiple',
              topic: 'Géneros literarios: Género dramático',
              text: '3. El guion de teatro que escribiría Camila, pensado para ser representado mediante diálogos, pertenece al género:',
              options: [
                { key: 'a', text: 'Narrativo' },
                { key: 'b', text: 'Lírico' },
                { key: 'c', text: 'Dramático' },
                { key: 'd', text: 'Periodístico' }
              ],
              correct: 'c',
              explanation: 'Las obras teatrales escritas en forma de diálogos y pensadas para ponerse en escena pertenecen al género dramático.'
            },
            {
              id: 4,
              section: 'I. Opción Múltiple',
              topic: 'Figuras retóricas: Metáfora',
              text: '4. La expresión “Su enojo era un volcán a punto de estallar” es un ejemplo de:',
              options: [
                { key: 'a', text: 'Símil, porque usa el nexo “como”.' },
                { key: 'b', text: 'Hipérbole, porque exagera la cantidad de enojo.' },
                { key: 'c', text: 'Personificación, porque el volcán actúa como persona.' },
                { key: 'd', text: 'Metáfora, porque identifica el enojo con un volcán sin usar nexos.' }
              ],
              correct: 'd',
              explanation: 'Es una metáfora porque identifica directamente el enojo con un volcán ("era un volcán") sin usar nexos comparativos como "como" o "parece".'
            },
            {
              id: 5,
              section: 'I. Opción Múltiple',
              topic: 'Variantes lingüísticas',
              text: '5. Cuando Ismael explica que en su pueblo dicen “chamacos” y aquí dicen “morros”, ejemplifica:',
              options: [
                { key: 'a', text: 'Un error gramatical que debe corregirse.' },
                { key: 'b', text: 'Una variante lingüística: una misma lengua tiene formas distintas según la región.' },
                { key: 'c', text: 'Un tecnicismo propio del lenguaje científico.' },
                { key: 'd', text: 'Una figura retórica llamada personificación.' }
              ],
              correct: 'b',
              explanation: 'Las palabras varían de una región o comunidad a otra dentro del mismo idioma español; ninguna es "rara" ni incorrecta, son variantes lingüísticas.'
            },
            {
              id: 6,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Género dramático',
              text: '6. ¿Qué concepto corresponde a: “Texto escrito para ser representado, formado principalmente por diálogos y acciones de los personajes”?',
              options: [
                { key: 'a', text: 'Variante lingüística' },
                { key: 'b', text: 'Escaleta' },
                { key: 'c', text: 'Género lírico' },
                { key: 'd', text: 'Diálogo intercultural' },
                { key: 'e', text: 'Género dramático' }
              ],
              correct: 'e',
              explanation: 'El género dramático incluye guiones teatrales estructurados con parlamentos (diálogos) y acotaciones de acción.'
            },
            {
              id: 7,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Género lírico',
              text: '7. ¿Qué concepto corresponde a: “Género que expresa sentimientos y emociones, generalmente mediante versos y estrofas”?',
              options: [
                { key: 'a', text: 'Variante lingüística' },
                { key: 'b', text: 'Escaleta' },
                { key: 'c', text: 'Género lírico' },
                { key: 'd', text: 'Diálogo intercultural' },
                { key: 'e', text: 'Género dramático' }
              ],
              correct: 'c',
              explanation: 'El género lírico (poesía, canciones, caligramas) expresa la subjetividad, sentimientos y emociones del autor.'
            },
            {
              id: 8,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Escaleta',
              text: '8. ¿Qué concepto corresponde a: “Plan ordenado de apartados que sirve de guía antes de redactar un texto”?',
              options: [
                { key: 'a', text: 'Variante lingüística' },
                { key: 'b', text: 'Escaleta' },
                { key: 'c', text: 'Género lírico' },
                { key: 'd', text: 'Diálogo intercultural' },
                { key: 'e', text: 'Género dramático' }
              ],
              correct: 'b',
              explanation: 'Una escaleta es el esquema o estructura ordenada paso a paso que planea escenas o apartados antes de escribir la versión final.'
            },
            {
              id: 9,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Diálogo intercultural',
              text: '9. ¿Qué concepto corresponde a: “Intercambio respetuoso de ideas entre personas de distintas culturas para comprenderse y valorarse”?',
              options: [
                { key: 'a', text: 'Variante lingüística' },
                { key: 'b', text: 'Escaleta' },
                { key: 'c', text: 'Género lírico' },
                { key: 'd', text: 'Diálogo intercultural' },
                { key: 'e', text: 'Género dramático' }
              ],
              correct: 'd',
              explanation: 'El diálogo intercultural promueve el respeto mutuo y el aprendizaje entre personas con distintas tradiciones, acentos o culturas.'
            },
            {
              id: 10,
              section: 'II. Relación de Conceptos (Opción Múltiple)',
              topic: 'Definición de Variante lingüística',
              text: '10. ¿Qué concepto corresponde a: “Forma distinta de usar una misma lengua según la región o el grupo social”?',
              options: [
                { key: 'a', text: 'Variante lingüística' },
                { key: 'b', text: 'Escaleta' },
                { key: 'c', text: 'Género lírico' },
                { key: 'd', text: 'Diálogo intercultural' },
                { key: 'e', text: 'Género dramático' }
              ],
              correct: 'a',
              explanation: 'Cada región y grupo social usa vocabulario, expresiones o entonaciones propias dentro de la misma lengua: eso es una variante lingüística.'
            },
            {
              id: 11,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Transformar lenguaje agresivo en asertivo',
              text: '11. Camila gritó: “¡Eres un tonto, ya cállate!”. ¿Cuál opción reescribe esa frase como un mensaje ASERTIVO?',
              options: [
                { key: 'a', text: '“Eres un grosero y ojalá te saquen del salón ahora mismo.”' },
                { key: 'b', text: '(No decir nada y quedarse viendo el cuaderno con coraje).' },
                { key: 'c', text: '“Me molesta escuchar burlas sobre cómo habla Ismael; te pido que lo respetemos y escuchemos.”' },
                { key: 'd', text: '“Todos aquí son iguales y nadie sabe convivir.”' }
              ],
              correct: 'c',
              explanation: 'El mensaje asertivo expresa el sentimiento propio ("Me molesta...") sin insultar ni etiquetar al otro, y hace una petición clara y respetuosa.',
              suggestedAnswer: '“Brayan, me molesta e incomoda que te burles de la forma de hablar de Ismael; todos merecemos respeto en el salón, así que te pido por favor que escuchemos sin reírnos.”'
            },
            {
              id: 12,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Valor del diálogo intercultural',
              text: '12. ¿Por qué el diálogo intercultural enriquece a un grupo escolar, tomando en cuenta el ejemplo del cuento?',
              options: [
                { key: 'a', text: 'Porque obliga a que todos los alumnos abandonen sus costumbres para hablar igual.' },
                { key: 'b', text: 'Porque permite aprender nuevas palabras y tradiciones (como las de Oaxaca) y fomenta el respeto mutuo.' },
                { key: 'c', text: 'Porque evita que la maestra deje tareas en equipo.' },
                { key: 'd', text: 'Porque solo los alumnos nuevos tienen derecho a opinar en clase.' }
              ],
              correct: 'b',
              explanation: 'Cuando conversan con respeto, los alumnos descubren la riqueza cultural y lingüística de otros lugares, superan prejuicios y trabajan mejor juntos.',
              suggestedAnswer: 'El diálogo intercultural enriquece a un grupo porque nos permite conocer costumbres, palabras y formas de ver el mundo distintas a las nuestras, eliminando los prejuicios. En el cuento, cuando Ismael explica que en su pueblo dicen "chamacos" y aquí "morros", sus compañeros comprenden que la diversidad no es algo raro sino valioso, y logran colaborar juntos en la antología.'
            },
            {
              id: 13,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Análisis de figuras retóricas y su efecto',
              text: '13. Elige la opción que identifica correctamente una figura retórica del texto y explica qué efecto produce en la lectura:',
              options: [
                { key: 'a', text: '“Hasta el pizarrón pareció contener la respiración” es una personificación que transmite lo tenso e incómodo que quedó el silencio en el salón.' },
                { key: 'b', text: '“Habían pasado mil años” es una variante lingüística del norte del país.' },
                { key: 'c', text: '“El salón era una olla de presión” es un diálogo intercultural.' },
                { key: 'd', text: '“Ismael se puso de pie con calma” es una hipérbole exagerada.' }
              ],
              correct: 'a',
              explanation: 'Atribuir al pizarrón la acción de "contener la respiración" es una personificación que hace sentir al lector el silencio absoluto y la tensión del momento.',
              suggestedAnswer: 'Figura retórica: “hasta el pizarrón pareció contener la respiración” (Personificación). Efecto que produce: Al darle una acción humana a un objeto del aula, el lector puede sentir la enorme tensión y el silencio incómodo que se apoderó del salón después del grito de Camila.'
            },
            {
              id: 14,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Elección de género literario para convivencia escolar',
              text: '14. Si quieres resolver un conflicto de convivencia en tu escuela mediante un texto literario, ¿qué argumento justifica mejor elegir el guion teatral?',
              options: [
                { key: 'a', text: 'Porque es el único texto que no necesita personajes ni conflicto.' },
                { key: 'b', text: 'Porque los diálogos permiten representar el problema frente al grupo y mostrar ejemplos reales de comunicación asertiva para solucionarlo.' },
                { key: 'c', text: 'Porque el guion teatral solo sirve para escribir listas de compras.' },
                { key: 'd', text: 'Porque no requiere ensayar ni pensar en las emociones de los personajes.' }
              ],
              correct: 'b',
              explanation: 'El género dramático (guion teatral) pone en escena diálogos y actitudes que el público escolar puede observar e imitar para resolver conflictos.',
              suggestedAnswer: 'Elegiría el guion teatral (género dramático) porque está hecho para representarse mediante diálogos frente a otros compañeros. Al actuar una situación cotidiana de conflicto y mostrar cómo los personajes la resuelven hablando de forma asertiva, es más fácil que los alumnos reflexionen y practiquen esa solución en la vida real.'
            },
            {
              id: 15,
              section: 'III. Pregunta Abierta (Práctica)',
              isOpenQuestion: true,
              topic: 'Creación de texto breve con acuerdo de convivencia y figura retórica',
              text: '15. ¿Cuál texto breve propone un acuerdo de sana convivencia e incluye una figura retórica?',
              options: [
                { key: 'a', text: 'Reglamento: 1. Llegar temprano. 2. Traer uniforme completo. 3. Hacer la tarea.' },
                { key: 'b', text: '“En nuestro salón las palabras serán puentes de cristal: / escucharemos con respeto sin herir ni gritar, / sembrando empatía para juntos caminar / y volver cada día un hogar de amistad.”' },
                { key: 'c', text: 'Hoy tuvimos clase de Español en el salón tercero B con la maestra.' },
                { key: 'd', text: '¡Ya cállate porque nadie te pidió tu opinión en el equipo!' }
              ],
              correct: 'b',
              explanation: 'La opción B propone claramente el respeto y la escucha activa en 4 versos e incluye metáforas como "las palabras serán puentes" y "sembrando empatía".',
              suggestedAnswer: 'En nuestro salón las palabras serán puentes,\nescucharemos con respeto a todas las mentes;\nsi alguien piensa distinto no habrá burla ni herida,\nporque el respeto es la luz que ilumina nuestra vida.\n(Incluye metáforas: "las palabras serán puentes" y "el respeto es la luz").'
            }
          ]
        }
      ]
    },
    sekkan: {
      id: 'sekkan',
      theme: 'sekkan',
      logo: 'assets/logo-sekkan.png',
      name: 'Instituto Sekkan',
      shortName: 'Instituto Sekkan',
      password: 'SEKKAN',
      description: 'Área de Ciencias del maestro Kenneth. Mismo formato interactivo con Nova y la Tiendita.',
      status: 'coming_soon',
      subjects: [
        {
          id: 'bio',
          name: 'Biología',
          icon: '🧬',
          grade: 'Ciencias · Instituto Sekkan',
          title: 'Guía Interactiva de Biología',
          summary: 'Guía de examen en preparación por el maestro Kenneth. Pronto podrás contestar sus reactivos y ganar monedas para Nova.',
          ready: false
        },
        {
          id: 'fis',
          name: 'Física',
          icon: '⚡',
          grade: 'Ciencias · Instituto Sekkan',
          title: 'Guía Interactiva de Física',
          summary: 'Guía de examen en preparación por el maestro Kenneth. Pronto podrás contestar sus reactivos y ganar monedas para Nova.',
          ready: false
        },
        {
          id: 'quim',
          name: 'Química',
          icon: '⚗️',
          grade: 'Ciencias · Instituto Sekkan',
          title: 'Guía Interactiva de Química',
          summary: 'Guía de examen en preparación por el maestro Kenneth. Pronto podrás contestar sus reactivos y ganar monedas para Nova.',
          ready: false
        }
      ]
    }
  };

  window.SCHOOLS_DATA = SCHOOLS;
})();
