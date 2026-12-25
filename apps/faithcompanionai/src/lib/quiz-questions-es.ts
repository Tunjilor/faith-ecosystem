// src/lib/quiz-questions-es.ts
// Checked question bank for the Spanish Bible quiz. Unlike the English quiz,
// Spanish never asks AI for new questions: when a player has seen them all,
// the quiz repeats questions from this list.
//
// The quiz copies these rows into the Question table by itself (see
// lib/quiz-es.ts), so editing this file is all it takes to change the quiz.
//
// Row format: [question, correct answer, wrong, wrong, wrong, explanation].
// The position of the correct answer is assigned in code.
//
// Adapted from prisma/seed.ts, not translated line by line: questions whose
// options gave the answer away, that only work in English, or that depend on
// one tradition's Bible were rewritten.

type Row = readonly [string, string, string, string, string, string];

const general: readonly Row[] = [
  ["¿Cuántos libros tiene el Nuevo Testamento?", "27", "24", "39", "66", "El Nuevo Testamento tiene 27 libros, desde Mateo hasta el Apocalipsis."],
  ["¿A quién resucitó Jesús cuatro días después de su muerte?", "Lázaro", "Jairo", "Esteban", "Eutico", "Lázaro llevaba cuatro días en la tumba cuando Jesús lo llamó (Juan 11:39–44)."],
  ["¿En qué ciudad nació Jesús?", "Belén", "Nazaret", "Jerusalén", "Jericó", "Jesús nació en Belén, como lo había anunciado el profeta Miqueas (Miqueas 5:2; Lucas 2:4–7)."],
  ["¿Quién bautizó a Jesús?", "Juan el Bautista", "Pedro", "Andrés", "Felipe", "Juan el Bautista bautizó a Jesús en el río Jordán (Mateo 3:13–17)."],
  ["¿Cuál fue el primer milagro de Jesús?", "Convertir el agua en vino", "Sanar a un ciego", "Resucitar a Lázaro", "Alimentar a cinco mil personas", "Fue en una boda en Caná de Galilea (Juan 2:1–11)."],
  ["¿Cuántos apóstoles escogió Jesús?", "12", "7", "10", "70", "Jesús escogió a doce de sus discípulos y los llamó apóstoles (Lucas 6:12–16)."],
  ["¿Quién negó a Jesús tres veces antes de que cantara el gallo?", "Pedro", "Judas", "Tomás", "Juan", "Pedro negó conocer a Jesús tres veces, tal como Jesús le había dicho (Lucas 22:54–62)."],
  ["¿Cuál es el último libro de la Biblia?", "Apocalipsis", "Judas", "Hebreos", "Malaquías", "El Apocalipsis cierra el Nuevo Testamento y toda la Biblia."],
  ["¿A quién se lo tragó un gran pez?", "Jonás", "Elías", "Isaías", "Daniel", "Jonás huía para no predicar en Nínive cuando se lo tragó el pez (Jonás 1–2)."],
  ["¿Cuántos días y noches llovió durante el diluvio?", "40", "7", "20", "150", "La lluvia cayó cuarenta días y cuarenta noches (Génesis 7:12)."],
  ["¿Quién fue el primer rey de Israel?", "Saúl", "David", "Salomón", "Samuel", "El profeta Samuel ungió a Saúl como primer rey de Israel (1 Samuel 10:1)."],
  ["¿Qué salmo empieza con “Jehová es mi pastor” o “El Señor es mi pastor”?", "El Salmo 23", "El Salmo 1", "El Salmo 91", "El Salmo 119", "Es el Salmo 23, atribuido a David. En algunas Biblias católicas lleva el número 22."],
  ["¿Quién se subió a un árbol para ver pasar a Jesús?", "Zaqueo", "Mateo", "Nicodemo", "Bartimeo", "Zaqueo era de baja estatura y se subió a un sicómoro en Jericó (Lucas 19:1–4)."],
  ["¿Cuál es el primer libro de la Biblia?", "Génesis", "Éxodo", "Salmos", "Job", "El Génesis abre la Biblia con el relato de la creación."],
  ["¿Qué apóstol dijo que no creería en la resurrección sin ver las heridas de Jesús?", "Tomás", "Felipe", "Bartolomé", "Santiago", "Tomás pidió ver y tocar las heridas; ocho días después Jesús se le apareció (Juan 20:24–29)."],
  ["¿Qué día descansó Dios después de la creación?", "El séptimo", "El quinto", "El sexto", "El octavo", "Dios reposó el séptimo día y lo santificó (Génesis 2:2–3)."],
  ["¿A quién se le atribuyen más salmos?", "David", "Moisés", "Salomón", "Asaf", "De los 150 salmos, 73 llevan el nombre de David en el título."],
  ["¿En qué río fue bautizado Jesús?", "Jordán", "Nilo", "Éufrates", "Tigris", "Jesús fue de Galilea al Jordán para que Juan lo bautizara (Mateo 3:13)."],
  ["¿Quién escribió más cartas del Nuevo Testamento?", "Pablo", "Pedro", "Juan", "Santiago", "Trece cartas del Nuevo Testamento llevan el nombre de Pablo."],
  ["¿Cómo se llamaba el hijo que Abraham tuvo con Agar?", "Ismael", "Isaac", "Esaú", "Jacob", "Agar fue la madre de Ismael (Génesis 16:15). Isaac nació después, hijo de Sara."],
  ["¿Cuántos días ayunó Jesús en el desierto?", "40", "3", "7", "30", "Jesús ayunó cuarenta días y cuarenta noches, y fue tentado por el diablo (Mateo 4:1–2)."],
  ["Según Jesús, ¿cuáles son los dos mandamientos más importantes?", "Amar a Dios y amar al prójimo", "Honrar a los padres y no matar", "Guardar el sábado y dar el diezmo", "Orar siempre y ayunar", "Jesús dijo que toda la ley y los profetas dependen de estos dos mandamientos (Mateo 22:37–40)."],
  ["¿Quién entregó a Jesús por treinta piezas de plata?", "Judas Iscariote", "Tomás", "Pedro", "Bartolomé", "Judas Iscariote acordó el precio con los principales sacerdotes (Mateo 26:14–16)."],
  ["¿Dónde predicó Jesús el sermón que empieza con las bienaventuranzas, según Mateo?", "En un monte", "En el templo de Jerusalén", "En una sinagoga", "En una barca", "Por eso se le llama el Sermón del Monte (Mateo 5:1–2)."],
  ["¿Qué señal puso Dios en las nubes como pacto con Noé?", "El arcoíris", "Una estrella", "Un relámpago", "Una paloma", "El arco en las nubes es señal de que un diluvio no volverá a destruir la tierra (Génesis 9:13–15)."],
];

