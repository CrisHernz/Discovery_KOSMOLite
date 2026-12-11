---
artifact_id: "ENTREVISTA-001-transcripcion"
artifact_type: "transcript"
title: "Transcripción Entrevista 1 — KOSMO (PO)"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-001"]
related_artifacts: ["ENTREVISTA-001", "GUIA-ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["KOSMO", "transcripcion", "PO", "discovery"]

source_interview_id: "ENTREVISTA-001"
interview_type: "discovery"
participant_id: "PARTICIPANTE-001"
source_file: "02-investigacion/fuentes/Transcripcion_Entrevista 1.txt"
---

# Transcripción — Entrevista 1 (PO de KOSMO)

## Metadata

| Campo | Valor |
|-------|-------|
| Entrevista | ENTREVISTA-001 |
| Participante | PARTICIPANTE-001 (PO / Creador de KOSMO) |
| Tipo | Discovery |
| Fecha | 2026-09-08 |
| Duración | ~25 minutos |
| Formato | Audio → Texto |
| Archivo fuente | `02-investigacion/fuentes/Transcripcion_Entrevista 1.txt` |

## Transcripción

**Speaker 1 (Investigador):** Bien, justamente ahorita, eh, quisiera empezar con una entrevista y, y de ahí podemos compartir pantalla para poder ver el funcionamiento del. En este caso el ciclo que tengo que sería hasta una primera como una idea de cómo crearía el prototipo con Figma Make. Y veía, me encargaría de tal vez una retroalimentación del diseño y el día de mañana poder tal vez hacer una prueba de usabilidad.

**Speaker 2 (PO):** A ver, la intención que veo es que hoy lo que deseas es hacerme una presentación o una explicación del tema que estás reformulando y también explicarme cómo está el artefacto o el producto.

**Speaker 1:** Es correcto, más que nada de ir a la ejecución de la entrevista, como para empezar el deseo.

**Speaker 2:** Porque hoy día quieres hacer una entrevista. Yeah, dale, ya listo, profe.

**Speaker 1:** Si tengo algunas preguntas aquí, ya, listo, pero para empezar, me gustaría tener claro que el profe en este caso, lo que me mencionas que vamos a trabajar de nuevo desde cero. Y en este caso usted como ser mi único usuario, entonces cree que quedar claro eso talvez o si me puede aclarar.

**Speaker 2:** A ver, dado que vas a — entiendo, esa era la primera pregunta — dado que estás reformulando el proyecto, en este caso, te entiendo que deseas que yo sea tu usuario para poder avanzar en el proyecto. No tengo problema en eso, sin embargo, también considera que, eh, por un lado voy a ser el usuario y por el otro lado también puedo ser el product owner. Si no si no no tienes problema con eso adelante.

**Speaker 1:** Ok no sí justamente eh diferenciar esos dos papeles sin embargo en este momento sería el papel de usuario entonces.

**Speaker 2:** De acuerdo, okay. Listo, profe.

### Sección B — Visión del proyecto

**Speaker 1:** Listo, para comenzar, pues, me gustaría que me cuente un poco sobre usted, eh, ¿a qué se dedica.

**Speaker 2:** Yeah, totalmente. Entonces, eh, bajo mis actividades están actividades de docencia, actividades de investigación, actividades de gestión. Entonces, cuando son actividades de docencia, básicamente me dedico a dar clases. Bajo las actividades de investigación, ahí el tema de investigación, proyectos de investigación, sería inteligencia artificial en entornos adaptativos, ahí es donde estamos viendo la parte de Spec-driven Development. Estamos haciendo un poco de RUG y algunas otras cuestiones. En la parte de gestiones básicamente lo que sería entre diseños de mallas curriculares, entre otras cosas.

**Speaker 1:** Gracias, ahora mi siguiente pregunta es, en este caso, al estar diseñando KOSMO, que ya lo hemos hablado antes, me gustaría preguntarle qué es tal vez tiene una idea de qué podría ser KOSMO.

**Speaker 2:** A ver, aquí creo que tendríamos que asentar la idea cuando tú me dices KOSMO, te refieres al producto que se va a desarrollar o a qué idea de producto te refieres?

**Speaker 1:** Sí, justamente la idea que se está en este momento o bueno el sistema.

**Speaker 2:** KOSMO básicamente es un enfoque que viene de las plataformas low-code donde a partir del lenguaje natural, nosotros podemos generar un producto software funcional. Para poder hacer esa adaptación de plataformas low-code de lenguaje natural, se decidió utilizar los marcos de Spec-driven Development. Para poder generar a partir de especificaciones las tareas, los planes y básicamente el código que se desea construir para que funcione el producto software. Entonces, KOSMO básicamente es una plataforma low-code apalancada por Spec-driven Development para poder generar a partir del lenguaje natural o requisitos escritos en lenguaje natural un producto software.

**Speaker 1:** Ok, en ese caso, teniendo esta idea un poco más clara, pero aquí, ¿para quién estaría dirigida? ¿Quiénes son las personas que usarían esta herramienta?

**Speaker 2:** Las plataformas low-code están orientadas hacia Citizen Developers, es decir, a personas que conocen el negocio, pero tienen poco conocimiento sobre tecnología. Nosotros partimos de la idea de low-code y también tomamos el marco de los frameworks de Spec-driven Development. Spec-driven Development me va orientando a estos Citizen Developers a través de los niveles de requisitos para que él vaya aceptando o vaya actualizando esas necesidades en lenguaje natural y lo que estamos haciendo es democratizando el producto software para que no únicamente personal técnico pueda utilizarlo, sino en particular gente de negocio, entonces está orientado más a gente de negocio.

**Speaker 1:** Me quedó más claro y cuando hablamos de KOSMO, ¿cómo se imagina que alguien usaría la aplicación? ¿Cómo le gustaría que fuera la experiencia?

**Speaker 2:** La experiencia del usuario, básicamente es que el usuario pueda definir un overview del producto. Basado en ese overview o de ideas del negocio a muy alto nivel que luego pueda pasar a un nivel de interacción usuario-máquina o requisitos de usuario. A partir de esos requisitos de usuario que él pueda generar especificaciones de software y cualquier artefacto técnico que pueda ser útil previa a la construcción del producto software. Esos artefactos útiles son para comprender de mejor manera el producto software. Entonces nosotros navegaríamos aproximadamente en tres niveles: el nivel de requisitos de negocio, requisitos de usuario y requisitos de software. Obviamente que haciendo matices para que puedan ser entendidos por los citizen developers.

### Sección C — Experiencia del PO como citizen developer

**Speaker 1:** Muchas gracias por aclarar ese punto. Ahora, ¿por qué se decidió hacer KOSMO? ¿Qué motivó a conseguir esta idea?

**Speaker 2:** KOSMO básicamente viene de una necesidad de un proyecto de investigación en donde se propone hacer low-code inteligente. Y al momento de decirlo, código inteligente es unir plataformas low-code con inteligencia artificial. Y uno de los objetivos de este proyecto de investigación era generar producto software a partir del lenguaje natural. Entonces ahí esa es la razón por la que se decidió construir KOSMO.

**Speaker 1:** Okay, muchas gracias. Y bueno, en este caso un poco más en cuanto a experiencia personal, ¿alguna vez ha intentado crear algo digital por su cuenta, una aplicación, una página web, automatización?

**Speaker 2:** Sí, sí, he desarrollado aplicaciones empresariales tanto para empresas públicas como para empresas privadas. Se ha hecho aproximaciones de herramientas para ideas de desarrollo, se ha hecho también aproximaciones de herramientas con inteligencia artificial, tanto en el proceso de desarrollo de software como en el producto software. He tenido también, a ver, no únicamente el rol de desarrollador, sino también el rol de gestor, es decir, liderar los proyectos. Entonces ese es el background por el momento.

**Speaker 1:** Ok, ¿y qué herramientas normalmente ocupaba o ocupa?

**Speaker 2:** Es muy ambigua la pregunta, dame más contexto.

**Speaker 1:** ¿Qué herramientas en este caso como para crear dentro de la creación o de la gestión de proyectos normalmente de desarrollo?

**Speaker 2:** Para la creación de sistemas se ha utilizado desde desarrollo como Eclipse, como NetBeans, como JDeveloper, como IntelliJ IDEA, como Xcode, el mismo Eclipse. Y otro que se me va el nombre... Apex. Y también esas son entornos de desarrollo. Ahora, herramientas RAD como WinDev, herramientas de generación de código como Enonic, herramientas de modelado Enterprise Architect entre otras. Para la parte de inteligencia artificial, lo que se utilizan son modelos como de la empresa Anthropic: GPT-5, Claude, Gemini con sus respectivos modelos. Particularmente en el IDE de desarrollo Visual Studio Code. Un poco el nombre y también diferentes tipos de herramientas, esas son las que se me vienen ahorita a la mente.

**Speaker 1:** Ok, muchas gracias y bueno, en cuanto a la creación cuando surge una idea o algo para algo digital, para algo nuevo, ¿cómo pasa esa idea a algo más concreto?

**Speaker 2:** La idea básicamente, cuando nosotros tenemos una idea, hay que visionarla. Y ese visionamiento hay enfoques prescriptivos y enfoques adaptativos, entonces me estoy centrando en enfoques adaptativos mediante product management o gestión de productos ágiles. Hay diferentes enfoques. Puedo ocupar, por ejemplo, desde el DESIRE hasta... bueno, se me va el nombre de, solo me acuerdo la fórmula. Pero la idea es que para pasar de una idea hacia un producto o hacia una propuesta de producto, tú tienes que ir primero haciendo el visionamiento, haciendo el benchmarking, creando los perfiles persona, el framework que con el que más estarías familiarizado podría ser el DESIRE. Pero también hay otros más que no se me vienen ahorita a la mente el nombre exacto, aunque no lo he ocupado hace tiempos. Eso básicamente, se ha hecho gestión de producto ágil más que gestión de proyectos.

**Speaker 1:** Okay, gracias. Y en este caso, al momento de llevar estos proyectos a hacerlo realidad, ¿qué es lo más difícil en el camino?

**Speaker 2:** Lo más difícil, lo más difícil es poder entender las necesidades del cliente. ¿Por qué? Porque el cliente únicamente va a comprender su necesidad cuando vea el producto funcionando. O inclusive cuando esté funcionando no va a satisfacer esas necesidades. Entonces ahí es cuando se hace todo un estudio, todo un benchmarking para poder primero visualizar el producto y luego ir con el cliente tratando de capturar esas necesidades.

**Speaker 1:** Ok, entonces sería como la parte del descubrimiento donde se lleva como un poco más de atasco.

**Speaker 2:** Bueno, el reto más difícil no tanto es el descubrimiento o el famoso inception, el reto es una vez que se le da una dirección y un alcance al producto, es tratar de ir comprendiendo todas las necesidades que deben ser construidas en ese producto software. Entonces, la visión si bien es complicada, pero básicamente es una ideación de lo que se espera del producto, pero esa ideación o esa visualización del producto puede ir cambiando a medida que el producto se va construyendo. Entonces, más complejo es entender las necesidades reales que proponer una visión.

### Sección D — Expectativas sobre KOSMO

**Speaker 1:** Listo, en este caso pasamos a un tema de prototipado. ¿Alguna vez y me imagino que sí, se ha ocupado qué herramientas o plataformas se han usado para crear o prototipar algo digital? ¿Y cómo le fue con esa decisión?

**Speaker 2:** Se me va el nombre de eso te hablo desde el 2014 más o menos, que es la última vez que hice prototipado. Era una herramienta de Microsoft. Esa herramienta me creaba prototipos en formato HTML de acuerdo a mis necesidades. Deja ver si es que le encuentro... Creo que se llamaba, no me acuerdo, pero tenía un nombre particular. Bueno, no, ahorita obviamente va a salir por wire-ups y todas esas partes, pero... No recuerdo honestamente, es una herramienta antigua que se utilizaba desde el 2005 hasta el 2014, que fue la última vez que obtuve. Creo que se llamaba Axure, básicamente es A-X-U-R-E, pero ya no creo que esté en el mercado. Y últimamente lo que he tratado de prototipar, pero con inteligencia artificial con plugins es Figma.

**Speaker 1:** Ok, y comparando estas dos herramientas, creo que, bueno, actualmente usamos inteligencia artificial, me parece que en la otra herramienta como tal no venía incorporado como tal un área generativa que colabore en esta creación, era manual.

**Speaker 2:** Cuál es mejor ahorita? Básicamente vendría a ser mejor Figma porque puedes hacer basado en componentes y puedes también utilizar capas. Entonces es otro tipo de enfoque de hacer desde los mockups, los wireframes, prototipos de alto y bajo nivel. que en aquella época te hablo del 2006, 2008 más o menos, los prototipos eran más para comprender las necesidades del cliente que para prototipar una visión del producto. O sea, el product management como tal es algo nuevo, no es algo que existió siempre. Es algo que despegó a partir del 2018, 2020 más o menos.

**Speaker 1:** Ok, ya me queda un poco más claro y en este caso, yéndonos un poco más por el producto KOSMO. ¿Qué esperaría que hiciera por usted completamente?

**Speaker 2:** Lo que esperaría es que tal y como está la necesidad del proyecto de investigación, que a partir de lenguaje natural, bajo cierta estructura que nosotros le demos, pueda comenzar a generar el producto software. Sí, es como que nosotros vamos a unir varias herramientas en una sola plataforma y esa plataforma la llamamos low-code. Entonces podemos unir ese Spec-driven Development con OpenCode, por ejemplo. Podemos poner este kit con OpenCode o con cualquiera de una plataforma low-code, básicamente es una amalgama de varias herramientas. Y estas herramientas tienen que estar encadenadas de tal manera para que a partir del lenguaje natural yo pueda construir un producto software.

**Speaker 1:** Okay, gracias, ahí me quedo un poco más claro y en este caso la interacción con KOSMO para la obtención de información y cómo preferiría que le haga preguntas o cuál sería la interacción deseada.

**Speaker 2:** La interacción deseada, a ver. La interacción es que yo le proponga una idea y él comience a llenarme de información. Pero si es que la información que yo le doy es ambigua, me haga preguntas. Y basado en mis respuestas, comience a llenar toda la información que está generando. Entonces aquí nosotros tenemos que tener cuidado en el alcance y en las alucinaciones. Básicamente, ahí ya no hablaríamos tanto de ideación de productos, sino hablaríamos de cosas como guardrails para los agentes de inteligencia artificial, para darles un límite. Entonces, básicamente es eso, o sea, es la parte de KOSMO que, como le veo.

**Speaker 1:** Ok, y por ejemplo, en este caso, al momento de que le dé información, ¿cómo se presentaría esa información? ¿Sería todo en un apartado, una sola vez o varias preguntas?

**Speaker 2:** Las preguntas son declaratorias cuando el agente de inteligencia artificial no entiende el contexto. O cuando el contexto es muy ambiguo. Si es que hay suficiente información el agente ya puede generar el siguiente paso de información. Entonces nosotros debemos partir siempre de un nombre de proyecto y de una idea de producto y a partir de esa idea, si es que esa idea está completa, vamos a pasar al brief o vamos a pasar a la parte de lo que vendría a ser como la parte de negocio en lo más abstracto dentro del producto. Y luego, si es que a nosotros nos hacen falta alguna aclaración sobre el contenido, podríamos hacer un chat sobre ese contenido con la inteligencia artificial. Si es que ya está la información a partir del brief yo puedo generar un nuevo tipo de información bajando el nivel de abstracción. Igualmente, serían usuarios o sea, interacciones de usuario o requisitos de usuario, y el siguiente nivel básicamente sería la parte de las especificaciones de software. Toda esa información tiene que ser secuencial. Pero a medida que yo voy generando esa información, si es que la inteligencia artificial no comprende algo, puede preguntarme. O inclusive yo puedo agregar ciertas capacidades para que puedan clarificar el requisito que yo necesito o analizar la parte semántica o la parte de coherencia entre los niveles de requisitos.

**Speaker 1:** Ok, muchas gracias. Y en el caso de que KOSMO en este caso como herramienta muestre una interpretación equivocada de su idea, ¿cómo preferiría corregirla?

**Speaker 2:** Básicamente, si es que me da una información errónea, lo que podría es interactuar con la inteligencia artificial y poder pedir una explicación. Y a partir de esa explicación, solicitar un cambio.

**Speaker 1:** Okay, no, queda más claro. En este caso, bueno, como objetivo de KOSMO me había mencionado que es crear software. Entonces, ¿qué resultado necesitaría obtener de KOSMO para sentir que fue útil?

**Speaker 2:** El resultado es un producto funcional. Un producto software funcionando.

### Sección E — Lenguaje y carga cognitiva

**Speaker 1:** Next, y cuando en este caso, cuando se escucha términos técnicos sobre tecnología o desarrollo de software, le resultan confusos, tal vez.

**Speaker 2:** No, no.

**Speaker 1:** Okay.

**Speaker 2:** Creo que la entrevista que había tenido era más para comprender el perfil de su perfil, su conocimiento y el producto que queremos desarrollar en este caso.

## Cierre

La entrevista se cerró de forma natural. El PO confirmó que no le resultan confusos los términos técnicos dado su background como docente e investigador en tecnología.