const women: readonly Row[] = [
  ["¿Quién fue la primera mujer, según el Génesis?", "Eva", "Sara", "Rebeca", "Raquel", "Dios formó a Eva de una costilla de Adán (Génesis 2:21–22; 3:20)."],
  ["¿Quién le dijo a su suegra: “Tu pueblo será mi pueblo, y tu Dios mi Dios”?", "Rut", "Ester", "Ana", "Orfa", "Con estas palabras, Rut decidió quedarse con Noemí (Rut 1:16)."],
  ["¿Qué mujer escondió a dos espías israelitas en Jericó?", "Rahab", "Débora", "Tamar", "Abigail", "Rahab los escondió en su azotea, bajo manojos de lino, y ella y su familia se salvaron (Josué 2 y 6)."],
  ["¿Qué mujer fue jueza y guio a Israel a la victoria?", "Débora", "Miriam", "Ester", "Hulda", "Débora era profetisa y jueza, y animó a Barac a enfrentar a Sísara (Jueces 4–5)."],
  ["¿A quién le anunció el ángel Gabriel que sería la madre de Jesús?", "María", "Marta", "Elisabet", "Ana", "Gabriel visitó a María en Nazaret (Lucas 1:26–31)."],
  ["¿Quién fue la madre de Juan el Bautista?", "Elisabet (Isabel)", "María", "Ana", "Salomé", "Elisabet, esposa de Zacarías y pariente de María, tuvo a Juan en su vejez (Lucas 1:57–60)."],
  ["¿A qué mujer se le apareció primero Jesús resucitado?", "María Magdalena", "Marta", "Juana", "Salomé", "Marcos dice que Jesús se le apareció primero a María Magdalena (Marcos 16:9; Juan 20:14–16)."],
  ["¿Quién llegó a ser reina de Persia y salvó al pueblo judío?", "Ester", "Rut", "Débora", "Vasti", "Ester arriesgó su vida al denunciar el plan de Amán ante el rey (Ester 7)."],
  ["¿Quién descubrió el secreto de la fuerza de Sansón y lo entregó a sus enemigos?", "Dalila", "Rahab", "Jezabel", "Gomer", "Dalila hizo que lo raparan mientras dormía (Jueces 16:18–19)."],
  ["¿Quién fue la madre de Isaac?", "Sara", "Agar", "Rebeca", "Lea", "Sara tuvo a Isaac en su vejez, como Dios había prometido (Génesis 21:2–3)."],
  ["¿Quién fue la madre de Jacob y Esaú?", "Rebeca", "Raquel", "Lea", "Zilpa", "Rebeca, esposa de Isaac, tuvo a los gemelos Jacob y Esaú (Génesis 25:21–26)."],
  ["¿Qué profetisa dirigió el canto de las mujeres después de cruzar el mar Rojo?", "Miriam (María), hermana de Moisés", "Débora", "Hulda", "Ana", "Tomó un pandero y las mujeres la siguieron con danzas (Éxodo 15:20–21)."],
  ["¿Quién oró con lágrimas por un hijo y tuvo a Samuel?", "Ana", "Raquel", "Lea", "Rebeca", "Ana oró en Silo y después dedicó a Samuel al servicio de Dios (1 Samuel 1)."],
  ["¿A qué profeta le preparó una habitación la mujer de Sunem?", "Eliseo", "Elías", "Natán", "Samuel", "Ella y su esposo le hicieron un cuarto, y Eliseo después resucitó a su hijo (2 Reyes 4:8–37)."],
  ["¿Qué vendedora de púrpura creyó al escuchar a Pablo en Filipos?", "Lidia", "Febe", "Priscila", "Dorcas", "Lidia, de la ciudad de Tiatira, creyó y recibió a Pablo en su casa (Hechos 16:14–15)."],
  ["¿A qué mujer, conocida por sus buenas obras, resucitó Pedro en Jope?", "Tabita (Dorcas)", "Lidia", "Priscila", "Febe", "Tabita, también llamada Dorcas, hacía ropa para las viudas (Hechos 9:36–41)."],
  ["¿Qué reina visitó a Salomón para poner a prueba su sabiduría?", "La reina de Sabá", "La reina Vasti", "La reina Ester", "La reina Atalía", "La reina de Sabá quedó asombrada de la sabiduría de Salomón (1 Reyes 10:1–9)."],
  ["¿Quién fue la esposa del rey Acab que promovió el culto a Baal?", "Jezabel", "Atalía", "Gomer", "Dalila", "Jezabel persiguió a los profetas de Dios (1 Reyes 16:31; 18:4)."],
  ["En el Evangelio de Juan, ¿quién ungió los pies de Jesús con perfume de nardo?", "María de Betania", "María Magdalena", "Juana", "Marta", "María, hermana de Marta y Lázaro, le ungió los pies y los secó con su cabello (Juan 12:3)."],
  ["¿Quién era la suegra de Rut?", "Noemí", "Orfa", "Rahab", "Ana", "Noemí volvió con Rut de Moab a Belén (Rut 1)."],
  ["¿Quién mató a Sísara, el jefe del ejército enemigo, en su propia tienda?", "Jael", "Débora", "Rahab", "Abigail", "Jael lo recibió en su tienda y lo mató mientras dormía (Jueces 4:17–21)."],
  ["¿Cuántas monedas echó la viuda pobre en la ofrenda del templo?", "Dos", "Una", "Siete", "Diez", "Jesús dijo que ella dio más que todos, porque dio todo lo que tenía (Marcos 12:41–44)."],
];

const parables: readonly Row[] = [
  ["En la parábola del hijo pródigo, ¿qué le pidió el hijo menor a su padre?", "Su parte de la herencia", "Un campo para sembrar", "Un puesto de siervo", "Permiso para casarse", "Pidió su parte de los bienes y se fue a un país lejano (Lucas 15:12–13)."],
  ["En la parábola del buen samaritano, ¿quiénes pasaron de largo?", "Un sacerdote y un levita", "Un soldado y un mercader", "Un fariseo y un escriba", "Dos publicanos", "El sacerdote y el levita no se detuvieron; el samaritano sí ayudó al herido (Lucas 10:31–34)."],
  ["En la parábola del sembrador, ¿qué pasó con la semilla que cayó entre piedras?", "Brotó, pero se secó por falta de raíz", "Se la comieron las aves", "La ahogaron los espinos", "Dio fruto al ciento por uno", "Había poca tierra, y el sol la quemó (Mateo 13:5–6)."],
  ["En la parábola de las diez vírgenes, ¿qué no llevaron las cinco insensatas?", "Aceite", "Lámparas", "Regalos", "Vestidos de boda", "Mientras fueron a comprar aceite, llegó el esposo y se cerró la puerta (Mateo 25:3–10)."],
  ["En la parábola de los talentos, ¿qué hizo el siervo que recibió un solo talento?", "Lo escondió en la tierra", "Lo duplicó", "Lo regaló a los pobres", "Lo perdió en el mercado", "Tuvo miedo y lo escondió, y su señor lo reprendió (Mateo 25:18, 24–30)."],
  ["¿Qué enseña la parábola del grano de mostaza?", "Que el reino de los cielos empieza pequeño y crece mucho", "Que el pecado se extiende con rapidez", "Que no hay que preocuparse por la comida", "Que se debe trabajar bien la tierra", "La semilla es muy pequeña, pero la planta crece hasta dar refugio a las aves (Mateo 13:31–32)."],
  ["En la parábola de la oveja perdida, ¿qué hace el pastor cuando la encuentra?", "La carga sobre sus hombros y se alegra", "La castiga por alejarse", "La vende en el mercado", "La ata para que no escape", "Después llama a sus amigos para celebrar (Lucas 15:5–6)."],
  ["En la parábola de la moneda perdida, ¿cuántas monedas tenía la mujer al principio?", "10", "5", "20", "100", "Tenía diez, perdió una y barrió la casa hasta encontrarla (Lucas 15:8–9)."],
  ["En la parábola del rico insensato, ¿qué planeaba construir el rico?", "Graneros más grandes", "Un palacio", "Una torre", "Un templo", "Pensaba vivir de lo que guardó, pero murió esa misma noche (Lucas 12:16–21)."],
  ["¿Qué enseña la parábola de los obreros de la viña?", "Que la gracia de Dios no depende de cuánto trabajamos", "Que quien llega primero gana más", "Que conviene trabajar solo", "Que no se debe contratar a desconocidos", "Todos recibieron el mismo pago, aunque unos trabajaron menos horas (Mateo 20:1–16)."],
  ["En la historia del rico y Lázaro, ¿adónde llevaron los ángeles a Lázaro?", "Al seno de Abraham", "Al templo", "Al monte Sinaí", "A la casa del rico", "Lázaro recibió consuelo, mientras el rico sufría (Lucas 16:22–25)."],
  ["En la parábola de los dos hijos, ¿cuál hizo la voluntad de su padre?", "El que dijo que no, pero después fue", "El que dijo que sí, pero no fue", "Los dos", "Ninguno", "El hijo que se arrepintió y fue a la viña obedeció de verdad (Mateo 21:28–31)."],
  ["¿Qué hizo el hombre que encontró un tesoro escondido en un campo?", "Vendió todo lo que tenía y compró el campo", "Le avisó al dueño", "Se lo llevó de noche", "Lo repartió entre los pobres", "Así de valioso es el reino de los cielos (Mateo 13:44)."],
  ["En la parábola del fariseo y el publicano, ¿quién volvió a su casa justificado?", "El publicano", "El fariseo", "Los dos", "Ninguno", "El publicano reconoció con humildad que era pecador (Lucas 18:13–14)."],
  ["En la parábola de la gran cena, ¿qué hicieron los primeros invitados?", "Pusieron excusas para no ir", "Llegaron tarde", "Llevaron a sus amigos", "Se pelearon por los asientos", "Entonces el señor mandó invitar a los pobres y a los de los caminos (Lucas 14:18–23)."],
  ["¿Qué representa la parábola de la red que recoge toda clase de peces?", "El juicio al fin del mundo", "El llamado de los discípulos", "La multiplicación de los panes", "El bautismo", "Al final, los ángeles separarán a los malos de los justos (Mateo 13:47–50)."],
  ["¿Qué enseña la parábola de la viuda y el juez injusto?", "Orar siempre y no desanimarse", "No confiar en los jueces", "Perdonar las deudas", "Ayudar a los extranjeros", "Jesús la contó para enseñar que hay que orar siempre (Lucas 18:1–8)."],
  ["¿Cómo recibió el padre al hijo pródigo cuando volvió?", "Corrió a abrazarlo y mandó hacer una fiesta", "Le exigió que devolviera el dinero", "Lo dejó esperando afuera", "Lo contrató como jornalero", "Lo vio de lejos, corrió hacia él y lo besó (Lucas 15:20–24)."],
  ["¿Qué le pasó a la casa construida sobre la arena?", "Se cayó", "Resistió la tormenta", "Quedó cubierta de arena", "La compró un rico", "Representa a quien oye las palabras de Jesús y no las pone en práctica (Mateo 7:26–27)."],
  ["¿Con qué comparó Jesús el reino de los cielos en la parábola de la mujer que hace pan?", "Con la levadura", "Con la sal", "Con el trigo", "Con el aceite", "Un poco de levadura hace crecer toda la masa (Mateo 13:33)."],
  ["¿Por qué fue castigado el siervo malvado de la parábola?", "Porque no perdonó una deuda pequeña", "Porque robó a su señor", "Porque huyó con el dinero", "Porque mintió sobre su deuda", "A él le habían perdonado una deuda enorme (Mateo 18:28–34)."],
  ["En el juicio de las ovejas y los cabritos, ¿qué diferencia a unos de otros?", "Cómo trataron a los necesitados", "Cuánto dinero dieron", "Cuántas veces ayunaron", "De qué pueblo venían", "Lo que hicieron por los más pequeños, lo hicieron por Jesús (Mateo 25:31–46)."],
];

const theology: readonly Row[] = [
  ["¿Qué enseña la doctrina de la Trinidad?", "Que hay un solo Dios en tres personas: Padre, Hijo y Espíritu Santo", "Que hay tres dioses unidos por un mismo propósito", "Que Dios se presenta con tres formas en distintas épocas", "Que Dios, Jesús y la Iglesia forman una unidad", "Las tres personas son un solo Dios, iguales y eternas."],
  ["¿Qué significa “sola fide”, uno de los principios de la Reforma?", "Que Dios nos declara justos solo por la fe en Cristo", "Que basta con tener fe en cualquier religión", "Que solo se salvan quienes nunca dudan", "Que la fe se gana con buenas obras", "Los reformadores citaban textos como Romanos 3:28."],
  ["¿Qué es la unión hipostática?", "La unión de la naturaleza divina y la humana en la persona de Cristo", "La unión del Antiguo y el Nuevo Testamento", "La unión de los creyentes con el Espíritu Santo", "La unión de las iglesias cristianas", "El Concilio de Calcedonia (año 451) la definió: Cristo es plenamente Dios y plenamente hombre."],
  ["¿Qué es la santificación?", "El proceso por el que Dios nos hace cada vez más como Cristo", "El momento de la muerte de un creyente", "La bendición de un templo", "El anuncio del nacimiento de Jesús", "El Espíritu nos transforma “de gloria en gloria” (2 Corintios 3:18)."],
  ["En la Primera carta de Juan, ¿a quién se llama “propiciación por nuestros pecados”?", "A Jesucristo", "A Moisés", "Al sumo sacerdote", "A los apóstoles", "Significa que su sacrificio nos reconcilia con Dios (1 Juan 2:1–2)."],
  ["¿Qué enseña la doctrina del pecado original?", "Que la caída de Adán afectó a toda la humanidad", "Que solo Adán y Eva pecaron", "Que cada persona nace sin inclinación al mal", "Que el pecado se acabó con el diluvio", "Se basa en textos como Romanos 5:12. Las iglesias explican de distintas maneras sus efectos."],
  ["¿Qué estudia la escatología?", "Las últimas cosas: la muerte, la resurrección, el juicio y la vida eterna", "El origen de los libros de la Biblia", "La historia de los concilios", "La música y el arte cristianos", "La palabra viene del griego “éschatos”, que significa “último”."],
  ["¿Qué es la Encarnación?", "Que el Hijo de Dios se hizo hombre", "Que Jesús resucitó al tercer día", "Que el Espíritu Santo descendió en Pentecostés", "Que Jesús subió al cielo", "“Aquel Verbo fue hecho carne, y habitó entre nosotros” (Juan 1:14)."],
  ["¿A qué se refiere la palabra “expiación” en la fe cristiana?", "A la obra de Cristo en la cruz para perdonar y reconciliar", "Al bautismo de los niños", "A la elección de los doce apóstoles", "A la oración antes de comer", "Por la muerte de Cristo somos reconciliados con Dios (Romanos 5:10–11)."],
  ["¿Qué es la revelación general?", "Lo que toda persona puede conocer de Dios por medio de la creación", "El contenido del Apocalipsis", "Las visiones de los profetas", "Los sueños de José", "Pablo dice que las cosas creadas muestran el poder de Dios (Romanos 1:19–20)."],
  ["¿Qué es la Gran Comisión?", "El mandato de hacer discípulos en todas las naciones", "La ofrenda para el templo", "La elección de los siete diáconos", "La construcción del arca", "Es el encargo de Jesús a sus discípulos (Mateo 28:19–20)."],
  ["¿Qué significa “sola scriptura”, uno de los principios de la Reforma?", "Que la Biblia es la autoridad final en la fe y la práctica", "Que solo se debe leer la Biblia en latín", "Que la Biblia y la tradición tienen igual autoridad", "Que solo los pastores pueden leer la Biblia", "Los reformadores afirmaron que la Escritura está por encima de cualquier otra autoridad."],
];

const history: readonly Row[] = [
  ["¿Quién escribió en 1517 las 95 tesis que dieron inicio a la Reforma protestante?", "Martín Lutero", "Juan Calvino", "Ulrico Zuinglio", "Juan Wesley", "Lutero criticaba en ellas la venta de indulgencias."],
  ["¿Qué afirmó el Concilio de Nicea en el año 325?", "Que Cristo es plenamente divino", "Que el papa es infalible", "Que la Biblia tiene 66 libros", "Que Oriente y Occidente se separaban", "Respondió al arrianismo y declaró que el Hijo es “de la misma sustancia” que el Padre."],
  ["¿En qué año se fecha el Gran Cisma entre la Iglesia de Oriente y la de Occidente?", "1054", "325", "787", "1517", "Hubo desacuerdos sobre la autoridad del papa y sobre el credo, entre otros temas."],
  ["¿Quién tradujo la Biblia al latín en la versión llamada Vulgata?", "San Jerónimo", "San Agustín", "Orígenes", "Tertuliano", "Empezó el trabajo por encargo del papa Dámaso I, a fines del siglo IV."],
  ["¿Quién escribió “Confesiones” y “La ciudad de Dios”?", "San Agustín de Hipona", "Santo Tomás de Aquino", "San Ambrosio", "San Juan Crisóstomo", "Sus obras influyeron tanto en católicos como en protestantes."],
  ["¿Qué emperador dio libertad de culto a los cristianos en el año 313, junto con Licinio?", "Constantino", "Nerón", "Diocleciano", "Teodosio", "El acuerdo se conoce como Edicto de Milán."],
  ["¿Quién fundó el movimiento metodista en Inglaterra?", "John Wesley", "Charles Spurgeon", "William Carey", "John Knox", "Lo hizo en el siglo XVIII, junto con su hermano Charles."],
  ["¿Por qué se recuerda a William Tyndale?", "Por traducir la Biblia al inglés", "Por fundar la Iglesia bautista", "Por dirigir la primera cruzada", "Por escribir el Credo de Nicea", "Publicó el Nuevo Testamento en inglés en 1526 y fue ejecutado en 1536."],
  ["¿Qué fueron las cruzadas?", "Campañas militares de la Europa cristiana, muchas de ellas hacia Tierra Santa", "Viajes misioneros a Asia", "Reuniones de obispos", "Peregrinaciones a Roma", "La primera fue convocada en 1095."],
  ["¿Qué hizo el Concilio de Trento, entre 1545 y 1563?", "Definió la doctrina católica frente a la Reforma", "Unió a católicos y protestantes", "Fijó la fecha de la Navidad", "Tradujo la Biblia al español", "También impulsó reformas dentro de la Iglesia católica."],
  ["¿A quién se le llama “la estrella de la mañana de la Reforma”?", "John Wyclif", "Jan Hus", "Pedro Valdo", "Martín Lutero", "Wyclif criticó a la Iglesia de su época e impulsó la traducción de la Biblia al inglés en el siglo XIV."],
  ["¿En qué ciudad estaban los discípulos cuando vino el Espíritu Santo en Pentecostés?", "Jerusalén", "Antioquía", "Roma", "Corinto", "Ese día se bautizaron unas tres mil personas (Hechos 2:1–5, 41)."],
  ["¿Quién publicó en 1569 la Biblia del Oso, antecesora de la Reina-Valera?", "Casiodoro de Reina", "Cipriano de Valera", "Francisco de Enzinas", "Juan de Valdés", "Se imprimió en Basilea. Su nombre viene del oso que aparece en la portada."],
  ["¿Quién revisó la traducción de Casiodoro de Reina y la publicó en 1602?", "Cipriano de Valera", "Juan de Valdés", "Bartolomé de las Casas", "Ignacio de Loyola", "Por eso esta Biblia se conoce como Reina-Valera."],
];

export const QUIZ_ROWS_ES = { general, women, parables, theology, history } as const;
export type SpanishQuizCategory = keyof typeof QUIZ_ROWS_ES;
