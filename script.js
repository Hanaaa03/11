/* ==========================================================================
   BASE DE DATOS DE LOS SIETE CAPÍTULOS
   --------------------------------------------------------------------------
   Todos los párrafos corresponden exactamente al texto de tu carta.
   ========================================================================== */

const CHAPTERS_DATA = [
    {
        id: 1,
        number: "01",
        fileName: "01_el_dia_en_que_coincidimos.html",
        title: "El día en que coincidimos.",
        paragraphs: [
            "A veces vuelvo a pensar en aquel jueves 7 de marzo de 2024. Un día que, en principio, no tenía nada de especial. Estaba jugando Roblox, específicamente Evade, con una amiga, hablando por el micrófono y haciendo cualquier cosa, sin imaginar que ese día terminaría convirtiéndose en una fecha tan importante para mí.",
            "Recuerdo que había una parte del juego que no lograba subir. Lo intentaba una y otra vez, hasta que apareciste tú. Escribiste en el chat explicándome cómo hacerlo y me ayudaste sin siquiera conocerme. Me dio mucha vergüenza hablarte, así que apenas pude responderte un tímido “gracias”.",
            "Pero me agradó ese pequeño gesto. Tanto que me dieron ganas de agregarte, aunque justo tenía que irme porque al día siguiente empezaba clases. Todavía me da un poco de risa pensar que tuve que tomarle captura a tu nombre para no olvidarlo y después preguntarles a mi amiga y a mi hermana si debía mandarte solicitud.",
            "Y al final lo hice. Aceptaste y, sin que ninguno de los dos pudiera imaginar todo lo que vendría después, comenzó nuestra historia.",
            "Nunca pensé que aquel chico que me había ayudado a subir una parte de un juego terminaría siendo alguien a quien le contaría tantas cosas, con quien compartiría mis días y por quien llegaría a sentir tanto cariño.",
            "También recuerdo las veces en las que me preguntabas cómo recordaba nuestro primer encuentro, qué pensaba de aquel día o qué cosas tenía presentes de cuando nos conocimos. Me gustaba que volviéramos a hablar de ese momento, porque me hacía sentir que no era la única que lo guardaba con tanto cariño. Sentía que para ti también significaba algo, que ambos conservábamos ese pequeño comienzo como un recuerdo especial. Y quizá por eso me hacía tanta ilusión pensar que, así como yo había llegado a quererte tanto, tú también sentías algo parecido por mí. Me gustaba pensar que los dos mirábamos nuestra historia con el mismo cariño.",
            "Me fui encariñando contigo de maneras que ni siquiera notaba al principio. Con tus ocurrencias, tus bromas, tu forma de pensar, tu inteligencia y esa facilidad que tenías para hacerme reír. Me gustaba escucharte hablar de programación, de tus proyectos y de todas esas cosas que creabas. Me parecía increíble que incluso hubieras hecho tu propia IA.",
            "También fui conociendo tus otras partes: ese lado tierno y cariñoso que a veces parecía contradecir la imagen que tenías de ti mismo, tu memoria terrible por la que tantas veces terminaba burlándome de ti y lo tryhard que podías llegar a ser jugando.",
            "Me gustaba descubrirte. Me gustaba encontrar pequeños detalles tuyos que quizá para otras personas no tenían importancia, pero que para mí terminaban siendo parte de lo que te hacía ser tú. Y creo que también aprendí a amar tus defectos. No solamente esas partes de ti que admiraba o que me hacían sonreír, sino también tus imperfecciones, tus despistes, tus pequeñas manías y esas particularidades que fui descubriendo conforme te conocía. No necesitaba que fueras perfecto para quererte. Me gustaba que fueras tú, con todo lo que eso significaba. Y mientras más te conocía, más encontraba motivos para quererte, incluso en aquellas pequeñas cosas que quizá tú ni siquiera notabas.",
            "Recuerdo que para nuestro segundo año de conocernos, en marzo, me tomé el tiempo de escribirte sobre cómo nos conocimos, sobre las cosas que admiraba de ti y sobre todas esas pequeñas particularidades que había aprendido a amar. Te conté por qué te quería y lo importante que te habías vuelto para mí. En aquel momento escribí con tanta ilusión, sin imaginar que algún día volvería a pensar en esas mismas palabras desde una situación como esta.",
            "Y creo que nunca imaginé que algún día tendría que volver a recordar todo esto mientras intento encontrar la manera de despedirme.",
            "En aquella dedicatoria escribí que eras una de esas personas que no hacen ruido al llegar, pero que poco a poco se vuelven importantes sin darse cuenta y sin pedir permiso.",
            "Y sigo pensando lo mismo. Solo que ahora entiendo cuánto puede llegar a significar alguien que un día apareció de la manera más inesperada."
        ],
        photos: [
            {
                src: "fotos/Captura de pantalla (709).png",
                date: "07.03.2024",
                caption: "Cuando todo empezó sin que lo supiéramos.",
                afterParagraph: 3,
                align: "right",
                tilt: "tilt-right"
            }
        ]
    },
    {
        id: 2,
        number: "02",
        fileName: "02_entre_confesiones_y_silencios.html",
        title: "Entre confesiones y silencios.",
        paragraphs: [
            "Creo que, en algún momento de nuestra amistad, ambos empezamos a sentir que algo estaba cambiando entre nosotros. Había algo distinto, aunque nunca lo habláramos directamente. Al menos yo lo sentía, pero no quería aceptarlo del todo. Quizá pensaba que era demasiado pronto o que estaba apresurándome al pensar que podía estar sintiendo algo por ti, así que prefería no hacerle mucho caso a lo que me pasaba.",
            "Hasta que llegó aquel día de finales de julio de 2024.",
            "Estábamos en llamada cuando dijiste algo que todavía recuerdo: “Yo siempre he sido directo con lo que pienso”. Yo te respondí: “Ya, ¿y?”. Entonces me preguntaste por qué respondía así, y te dije que no sabía si querías hablar de algo o si querías decirme algo. Me respondiste que querías decirme algo.",
            "Recuerdo que te acomodaste la garganta y finalmente dijiste: “Hana, creo que me gustas”.",
            "Y yo… me quedé completamente tiesa. No sabía qué hacer ni qué responder. Me puse nerviosísima, sentí que el corazón se me aceleraba y creo que por unos segundos no supe ni cómo reaccionar. Lo único que conseguí preguntarte fue: “¿Por qué?”. Me dijiste que no sabías exactamente cómo explicarlo, pero que te gustaba mi voz y mi forma de ser. Yo volví a quedarme muda y entonces dijiste algo como: “Creo que no debí ser tan directo”. Te respondí que no, que estaba bien, pero nuevamente me quedé sin palabras. Tú te reíste y yo terminé diciéndote que a mí no me gustaba mi voz. Y tú simplemente respondiste: Pues a mí sí.",
            "Al final, como no sabía cómo continuar aquella conversación y estaba demasiado nerviosa, terminé cambiando de tema. Así de bien manejé una de las conversaciones más importantes de nuestra historia.",
            "Después de aquella llamada, recuerdo que terminé buscando a Dahyun inmediatamente. La llamé corriendo, demasiado emocionada, y apenas contestó le dije: “Adivina qué”. Ella estaba de viaje, y me respondió rápidamente que le contara. Así que le relaté absolutamente todo, tal como había pasado, desde lo que dijiste hasta cómo me había quedado sin palabras. Su reacción fue gritar y decir: “¿QUEEE?, y se emocionó muchísimo conmigo.",
            "Creo que necesitaba compartir ese momento con ella porque todavía no terminaba de procesar lo que acababa de pasar. Estaba sorprendida, nerviosa y feliz. Por primera vez sentí que alguien a quien yo podía llegar a querer de esa manera también me correspondía.",
            "Antes de ti, nunca había tenido una confesión así. Cuando alguien me gustaba, simplemente dejaba que esos sentimientos pasaran sin hacer nada al respecto. Mi autoestima era demasiado baja y, en el fondo, no esperaba que alguien pudiera sentir lo mismo por mí. Por eso aquella conversación significó tanto. No solamente porque me dijiste que te gustaba, sino porque fue la primera vez que sentí que mis sentimientos podían ser correspondidos.",
            "Al día siguiente volviste a preguntarme si ya había asimilado lo que me habías dicho. Te respondí que todavía no, y cuando me preguntaste por qué, te expliqué que una parte de mí pensaba que quizá había sido una broma, porque siempre solías hacerlas. Entonces me dijiste: “Pero mis bromas no duran un día”. Yo no sabía muy bien qué responderte y simplemente te dije que no sabía.",
            "Creo que esa conversación me ayudó a entender que realmente hablabas en serio y que no había sido una de tus bromas.",
            "A pesar de todo, seguimos actuando como si nada hubiera pasado. Aunque ya sabíamos que había algo más entre nosotros, ninguno parecía animarse a cambiar demasiado la forma en que nos tratábamos. Seguíamos hablando, jugando y haciendo llamadas, como siempre.",
            "Sin embargo, poco a poco comenzaron a aparecer pequeñas muestras de cariño. Recuerdo que, al terminar nuestras llamadas, empezaste a decirme “tq”. Al principio no entendía muy bien qué significaba. Y desde entonces comenzaste a decírmelo con frecuencia. Era una pequeña costumbre tuya que se fue haciendo parte de nuestras despedidas.",
            "Durante todo ese tiempo también hubo algo que significó mucho para mí y que no quiero dejar de mencionar. Me ayudaste con mi autoestima y con la manera en que me veía a mí misma. Muchas veces me hacías reflexionar sobre cómo me trataba, cómo hablaba de mí y por qué no debía rebajarme. Recuerdo que incluso te ponías de ejemplo para ayudarme a entender las cosas desde otra perspectiva. Poco a poco comencé a mirar mi propia persona de una manera diferente. Quizá no te lo dije lo suficiente, pero tus palabras me ayudaron mucho en una etapa en la que me costaba reconocer mi propio valor.",
            "Llegó octubre de 2024. Yo estaba de viaje y fue entonces cuando, por chat, me dijiste algo que todavía recuerdo: “Yo tqm, Hana. Me encantaría ser más que tu amigo, pero si eso conlleva hacerte daño, prefiero seguir siendo tu amigo”.",
            "Yo no te dije directamente que sentía lo mismo. Siempre me dio muchísima vergüenza expresar esas cosas con palabras, así que terminaba demostrando lo que sentía mediante mis acciones. Quizá no sabías con claridad todo lo que pasaba por mi cabeza, pero yo también estaba empezando a sentir algo muy especial por ti.",
            "Fue alrededor de ese momento cuando surgió el tema del face reveal. Después de tanto tiempo hablando, jugando y escuchándonos, finalmente llegó el momento de mostrarnos nuestras caras. Fue entonces cuando pude conocerte también de esa manera y tú pudiste conocerme a mí.",
            "Después de aquello pasaron meses en los que dejamos de hablar. Y, aunque intentaba seguir con mi vida, te extrañé muchísimo. Me preguntaba si quizá te habías aburrido de mí, si había pasado algo o si simplemente habías decidido alejarte. También recuerdo arrepentirme de no haberte dicho lo que sentía cuando tuve la oportunidad. Me quedé pensando en todas esas cosas que me había guardado por vergüenza.",
            "Hasta que volviste a aparecer y retomamos nuestra amistad. Al principio fue un poco incómodo, como si tuviéramos que acostumbrarnos nuevamente a hablar después de tanto tiempo. Yo había decidido dejar atrás lo que sentía y simplemente volver a ser tu amiga, sin esperar nada más. Pero conforme volvimos a compartir tiempo, aquellos sentimientos comenzaron a aparecer otra vez.",
            "Volviste a decirme que te gustaba, pero yo todavía tenía miedo. Después de haberte extrañado tanto durante aquel tiempo sin hablar, me asustaba volver a expresar lo que sentía y que terminaras alejándote nuevamente. Por eso seguía guardándome muchas cosas.",
            "Luego llegó el momento en que nos conocimos en persona. Recuerdo cuánto me esmeré preparando aquella visita, los regalos que conseguí pensando en tus gustos y la carta que escribí para ti. Quería darte cosas que realmente te gustaran y demostrarte, a mi manera, todo el cariño que te tenía. Puse muchísimo esfuerzo e ilusión en cada detalle.",
            "Y, una vez más, después de aquel viaje, volviste a decirme que te gustaba. Pero esta vez fue diferente. Ya no me quedé callada ni cambié de tema por vergüenza. Finalmente me animé a decirte que tú también me gustabas.",
            "Después de tanto tiempo de sentimientos guardados, confesiones, silencios, distancias y reencuentros, por fin pudimos hablar de la posibilidad de tener algo juntos. Y así comenzó a tomar forma la idea de que algún día dejaríamos de ser solamente amigos."
        ],
        photos: [
            {
                src: "fotos/Captura de pantalla (726).png",
                date: "julio - octubre 2024",
                caption: "Entre confesiones y silencios.",
                afterParagraph: 5,
                align: "left",
                tilt: "tilt-left"
            }
        ]
    },
    {
        id: 3,
        number: "03",
        fileName: "03_cuando_el_carino_tuvo_un_nombre.html",
        title: "Cuando el cariño tuvo un nombre.",
        paragraphs: [
            "Antes de ser novios, tú empezaste a dar la idea de tener una relación. La verdad es que yo nunca había buscado una relación, pero contigo la idea sonaba bonita. Tardamos aproximadamente cuatro meses en decidir si estar juntos o no, más que todo por ti. Durante ese tiempo empezaste a contarme tus defectos, tus pensamientos y tus miedos. Me hiciste conocer a alguien real, alguien que también tenía dudas y que temía hacerme daño. Recuerdo que decías que tenías miedo de lastimarme y que por eso te costaba dar el paso. Parecía que nunca llegaríamos a decidirnos, hasta que un día dijiste que sentías que, si seguías pensándolo, nunca lo harías. Entonces me propusiste estar juntos y hacer que nuestra relación empezara desde el 5 de enero, porque desde ahí, más o menos, ya nos tratábamos como pareja.",
            "Recuerdo que empezaste con el apodo “corazón”. Para mí sonaba a viejita, pero después empezó a gustarme. Luego llegaron el “amor”, “mi amor”, “mi vida”, “amorcito” y todos esos apodos que al principio me daban vergüenza, pero que poco a poco me encantaron. Es curioso pensar que cosas que antes me parecían tan cursis terminaron convirtiéndose en algunas de mis favoritas, simplemente porque venían de ti.",
            "Eras mi primer novio y todo era nuevo para mí. Cuando finalmente empezamos, fue tan wow, porque ya éramos algo. Recuerdo que dijiste: “Bueno, ahora sí podemos decir que somos novios”, y yo seguía en shock. En mi cabeza estaba: “¡Tengo novio! ¡Y es él!”. Llamarte mi novio era algo tan impactante. Por fin podía decir que tenía novio, se sentía raro, pero bonito. Cuando les conté a mis amigas, me dijeron que ya era hora. Aun así, me costaba decir “tengo novio” y pasaron algunas semanas hasta que me acostumbré.",
            "Recuerdo que incluso te pregunté si podía decirte amor o cosas así. Era chistoso porque ya eras mi novio, pero todavía me daba vergüenza. Me ponía nerviosa con tus muestras de cariño y pensaba: “Wow, de verdad me ama y yo lo amo a él”. Al principio no sabía exactamente qué se hacía en una relación, así que seguí como siempre habíamos sido, solo que con mucho más cariño. No necesitaba que todo fuera diferente de repente; me gustaba que siguiéramos siendo nosotros, pero ahora pudiéramos querernos sin tener que disimularlo.",
            "Empezamos a tener pequeñas costumbres que me encantaban. Recuerdo que me contaste que te gustaría que, cuando pusieras el sticker de Denji, te mandaran su contraparte, Reze, y empezamos a hacerlo. Cada vez que nos decíamos “descansa, te amo”, nos mandábamos esos stickers. También seguíamos viendo tus series, como Chainsaw Man, Berserk e Initial D, y quedó pendiente Tanya the Evil. Por tu parte, viste H2O y yo te decía que tú eras mi Lewis y yo tu Cleo. Te gustaba la idea y a mí me hacía ilusión compartir contigo algo que me gustaba.",
            "También teníamos nuestra canción: “Color Your Night”. Me la habías dedicado incluso antes de ser novios y desde entonces se convirtió en algo muy nuestro. La usábamos y, cuando finalmente estuvimos juntos, también la poníamos en nuestras historias. Me gustaba que tuviéramos una canción que nos recordara el uno al otro, algo que había empezado cuando todavía éramos amigos y que continuó acompañándonos cuando nos convertimos en pareja. Quizá para otras personas solo era una canción, pero para mí tenía una historia detrás: la nuestra.",
            "Luego empezaste con el “¿besito?” y yo respondía “muack”, y tú también. Hasta el último seguimos con eso, con tu “dame un besito” y mi muack. También recuerdo cuando me dijiste “te amo, mi gorda”. Después me explicaste que era una broma y que te gustaría que siguiera, y así fue como empezamos con nuestro “te amo, mi gorda” y “te amo, mi gordo”. Eran pequeñas tonterías, pero me gustaba tenerlas contigo. Me gustaba que pudiéramos inventar nuestras propias formas de demostrar cariño, que algo tan sencillo terminara siendo una costumbre que reconocíamos como nuestra.",
            "Las madrugadas eran nuestras. Siempre hablábamos y era bonito porque nos contábamos nuestro día, las cosas que nos pasaban y lo que sentíamos. Había momentos en los que tenías tus ataques de amor y me encantaban. Quería tenerte en frente y hacer todo lo que decías: abrazarnos, besarnos, dormir juntos y todas esas cosas que imaginábamos. Abrazarnos era algo que ambos deseábamos muchísimo, así que empezamos a pensar qué haríamos cuando nos viéramos y a planear cómo podríamos encontrarnos. A mí ser cursi me daba algo al principio, pero después me empezó a dar igual porque era contigo y me encantaba.",
            "También empezó mi pequeña tradición de hacerte un regalo cada día 5 por nuestro aniversario. Utilizaba aquella página que tú me habías mostrado para programar y buscaba incorporar cosas que te gustaban. No me importaba si tú no me hacías un regalo, porque ya me habías dado mucho y tus acciones significaban más para mí que cualquier obsequio. Me hacía feliz darte algo y escuchar cómo te ponías nervioso al verlo. A veces me quedaba sin ideas y tenía miedo de no encontrar algo nuevo para el siguiente mes, pero siempre terminaba apareciendo alguna cosa.",
            "Me encantaba ver una notificación tuya que dijera “amorrr” o “hola, amor”. Me gustaba que me dijeras tu esposa y que comentaras que casarte conmigo no te molestaría, aunque no estuviera entre tus planes. También recuerdo cuando decías que no querías perderme y que por eso me amarrarías a la cama, o que me pondrías una correa, y yo te decía que tú también tenías que tener una. A veces hacías comentarios de doble sentido y poco a poco me acostumbré a ellos y te seguía la corriente.",
            "Me gustaba hacerte feliz con pequeñas cosas. También eras mi programador y técnico favorito. No importaban los errores que aparecieran, nunca te rendías y eso era algo que admiraba de ti. Cuando me enfermaba, que pasaba bastante seguido, siempre estabas pendiente, preguntándome cómo estaba y preocupándote por mí. Eran esas pequeñas acciones las que me hacían sentir acompañada y querida.",
            "Recuerdo que cuando hablaba con mis amigas y me decían que todos los hombres eran iguales, yo respondía que sí, pero que había una excepción. Cuando me preguntaban quién, decía: “Mi hombre, pues”. Lo decía con tanta seguridad y orgullo porque en ese momento me sentía feliz de tenerte en mi vida.",
            "También empezamos a hacer llamadas hasta la madrugada. Cuando sabía que mis padres iban a trabajar al mismo tiempo, lo veía como una oportunidad para llamarte sin sentir que podían escucharme. Te decía: “Mañana eres mío, ¿ya?”, y tú respondías: “Shi, shi, todo tuyo”. A veces me recibías con un “hola, corazón de melon” y me parecía tan lindo.",
            "Hubo ocasiones en las que, al terminar nuestras llamadas, intentaba despedirme diciéndote “te amo”. Pero me daba tanta vergüenza que terminaba diciéndolo rapidísimo y yéndome enseguida. Sentía que las palabras no me salían de la garganta y que, si me demoraba demasiado, quizá ya no sería capaz de decirlas. Lo curioso es que esa vergüenza nunca terminó de desaparecer, incluso después de llevar tiempo juntos.",
            "Tú también tenías una manera especial de despedirte de mí. A veces me decías “aishiteru” en japonés, y se convirtió en una pequeña costumbre que esperaba escuchar al final de nuestras llamadas. Siempre me hacía ilusión oírte decirlo antes de despedirnos. Era una de esas cosas sencillas que quizá parecían insignificantes, pero que yo esperaba con mucho cariño.",
            "No todo fue perfecto entre nosotros. También tuvimos problemas, momentos en los que quizá no sabíamos cómo entendernos o en los que algo nos dolía. Pero había algo que valoraba muchísimo: sabíamos hablarlo y buscar una manera de solucionarlo. Muchas veces eras tú quien iniciaba esas conversaciones cuando algo no estaba bien. Quizá no te lo dije lo suficiente, pero eso significaba mucho para mí. Me demostraba que realmente querías avanzar conmigo, que no dejábamos que cualquier dificultad quedara sin resolver y que ambos estábamos intentando cuidar algo que queríamos conservar. Sentía que no era la única que quería que lo nuestro funcionara, que éramos dos personas intentando entenderse porque había algo entre nosotros que valía la pena cuidar. Y eso me daba tranquilidad, porque no esperaba que nunca tuviéramos problemas, sino que pudiéramos enfrentarlos juntos.",
            "Mientras tanto, seguíamos planeando cómo vernos. Tú, siendo tan inteligente, pensaste en una idea muy buena.",
            "Recuerdo que después de hablar contigo por llamada o por chat me sentía muy feliz. No importaba si mi día había sido malo, hablar contigo parecía arreglarlo todo. Me encantaba tu voz, aunque tú dijeras que no te gustaba. Incluso cuando estaba ocupada o estudiando, siempre encontraba alguna manera de incluirte: a veces dibujaba tu nombre y me acordaba de que habíamos hablado. Pensaba: “Amo mucho a mi novio y lo extraño”. Te habías convertido en alguien a quien quería contarle hasta las cosas más pequeñas, alguien que formaba parte de mis días incluso cuando no estábamos hablando.",
            "Mucho antes de viajar ya tenía pensado tu regalo y estaba emocionada por prepararlo. Finalmente llegó el momento de vernos, aunque las cosas no salieron como esperábamos debido al plan que habíamos organizado. Llegué a pensar que ya no te vería y ese día lloré muchísimo, no podía calmarme. Pero encontraste una solución y dijiste que irías a la casa de mi tía para verme. Ya lo había imaginado antes, pero nunca pensé que realmente llegaría a pasar.",
            "Al día siguiente ya estábamos preparándonos para encontrarnos. Incluso hicimos match con nuestros polos. Después me dijiste que estabas cerca y Hiyori fue a recogerte para guiarte en cómo subir aquel cerro. Me sentía como Rapunzel esperando a su príncipe. Cuando te vi subir, en mi cabeza solo estaba: “¿De verdad es él? ¿De verdad vino?”. Después de tantas conversaciones, llamadas y planes, finalmente estabas ahí, acercándote a mí. Algo que durante tanto tiempo había imaginado estaba ocurriendo de verdad.",
            "Cuando finalmente nos vimos, estaba tan nerviosa que no podía mirarte a los ojos. Noté que estabas cansado por el tremendo sol y te pregunté si querías agua, pero ni siquiera encontraba un vaso por los nervios. Entonces abriste los brazos y entendí que querías abrazarme. Me acerqué y terminé en tu pecho. Nunca antes había deseado tanto un abrazo. Escuché tu corazón y poco a poco me calmé. Me decías que estaba preciosa y linda mientras acariciabas mi espalda. Todo era nuevo para mí, pero me gustaba porque eras tú.",
            "Después nos separamos y dijiste lo de las fotos. Sabías que quería tomarnos fotos juntos. Yo había comprado una parejita de monitos y le había puesto mi gancho a uno para que fuera yo. Nos tomamos una foto, luego otra, y entre ellas volvíamos a abrazarnos. Seguía quedándome en tu pecho y recuerdo tu perfume, que olía muy rico. Entonces me dijiste: “Te amo mucho, mi amor”. Me quedé tiesa por un momento porque sabía que no solías decir esas cosas hablando, sino por chat, y escucharlo en persona significó muchísimo para mí. Me puse nerviosa y solo pude responder: “Yo también”.",
            "No recuerdo exactamente de qué hablamos, pero sí recuerdo que entre las fotos había abrazos en los que me despeinabas muchísimo. No me importaba. Moriría por otro abrazo así, con tanto amor. Tampoco recordaba qué fotos quería hacer, así que me puse a buscarlas y tú te colocaste a mi lado, rodeándome los hombros con tu brazo. Me puse todavía más nerviosa. Seguimos con las fotos y las conversaciones, e incluso grabamos un video en el que se ve cómo me mirabas. Te veías tan lindo y, al verlo, entendí algo que me hacía muy feliz: de verdad me amabas.",
            "En otro abrazo me preguntaste si quería un besito. Te dije que en la mejilla y me lo diste. Luego dijiste que ahora te tocaba a ti. Te pedí que cerraras los ojos e intenté darte el beso, pero me ponía nerviosa porque eras un poquito más alto y tenía que alzarme. Necesitaba sostenerme de algo, pero me daba vergüenza agarrarte del hombro. Abriste los ojos un par de veces y te reías de lo nerviosa que estaba, porque me llevaba la mano a la boca o terminaba alejándome. Entre todo eso me diste la mano y yo te dije: “Mejor una cachetada”. Tú respondiste: “Oye”.",
            "Después me dijiste que mejor cerrara los ojos. Lo hice y, de pronto, sentí algo en los labios. Abrí los ojos y pensé: “¿Me está besando?”. Luego entendí que sí, que me estabas besando en la boca, y volví a cerrar los ojos. No sabía muy bien qué hacer, así que simplemente me dejé llevar por el momento. Después nos abrazamos y me preguntaste: “¿Mejor?”. Yo solo asentí porque estaba demasiado nerviosa. Entonces dijiste: “Yo gané, el primero”, y me reí mientras seguía abrazándote. Sentía una paz tan bonita en tu pecho. Después de tantas veces imaginando cómo sería, finalmente había ocurrido. Era nuestro primer beso y, aunque no supe muy bien cómo reaccionar, sabía que era un recuerdo que guardaría conmigo.",
            "Luego me propusiste abrir los regalos que nos habíamos llevado. Tú me habías traído dulces y chifles que habías comprado con tu mamá. Cuando abriste mi regalo y viste el peluche de Yui, te emocionaste y sonreíste de una manera tan bonita. Me gustó mucho verte así. Pensé: “Cumplí con mi propósito.” Después me mostraste tu brazo y su músculo, lo que me dio risa, pero también me pareció tierno.",
            "En un momento escuché una voz y pensé que era mi papá. Te dije: “Vete, mi papa”, y saliste, aunque después resultó que no era él. Cuando regresaste te pedí perdón. Seguimos tomándonos fotos y compartiendo un poquito más hasta que llegó el momento de que te fueras. Me dio risa y miedo verte bajar porque casi te caes. La verdad, me habría gustado hablar mucho más contigo, pero estaba tan nerviosa que se me olvidó todo. Aun así, me encantó estar en tus brazos y sentir que me tocabas con tanto amor.",
            "Después de eso llamé a Dahyun y le conté todo. No dejaba de pensar: “¿De verdad pasó? ¿De verdad me besó?”. Recordaba que por chat me habías dicho que no te irías sin tu beso, y cumpliste. Ese día fue el más feliz que había tenido. Me dolían muchísimo las mejillas de tanto sonreír. Luego también se lo conté a mi prima y seguimos hablando de lo ocurrido por chat. Creo que necesitaba contarlo una y otra vez porque todavía me costaba creer que aquello que tanto había esperado finalmente hubiera pasado.",
            "Después tuvimos otro encuentro, esta vez para darte el turrón. Tuviste que conocer a toda mi familia de allá y me daba mucha vergüenza y un poquito de miedo, porque mi mamá suele criticar o podría darse cuenta de algunas cosas. Pero les agradabas a todos. Fuiste muy educado y formal, y yo seguía nerviosa.",
            "Recuerdo que llegaste al parque donde estaban todos y saludaste formalmente a cada uno. También hablaste con mi papá. Dos de mis primas ya sabían quién eras y trataban de no reírse mientras mi hermana y mi prima te tomaban fotos. ¡Qué envidia tu perfil! Y así, después de conocer a todos, te fuiste con tu turrón. Qué lindo era mi novio.",
            "Después de conocernos en persona nos sentimos más unidos durante un tiempo. Empezamos a pensar en nuestro siguiente encuentro y recuerdo que dijiste que querías ir a Lima el próximo año solo para verme, y que lo cumplirías. Esa etapa duró aproximadamente un mes. También recuerdo que les mostraste a tus amigos el peluche de Yui y las cosas que te había hecho. Se sorprendieron, pero yo pensaba que así se debía amar: con ilusión, dedicación y ganas de hacer feliz a la otra persona. Me gustaba saber que compartías con ellos algo que yo había preparado con tanto cariño. No era solo un peluche o unos regalos; detrás había tiempo, ilusión y muchas ganas de verte feliz.",
            "Antes de regresar a Lima me enfermé y parecía que había sido por los dulces, pero tú siempre estuviste pendiente de mí. Recuerdo también que subiste una historia con una foto de nosotros y escribiste: “Nos vemos, corazón <3”. Me sorprendió muchísimo porque siempre habías mantenido nuestras cosas en privado. Te pregunté si todos podían verla y me dijiste que sí. Me emocionó que por fin mostraras que tenías novia. En ese momento no dudaba de nada. Me gustaba pensar que las personas que formaban parte de tu vida también podían saber que yo existía, que era alguien importante para ti y que tú estabas orgulloso de compartir aquello.",
            "También me hacía ilusión saber que tu mamá y algunos de tus amigos sabían que yo era tu novia. Sobre todo tu mamá. Me contabas cosas de ella y, por lo que me decías, llegué a sentir que era una mujer muy buena, que amaba muchísimo a sus hijos. Me habría gustado conocerla algún día. Me hacía ilusión poder conocer a alguien tan importante para ti, compartir aunque fuera un pequeño momento con ella y descubrir por mí misma esa parte de tu vida que tantas veces me contabas. Quizá nunca llegué a conocerla, pero recuerdo que me gustaba escuchar cuando hablabas de ella.",
            "Y hay otro detalle que no puedo olvidar: le había puesto muchísimo perfume al peluche que te regalé. Tu mamá se dio cuenta y me dio mucha vergüenza, pero tú me contabas que siempre estabas oliendo el peluche y que parecías loco haciéndolo. Era una tontería, pero me hacía feliz saber que conservabas algo mío y que te gustaba tanto.",
            "Y recuerdo que después de nuestro primer encuentro te pregunté si la próxima vez podías enseñarme a besarte, porque no sabía besar. Me daba un poquito de vergüenza admitirlo, pero quería aprender contigo. Me hacía ilusión pensar que volveríamos a vernos, que habría otro beso y que todavía nos quedaban muchas cosas por experimentar juntos. En ese entonces pensaba en todas esas posibilidades con tanta naturalidad, como si aún tuviéramos muchísimo tiempo por delante para cumplirlas.",
            "También recuerdo que durante el mundial compartimos muchos momentos. Nuestros favoritos eran Cabo Verde y Noruega. Yo solía bromear contigo diciéndote que tu novia era fife. Al principio pensaba que quizá el fútbol no te interesaría demasiado, pero terminabas viendo los partidos conmigo e incluso te emocionabas. Me hacía mucha ilusión compartir algo así contigo, especialmente porque no lo esperaba. Era bonito descubrir que podíamos disfrutar juntos de cosas que quizá antes no imaginábamos compartir.",
            "También quise tener un detalle discreto en Instagram. Antes te pregunté si estabas de acuerdo porque no quería que te molestara. Finalmente dejamos “05:01 — only E knows”. Me gustaba mucho que tuviéramos algo especial, una pequeña referencia que solamente nosotros entendiéramos y que guardara un significado para ambos."
        ],
        photos: [
            {
                src: "fotos/1.jpeg",
                date: "05.01",
                caption: "Cuando el cariño tuvo un nombre.",
                afterParagraph: 3,
                align: "right",
                tilt: "tilt-right"
            },
            {
                src: "fotos/2.jpeg",
                date: "novios",
                caption: "Nuestros momentos juntos.",
                afterParagraph: 14,
                align: "left",
                tilt: "tilt-left"
            },
            {
                src: "fotos/3.jpeg",
                date: "novios",
                caption: "Guardado con tanto cariño.",
                afterParagraph: 25,
                align: "right",
                tilt: "tilt-right"
            }
        ]
    },
    {
        id: 4,
        number: "04",
        fileName: "04_todo_lo_que_despertaste_en_mi.html",
        title: "Todo lo que despertaste en mí.",
        paragraphs: [
            "Contigo descubrí que podía llegar a ser mucho más cariñosa de lo que imaginaba. Siempre me había considerado una persona bastante seria y, de hecho, recuerdo que hubo un tiempo en el que tú también me lo dijiste. Pero, poco a poco, fui dejando salir esa parte de mí que quizá antes no mostraba demasiado. Me acostumbré a expresarte mi cariño, a decirte cosas bonitas y a demostrarte cuánto te quería sin sentir tanta vergüenza.",
            "Creo que siempre me sentía orgullosa de ti, incluso por las cosas más pequeñas. Cada vez que conseguías algo, cumplías una meta o me contabas alguno de tus logros, pensaba: “Ese es mi noviecito lindo” o “Ese es mi esposo”. Me daba mucha felicidad verte avanzar y saber que estaba compartiendo mi vida con alguien a quien admiraba tanto.",
            "Y, por supuesto, no solamente me sentía orgullosa de ti cuando las cosas salían bien. Cuando algún proyecto no resultaba como esperabas o algo te frustraba, también quería estar para ti. Intentaba apoyarte, escucharte y recordarte que no todo tenía que salir bien a la primera. Muchas veces me habría encantado tenerte frente a mí para poder abrazarte, acompañarte un ratito y hacerte sentir que no estabas solo. Me habría gustado poder darte ese cariño en persona, especialmente en los momentos en los que más lo necesitabas.",
            "Siempre estabas presente en mi día a día. Te habías convertido en parte de mi rutina, de esas personas en las que pensaba incluso cuando no estábamos hablando. Si había algún día en el que no conversábamos, entendía que quizá estabas ocupado o simplemente querías tener tu espacio. No me preocupaba pensar que te habías olvidado de mí, porque sabía que volveríamos a hablar. Eso sí, te extrañaba, y cuando regresabas me daba mucha ilusión volver a saber de ti.",
            "Cuando no hablábamos, a veces iba guardando las cosas que quería contarte. Incluso las apuntaba para no olvidarme de nada y tener temas de conversación cuando volviéramos a hablar. Podía ser cualquier tontería que me hubiera pasado, algo que había visto, algo que me había llamado la atención o simplemente una idea que se me había ocurrido. Me gustaba compartir contigo hasta las cosas más pequeñas de mi día.",
            "Muchas veces veía algo gracioso, bonito o interesante y mi primer pensamiento era que tenía que enseñártelo. A veces encontraba cualquier tontería y ya estaba pensando en cómo compartirla contigo. Me gustaba que fueras una de las primeras personas con las que quería compartir lo que veía, incluso cuando no tenía ninguna importancia. Supongo que, de alguna manera, quería que formaras parte hasta de esos pequeños momentos en los que no estabas presente.",
            "Lo que teníamos me parecía una conexión tan especial. Nunca antes había sentido algo igual con alguien. Siempre sentí que eras diferente a los demás chicos que había conocido. Había algo en tu forma de ser, de pensar y de tratarme que me hacía verte de una manera especial.",
            "Admiraba mucho tu inteligencia, tu curiosidad y esa manera que tenías de interesarte por tantas cosas. Pero también había algo que valoraba muchísimo: tu deseo de conocerme. Yo era bastante tímida y a veces me costaba iniciar conversaciones o mostrarme tal como era. Sentía que muchas personas podían aburrirse de eso o perder el interés antes de llegar a conocerme de verdad. Sin embargo, tú quisiste acercarte a mí, conocer mi forma de ser y descubrir poco a poco quién era.",
            "Claro que no fue algo inmediato. Me tomó tiempo agarrar confianza contigo; al principio todavía era tímida, me daba vergüenza decir ciertas cosas y no siempre sabía cómo expresarme. Pero, con el paso del tiempo, fui soltándome poco a poco. Cada conversación, cada broma y cada momento compartido me ayudaban a sentirme más cómoda contigo. Hasta que llegó un punto en el que podía mostrarte partes de mí que al principio me costaba tanto enseñar.",
            "Me interesaba todo lo que tuviera que ver contigo. Quería conocer tu mundo, saber cómo era tu vida, qué cosas hacías, qué te gustaba, qué pensabas y cómo habías llegado a ser la persona que eras. Me daba curiosidad conocer tu infancia, tus experiencias, tu familia, tus costumbres y hasta los detalles más pequeños de tu día. No necesitabas contarme algo extraordinario para que quisiera escucharte. Simplemente quería conocerte cada vez más, porque eras tú y todo lo relacionado contigo me parecía interesante.",
            "También quiero agradecerte por las veces que me ayudaste con mi timidez y mis miedos. Durante mucho tiempo sentía que las personas me estaban mirando constantemente, que todos podían estar juzgándome por lo que hacía o decía. Me costaba desenvolverme con naturalidad porque estaba demasiado pendiente de lo que los demás pudieran pensar de mí.",
            "Recuerdo que muchas veces me aconsejabas que no me importara tanto la opinión de los demás, que no dejara que lo que otras personas pensaran condicionara mi manera de ser. Quizá para ti eran consejos sencillos, pero para mí significaban mucho. Me ayudaban a cuestionar esos pensamientos y a intentar tener más confianza en mí misma.",
            "Hay varios consejos tuyos que quisiera recordar y mencionar, porque fueron más de los que puedo reunir ahora mismo. Pero no quiero dejar de reconocer que me ayudaste a enfrentar algunos de mis miedos y a mirar ciertas situaciones desde otra perspectiva. Me ayudaste a sentir que podía ser yo misma sin estar tan pendiente de cómo me veían los demás.",
            "Creo que una de las cosas más bonitas que descubrí durante nuestra relación fue que podía mostrar una parte de mí que antes mantenía bastante escondida. Pude ser más cariñosa, más expresiva y más detallista. Aprendí a demostrar lo que sentía, incluso cuando todavía me daba vergüenza hacerlo.",
            "También me hacía mucha ilusión poder cumplir esas pequeñas cosas que tantas veces hablábamos. Una de ellas era dormir juntos, algo que ambos queríamos y que imaginábamos con mucho cariño. Pensaba en lo bonito que sería tenerte a mi lado, poder quedarme contigo hasta dormirnos y despertar sabiendo que seguías ahí. Eran momentos sencillos, pero significaban mucho para mí porque eran cosas que quería experimentar contigo, no solamente imaginar.",
            "Desde que nos vimos en agosto, muchas veces me encontraba pensando en nuestro próximo encuentro. Recordaba cómo me habías abrazado y nuestro beso, y esperaba con muchas ansias volver a verte. Me imaginaba cómo sería tenerte otra vez frente a mí, qué regalo podría prepararte para la próxima vez y hasta qué serie podríamos ver después de terminar la tuya. También pensaba en las cosas que podría contarte para que nunca nos faltaran temas de conversación.",
            "Incluso me imaginaba conociendo algún día tu casa. Me daba curiosidad saber cómo era tu espacio, conocer un poquito más de tu vida y, por supuesto, probar la comida de tu mamá. Eran pequeñas ilusiones que tenía guardadas y que me hacían mucha emoción. No eran necesariamente grandes planes, pero eran cosas que quería vivir contigo.",
            "Habíamos hablado de volver a vernos, de viajar a Piura, de pasar tiempo juntos y de descansar. Me hacía ilusión pensar que todavía teníamos tantas experiencias por delante y que podríamos seguir creando recuerdos."
        ],
        photos: [
            {
                src: "fotos/4.mp4",
                type: "video",
                date: "video_memory.mp4",
                caption: "Un pedacito de lo que despertaste en mí.",
                afterParagraph: 6,
                align: "left",
                tilt: "tilt-left"
            },
            {
                src: "fotos/Captura de pantalla (1041).png",
                date: "recuerdo",
                caption: "Siempre presente en mis días.",
                afterParagraph: 14,
                align: "right",
                tilt: "tilt-right"
            }
        ]
    },
    {
        id: 5,
        number: "05",
        fileName: "05_lo_que_el_tiempo_no_se_lleva.html",
        title: "Lo que el tiempo no se lleva.",
        paragraphs: [
            "No importa que las cosas hayan terminado de esta manera. Fuiste mi primer novio y, aunque jamás imaginé que llegaría a tener uno, me alegra que hayas sido tú. Nunca pensé que alguien que conocí jugando llegaría a convertirse en una persona tan importante en mi vida, ni que compartiría tantas cosas con él. Me gustó vivir esa experiencia contigo, descubrir lo que era querer a alguien de esa manera y tener todos esos recuerdos que ahora forman parte de mi historia.",
            "Quizá no todo salió como alguna vez imaginamos, pero eso no hace que lo que vivimos pierda su valor. Me quedo con la alegría de haberte conocido y con el cariño que le tengo a aquella etapa de mi vida.",
            "Ahora que ya no hablamos como antes, ha habido momentos en los que te he extrañado muchísimo y otros en los que he estado bastante normal. Aun así, a veces me siento rara. Me han pasado cosas que me habría gustado contarte, y en ocasiones me he descubierto pensando en ti sin siquiera darme cuenta. Incluso he llegado a soñar contigo.",
            "Supongo que es extraño acostumbrarse a que alguien que formaba parte de tantos momentos de tu día ya no esté ahí para compartirlos. Hay cosas que todavía me recuerdan a ti y otras que simplemente me hacen pensar en lo mucho que me habría gustado contártelas."
        ],
        photos: [
            {
                src: "fotos/Captura de pantalla (1057).png",
                date: "recuerdo",
                caption: "Lo que el tiempo no se lleva.",
                afterParagraph: 2,
                align: "right",
                tilt: "tilt-right"
            }
        ]
    },
    {
        id: 6,
        number: "06",
        fileName: "06_incluso_despues_de_todo.html",
        title: "Incluso después de todo.",
        paragraphs: [
            "Esto es muy difícil.",
            "Todavía estoy intentando procesarlo todo. Me quedan tantas dudas, tantas cosas sin entender, que a veces tus palabras vuelven a mi mente una y otra vez. Y cada vez que lo hacen, siento algo extraño en el estómago; no son mariposas, es más bien esa sensación amarga que deja recordar algo que alguna vez te hizo inmensamente feliz y que ahora también consigue dolerte.",
            "Después de recordar todo lo que vivimos, no pude evitar sentirme feliz por un instante. Porque, a pesar de cómo terminaron las cosas, hubo un tiempo en el que de verdad fui feliz contigo. Y eso no puedo negarlo, ni siquiera ahora que recordarlo se ha vuelto tan doloroso.",
            "Como ya te dije antes, te extraño. Y todavía lo hago. Te encuentro en las cosas más pequeñas, en momentos que parecen no tener nada que ver contigo, pero que de alguna manera siempre terminan llevándome a ti. No sé si algún día dejaré de extrañarte; quizás simplemente aprenda a vivir con tu ausencia, a acostumbrarme a los días en los que ya no estás. Porque ahora mismo siento que algo me falta, como si hubieras dejado un espacio vacío en mí que no sé con qué llenar. A veces pienso que tú ya habrás encontrado la tranquilidad, que quizá todo esto dejó de pesarte y has vuelto a tu vida con normalidad. Qué envidia poder estar en ese lugar.",
            "¿Sabes? Hay algo de lo que me siento orgullosa, aunque suene extraño: de que me duela tanto. Porque ese dolor me recuerda que lo que sentí por ti fue real, que te amé de verdad y que, de alguna manera, todavía lo hago. Nunca imaginé que sería capaz de querer a alguien de esta manera. Siempre pensé que había una parte de mí que no sabía amar tan profundamente, hasta que llegaste tú y me demostraste lo contrario.",
            "Ahora todos me dicen: “Déjalo ir, supéralo, olvídalo”. Y qué fáciles parecen esas palabras cuando no fueron ellos quienes estuvieron ahí. Ellos no vieron la manera en que me mirabas, no escucharon cómo sonaba tu voz al otro lado de una llamada, no sintieron la calidez de tus abrazos ni conocieron todas esas pequeñas cosas que, sin darme cuenta, terminaron convirtiéndose en algunos de mis recuerdos más preciados.",
            "Por eso no entiendo cómo esperan que pueda mirar todo aquello como si hubiera sido cualquier cosa. ¿Cómo se supone que debo convencerme de que alguien que llegó a hacerme tan feliz ahora tiene que convertirse en un simple recuerdo? Quizá sigo aferrándome a algo que ya no tiene un lugar en tu vida, quizá estoy guardando esperanzas donde ya no queda nada que esperar. Pero, por una vez, quisiera que me dejaran equivocarme, que me permitieran sentir todo esto sin apresurarme a encontrar la manera de olvidarte.",
            "Porque yo no te elegí pensando en cuánto tiempo duraríamos, ni hice de mi cariño una cuenta de todo lo que recibiría a cambio. Te quise porque eras tú. Porque hubo algo en tu manera de ser, en tus miradas, en tu voz y en la forma en que me abrazabas que hizo que, entre tantas personas en el mundo, quisiera quedarme contigo.",
            "Cuando todo esto ocurrió, comencé a decir que el amor era un asco, que querer a alguien no valía la pena si al final terminaba doliendo tanto. Pero después entendí que estaba equivocada. El amor no es solamente tristeza, también es felicidad, ilusión, ternura y todas esas cosas bonitas que alguna vez pude experimentar contigo. Supongo que el problema es que no siempre tiene el final que una espera. A veces uno ama con la intención de quedarse y aun así termina teniendo que aprender a vivir sin la persona que quería a su lado.",
            "Y si de algo estoy segura es de que no me arrepiento de haberte amado. Si querer tanto a alguien significaba que algún día tendría que enfrentar una tristeza como esta, entonces acepto que ese fue el precio de haber vivido algo que, mientras duró, significó tanto para mí.",
            "Todavía hay una parte de mí que se niega a comprender lo que está pasando. Que sigue pensando que esto es solamente una pausa entre nosotros, un mal sueño del que en algún momento voy a despertar y todo volverá a ser como antes. Me cuesta aceptar que quizá no haya un después, que tal vez esta vez no exista un regreso ni una conversación que lo arregle todo.",
            "Y creo que eso es lo que más me duele: no solamente extrañarte, sino tener que aprender a despedirme de un futuro que alguna vez imaginé contigo.",
            "No sé si esto es una pausa o si verdaderamente es el final. Solo sé que yo todavía estoy aquí, intentando entender cómo algo que me hizo sentir tan viva puede convertirse, de pronto, en algo que tengo que aprender a recordar sin romperme un poquito por dentro.",
            "Aún sigo sintiéndome culpable. No sé si algún día conseguiré desprenderme de esa culpa o si, de alguna manera, siempre encontraré algo que reprocharme cuando piense en nosotros. Ojalá algún día puedas comprender, y sobre todo convencerte, de que de verdad me importabas y me importa mucho lo que sentías. Nunca quise hacerte daño, nunca fue mi intención convertirme en alguien que te hiciera sentir de esa manera.",
            "Incluso aquella persona cuyo nombre prefiero no mencionar llegó a verme llorar en clase en distintas ocasiones. Me preguntaba qué me pasaba y yo terminaba contándole la verdad. Me animaba a que intentara arreglar las cosas contigo, aunque yo no sabía cómo hacerlo, no encontraba las palabras ni la manera de acercarme a ti sin sentir que podía empeorarlo todo. Recuerdo que, al final, se despidió de mí y me dijo que se iría para que pudiera intentar solucionar las cosas contigo. Se había dado cuenta de cuánto te amaba.",
            "Cometí errores, lo sé. Y quizás ese sea uno de los pensamientos que más me persiguen: yo creía que podrías perdonarme, que algún día conseguirías creerme y entender que mis equivocaciones no significaban que no te amara. Porque todos nos equivocamos, nadie está libre de cometer errores. Nunca esperé que fuéramos perfectos, solo creí que, a pesar de nuestras imperfecciones, podríamos encontrar la manera de seguir eligiéndonos.",
            "Pero bueno, supongo que ahora solo me queda agradecerte.",
            "Gracias por enseñarme que era capaz de amar de esta manera, por hacerme feliz incluso en aquellos momentos en los que la vida no parecía tan amable conmigo. Gracias por preocuparte por mí, por estar presente, por tus esfuerzos, por escucharme cuando necesitaba hablar y por apoyarme incluso cuando yo misma no sabía cómo hacerlo. Gracias por enseñarme a quererme un poquito más, aunque todavía tenga días en los que me cueste recordarlo. Y, sobre todo, gracias por haberme amado alguna vez, por haberme elegido, aunque ahora nuestros caminos ya no parezcan dirigirse al mismo lugar.",
            "Recuerdo que una vez dijiste que eras egoísta por todo esto. Lo pensé bastante y, siendo sincera, creo que sí lo fuiste. Pero qué curioso, ¿no? Incluso después de pensarlo, incluso reconociéndolo, seguía amándote. Supongo que el cariño no desaparece automáticamente cuando una empieza a reconocer las cosas que también le dolieron.",
            "Estos días, en los que ya no hemos hablado, te he extrañado más de lo que quisiera admitir. Me han pasado tantas cosas que me habría gustado contarte. He tenido pensamientos, pequeños acontecimientos, momentos buenos y otros no tanto en los que mi primer impulso seguía siendo buscarte para compartirlos contigo. Pero ya no puedo hacerlo. Tengo que respetar lo que elegiste, aunque eso signifique quedarme con todas esas palabras que antes tenían un destinatario.",
            "Y hay algo que no sabía cómo explicar: además del vacío que dejaste, siento una especie de peso en el pecho, como si llevara conmigo una cantidad interminable de cosas que quisiera contarte y que ahora tengo que aprender a guardar. Es extraño acostumbrarse a tener tanto que decirle a alguien y, al mismo tiempo, saber que ya no tienes ese lugar desde el cual hacerlo.",
            "Si tuviera la oportunidad de volver a vivir nuestra historia, lo haría. Incluso si conociera de antemano cada uno de sus momentos, incluso si supiera exactamente cómo terminaría. Volvería a elegir cada conversación, cada risa, cada abrazo y cada instante que compartimos. Porque, a pesar de todo lo que hoy me duele, fui verdaderamente feliz contigo. Y no quisiera que un final triste consiguiera hacerme olvidar lo bonito que fue haber coincidido contigo.",
            "Y hay algo más que me cuesta admitir: siento envidia de todas esas personas que conocen y conocerán las pequeñas partes de tu vida a las que yo ya no tendré acceso. De quienes podrán saber cómo estuvo tu día, qué proyectos tienes en mente, qué cosas te emocionan, qué pensamientos pasan por tu cabeza y qué sentimientos guardas. Siento envidia de quienes podrán escucharte hablar de tus sueños, acompañarte en tus logros y descubrir esas nuevas versiones de ti que yo ya no podré conocer de cerca.",
            "Y quizás lo que más me duele es pensar que alguien más podrá experimentar lo que alguna vez fue mío. Podrá recibir tus abrazos, escuchar tu voz, conocer tus días buenos y malos, y descubrir cómo se siente ser amado por ti.",
            "Porque alguna vez fui yo quien ocupó ese lugar. Alguna vez fui yo a quien le contabas tus cosas, a quien buscabas para compartir tu día, a quien abrazabas y a quien elegías entre tantas personas.",
            "Y aunque sé que no puedo pedirte que ese lugar siga siendo mío, no puedo evitar extrañar lo que significaba tenerlo.",
            "Qué extraño es pasar de conocer tanto de alguien a tener que conformarse con no saber nada. De ser parte de sus días a convertirse en alguien que solamente puede preguntarse cómo le estará yendo.",
            "Quizás algún día deje de dolerme tanto. Quizás llegue el momento en el que pueda pensar en ti sin sentir esta nostalgia tan pesada. Pero, por ahora, todavía me cuesta aceptar que alguien que llegó a ser una parte tan importante de mi vida tenga que convertirse en alguien a quien solo podré recordar desde lejos.",
            "Me habría gustado que pudieras elegirme, que entre todas las posibilidades y todos los caminos, todavía quisieras que fuera yo. Pero no puedo obligar a nadie a quedarse, mucho menos a amarme. Y aunque me cueste aceptarlo, entiendo que el amor no puede exigirse, ni siquiera cuando una tiene tanto para dar.",
            "Perdón por haber creído que el amor podía contra todo. Crecí viendo historias en las que dos personas se amaban tanto que, de alguna manera, siempre encontraban el camino de regreso la una a la otra. Supongo que terminé creyendo que la vida también podía ser así. Que si dos personas se querían de verdad, eso sería suficiente para superar cualquier dificultad. Pero aprendí a la mala que no todas las historias tienen un final feliz, que a veces el amor existe y aun así no consigue hacer que dos personas permanezcan juntas.",
            "También quiero pedirte perdón por las veces en las que no fui tan cariñosa como me habría gustado. Había tantas cosas que quería demostrarte, tantas maneras en las que quería hacerte sentir amado, y siempre pensaba que todavía tendría tiempo para hacerlo. Creía que habría más oportunidades, más encuentros, más abrazos y más días para demostrarte todo aquello que a veces me costaba expresar. Pero el tiempo se terminó antes de que pudiera hacerlo.",
            "Espero haber sido una buena novia. Sé que tuve errores y que no siempre supe hacer las cosas de la mejor manera, pero de corazón espero haberte hecho feliz, aunque haya sido durante una pequeña parte de tu vida. Espero que, cuando recuerdes nuestra historia, también encuentres motivos para sonreír y no solamente razones para lamentar cómo terminó.",
            "Me habría gustado volver a verte una vez más. Poder abrazarte, mirarte y, por un momento, sentir que todavía estábamos bien. Me habría gustado que me consolaras, que me dijeras que todo estaría bien y que pudiera encontrar un poquito de tranquilidad entre tus brazos. Y qué extraño resulta todo esto, ¿no? Querer que te consuele precisamente la persona cuya ausencia te está haciendo sentir así. Qué contradictorio puede llegar a ser el amor: extrañar los brazos en los que una quisiera refugiarse, aun cuando sabe que ya no puede volver a ellos.",
            "Si alguna vez piensas en mí, si en algún momento algo te recuerda a nosotros, me gustaría que pensaras en mí con cariño. Recuerda que fui aquella chica a la que le gustaba Disney, que amaba los peluches, que era un poquito tímida y que quizás no siempre sabía cómo expresar lo que sentía. Pero también recuerda que fui alguien que aprendió a amar de una manera que nunca había imaginado, y que gran parte de ese aprendizaje ocurrió contigo. Quizás, incluso después de todo, una pequeña parte de esa chica siga guardándote cariño.",
            "Por mi parte, quiero conservar nuestros recuerdos. Quiero recordar las risas, las conversaciones, las miradas, los abrazos y todas esas pequeñas cosas que hicieron que nuestra historia fuera nuestra. Quiero quedarme con lo bonito, con aquello que alguna vez me hizo sentir afortunada de tenerte. No quiero que este final tenga el poder de reescribir todo lo que vivimos. Prefiero recordar lo felices que fuimos antes que permitir que nuestra última página se convierta en la única que recuerde.",
            "Todavía hay días en los que lloro y me cuesta encontrar la manera de sentirme bien. A veces pienso que no soy lo suficientemente fuerte para atravesar algo así, pero después recuerdo que todavía hay personas que me aman, que me acompañan y que siguen eligiéndome. Y por ellas, por mí misma y por todo lo que todavía me queda por vivir, voy a seguir adelante. Quizás me tome tiempo, quizás haya días en los que vuelva a extrañarte más de lo habitual, pero sé que poco a poco voy a encontrar la manera de estar bien. Me alegra que tú no tengas que atravesar este dolor de la misma manera, aunque no voy a mentir diciendo que no me habría gustado que también sintieras un poquito de lo que significó para mí perderte.",
            "Siempre decías que tenías miedo de hacerme daño. Bueno, al final sucedió. Y no te lo digo para hacerte sentir culpable, sino porque es parte de nuestra historia y no quiero fingir que no dolió. Pero, aun así, no puedo mirar hacia atrás y decir que todo fue malo. Me hiciste feliz, me hiciste sentir amada y me diste la oportunidad de descubrir que yo también era capaz de amar profundamente a alguien. Y eso, a pesar de todo, siempre tendrá un lugar especial en mí.",
            "Hay algo más que quisiera decirte. Espero que no permitas que lo que ocurrió entre nosotros te haga construir una imagen negativa de ti mismo. Recuerdo que alguna vez hablaste de ti con cierta dureza y no quisiera que, después de esto, te presentes ante alguien más enumerando únicamente tus defectos, como si no hubiera nada bueno en ti. No eres solamente tus errores, ni las veces en las que no supiste hacer las cosas bien. También tienes cualidades bonitas, tienes sentimientos, tienes sueños y tienes una parte de ti que merece ser reconocida. Edakzin o Cristopher no es solamente alguien que se equivocó; también es una persona con cosas buenas, con virtudes y con una humanidad que no desaparece por sus errores. Ojalá algún día puedas mirarte con un poquito más de comprensión.",
            "Y qué extraño que, incluso ahora, siga preocupándome por ti. Que después de todo lo ocurrido todavía desee que estés bien, que no seas demasiado duro contigo mismo y que encuentres motivos para ser feliz. Supongo que hay cariños que no desaparecen de un día para otro, incluso cuando ya no tienen un lugar al cual regresar.",
            "Finalmente, espero que encuentres tu verdadera felicidad. Que puedas construir una vida en la que te sientas tranquilo, que encuentres personas con quienes puedas ser tú mismo y que llegues a lugares en los que no tengas que sentirte obligado a permanecer. Espero que puedas cumplir tus proyectos, conocer nuevas versiones de ti y sentirte querido de la manera en que necesitas.",
            "Me habría gustado estar ahí para verlo, para acompañarte y ser parte de todo eso. Pero si tu felicidad se encuentra en un camino en el que yo ya no estoy, espero que aun así puedas encontrarla.",
            "Y aunque me duela, quiero que seas feliz.",
            "Quizás esa sea una de las últimas formas en las que puedo demostrarte que te quise: desearte cosas bonitas, incluso desde un lugar al que ya no puedo acompañarte."
        ],
        photos: [
            {
                src: "fotos/Captura de pantalla (1176).png",
                date: "recuerdo",
                caption: "Incluso después de todo.",
                afterParagraph: 9,
                align: "left",
                tilt: "tilt-left"
            }
        ]
    },
    {
        id: 7,
        number: "07",
        fileName: "07_una_ultima_pagina_para_ti.html",
        title: "Una última página para ti.",
        paragraphs: [
            "Bueno, llegaste hasta el final de la carta. Sinceramente, no pensé que fueras a leerla toda, pero si llegaste hasta aquí, gracias por tomarte el tiempo de hacerlo.",
            "No quiero seguir molestándote con mis textos largos, mis preguntas o todas esas cosas que a veces quisiera contarte. Simplemente voy a dejarte en paz para que puedas seguir con tu vida, buscar lo que quieres y encontrar aquello que te haga feliz.",
            "Supongo que también tengo que aprender a aceptar que puedes ser feliz sin que yo esté presente. Aunque me cueste, aunque una parte de mí hubiera querido seguir acompañándote y formar parte de tus días, entiendo que ahora las cosas son diferentes.",
            "No sé qué nos depara la vida ni si en algún momento volveremos a hablar. No sé si nuestros caminos volverán a cruzarse o si esta será la última vez que te escriba algo así. No quiero adelantarme a responder algo que ninguno de los dos sabe.",
            "Otra vez, gracias. Gracias por todo, por haberme elegido durante un tiempo y por haber compartido conmigo una parte de tu vida. La verdad es que tardé bastante en escribir esta carta porque no quería despedirme. Pero creo que es necesario hacerlo. Eres libre de hacer lo que quieras, ya no estas atado a mi y ya no te molestare.",
            "Y también quiero decirte que sigas con tus proyectos. Sigue con Yui  y con todo aquello que tengas en mente, aunque no sepa cuáles son todos tus planes ahora. No te rindas, ¿sí? Tú puedes. Por mi parte, seguiré apoyándote, aunque ya no esté presente para verlo. Tienes mi apoyo y seguiré orando por ti, a pesar de que tú no creas. Espero de corazón que te vaya bien y que puedas conseguir todo aquello por lo que tanto te esfuerzas.",
            "Y quizás, de vez en cuando, aparezcas en mis sueños. Tal vez ese sea el único lugar donde todavía podamos encontrarnos y donde, por un ratito, todo siga siendo como antes. Donde todavía podamos conversar, reír y ser felices como lo fuimos alguna vez.",
            "Pero bueno, ya acabó. Es momento de seguir, aunque me cueste y aunque todavía tenga muchas cosas que quisiera decirte.",
            "Cuídate mucho, ¿sí? Cuida también a tu mamá y a tu hermana. Y ten cuidado con las lluvias, he visto que está lloviendo bastante por allá. Espero que estén bien y que no les pase nada. De verdad, cuídate mucho.",
            "Y bueno, ahora sí, me despido de ti.",
            "Te amo mucho, mi gordo.",
            "Dame un ultimo besitoo",
            "Con amor, Hana."
        ],
        photos: []
    }
];

/* ==========================================================================
   ESTADO DE LA APLICACIÓN Y ELEMENTOS DEL DOM
   ========================================================================== */
let currentChapterIndex = 0;

const screens = {
    welcome: document.getElementById("screen-welcome"),
    intro: document.getElementById("screen-intro"),
    menu: document.getElementById("screen-menu"),
    reader: document.getElementById("screen-reader")
};

const btnOpenLetter = document.getElementById("btn-open-letter");
const btnToMenu = document.getElementById("btn-to-menu");
const introMessageEl = document.getElementById("intro-message");
const chaptersGridEl = document.getElementById("chapters-grid");

// Elementos del lector
const readerFilenameEl = document.getElementById("reader-filename");
const readerCodeCommentEl = document.getElementById("reader-code-comment");
const readerChapterNumEl = document.getElementById("reader-chapter-num");
const readerChapterTitleEl = document.getElementById("reader-chapter-title");
const readerBodyEl = document.getElementById("reader-body");
const btnBackMenu = document.getElementById("btn-back-menu");
const btnMenuCenter = document.getElementById("btn-menu-center");
const btnPrevChapter = document.getElementById("btn-prev-chapter");
const btnNextChapter = document.getElementById("btn-next-chapter");

// Elementos del Lightbox
const lightboxEl = document.getElementById("lightbox");
const lightboxImgEl = document.getElementById("lightbox-img");
const lightboxVideoEl = document.getElementById("lightbox-video");
const lightboxFilenameEl = document.getElementById("lightbox-filename");
const lightboxDateEl = document.getElementById("lightbox-date");
const lightboxCaptionEl = document.getElementById("lightbox-caption");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxBackdrop = document.querySelector(".lightbox-backdrop");

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    createAmbientStars();
    renderChapterCards();
    setupEventListeners();
});

/* ==========================================================================
   DESTELLOS DE FONDO SUTILES
   ========================================================================== */
function createAmbientStars() {
    const container = document.getElementById("stars-container");
    const symbols = ["✦", "✧", "⋆", "·"];
    const starCount = 26;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("span");
        star.className = "star-sparkle";
        star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.setProperty("--duration", `${3 + Math.random() * 5}s`);
        star.style.setProperty("--delay", `${Math.random() * 4}s`);
        container.appendChild(star);
    }
}

/* ==========================================================================
   NAVEGACIÓN ENTRE PANTALLAS CON TRANSICIÓN SUAVE
   ========================================================================== */
function switchScreen(targetScreen) {
    Object.values(screens).forEach((screen) => {
        screen.classList.remove("active");
        setTimeout(() => {
            if (!screen.classList.contains("active")) {
                screen.classList.add("hidden");
            }
        }, 450);
    });

    setTimeout(() => {
        targetScreen.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
        requestAnimationFrame(() => {
            targetScreen.classList.add("active");
        });
    }, 460);
}

/* ==========================================================================
   PANTALLA 2: EFECTO DE ESCRITURA EN TERMINAL
   ========================================================================== */
function playIntroTypewriter() {
    const message = "Tardé haciendo esta carta, ojalá la leas.";
    introMessageEl.textContent = "";
    btnToMenu.classList.remove("visible-btn");
    btnToMenu.classList.add("hidden-btn");

    let index = 0;
    const speed = 52;

    setTimeout(() => {
        const timer = setInterval(() => {
            if (index < message.length) {
                introMessageEl.textContent += message.charAt(index);
                index++;
            } else {
                clearInterval(timer);
                setTimeout(() => {
                    btnToMenu.classList.remove("hidden-btn");
                    btnToMenu.classList.add("visible-btn");
                }, 350);
            }
        }, speed);
    }, 550);
}

/* ==========================================================================
   PANTALLA 3: RENDERIZADO DE TARJETAS DE CAPÍTULOS
   ========================================================================== */
function renderChapterCards() {
    chaptersGridEl.innerHTML = "";

    CHAPTERS_DATA.forEach((chapter, index) => {
        const card = document.createElement("button");
        card.className = "chapter-card";
        card.setAttribute("type", "button");
        card.setAttribute("aria-label", `Abrir capítulo ${chapter.number}: ${chapter.title}`);

        card.innerHTML = `
            <div class="card-top">
                <span class="file-icon-box">
                    <svg class="file-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                    <span>file_${chapter.number}</span>
                </span>
                <span class="chapter-num">#${chapter.number}</span>
            </div>

            <h3 class="card-title">${chapter.title}</h3>

            <div class="card-bottom">
                <span>click_to_open()</span>
                <span>→</span>
            </div>
        `;

        card.addEventListener("click", () => openChapter(index));
        chaptersGridEl.appendChild(card);
    });
}

/* ==========================================================================
   PANTALLA 4: ABRIR Y RENDERIZAR UN CAPÍTULO ESPECÍFICO
   ========================================================================== */
function openChapter(index) {
    currentChapterIndex = index;
    const chapter = CHAPTERS_DATA[index];

    readerFilenameEl.textContent = chapter.fileName;
    readerCodeCommentEl.textContent = `// Chapter ${chapter.number}`;
    readerChapterNumEl.textContent = `CHAPTER ${chapter.number} / 07`;
    readerChapterTitleEl.textContent = chapter.title;

    readerBodyEl.innerHTML = "";
    const contentFlow = document.createElement("div");
    contentFlow.className = "clearfix";

    insertPhotosForPosition(contentFlow, chapter.photos, 0);

    chapter.paragraphs.forEach((paragraphText, pIndex) => {
        const p = document.createElement("p");
        p.className = "letter-paragraph";
        p.textContent = paragraphText;
        contentFlow.appendChild(p);

        insertPhotosForPosition(contentFlow, chapter.photos, pIndex + 1);
    });

    readerBodyEl.appendChild(contentFlow);

    btnPrevChapter.disabled = index === 0;
    btnNextChapter.disabled = index === CHAPTERS_DATA.length - 1;

    switchScreen(screens.reader);
}

function insertPhotosForPosition(container, photos, position) {
    if (!photos || photos.length === 0) return;

    const matchingPhotos = photos.filter((photo) => photo.afterParagraph === position);

    matchingPhotos.forEach((photo) => {
        const figure = document.createElement("figure");
        const alignClass = photo.align === "left" ? "float-left" : photo.align === "right" ? "float-right" : "";
        const tiltClass = photo.tilt || "tilt-right";
        const isVideo = photo.type === "video" || photo.src.toLowerCase().endsWith(".mp4");

        figure.className = `memory-polaroid ${alignClass} ${tiltClass}`;

        const imgWrapper = document.createElement("div");
        imgWrapper.className = "polaroid-img-wrapper";

        if (isVideo) {
            const video = document.createElement("video");
            video.src = photo.src;
            video.muted = true;
            video.loop = true;
            video.autoplay = true;
            video.playsInline = true;
            video.onerror = () => {
                imgWrapper.innerHTML = `
                    <div class="photo-placeholder">
                        <span class="icon">✦</span>
                        <span>[ ${photo.src} ]</span>
                        <span>video no encontrado</span>
                    </div>
                `;
            };
            imgWrapper.appendChild(video);
        } else {
            const img = document.createElement("img");
            img.src = photo.src;
            img.alt = photo.caption || "Fotografía de recuerdo";
            img.loading = "lazy";

            img.onerror = () => {
                imgWrapper.innerHTML = `
                    <div class="photo-placeholder">
                        <span class="icon">✦</span>
                        <span>[ ${photo.src} ]</span>
                        <span>foto no encontrada</span>
                    </div>
                `;
            };

            imgWrapper.appendChild(img);
        }

        const figcaption = document.createElement("figcaption");
        figcaption.className = "polaroid-footer";
        figcaption.innerHTML = `
            ${photo.date ? `<span class="polaroid-date">${photo.date}</span>` : ""}
            ${photo.caption ? `<p class="polaroid-caption">${photo.caption}</p>` : ""}
        `;

        figure.appendChild(imgWrapper);
        figure.appendChild(figcaption);

        figure.addEventListener("click", () => openLightbox(photo));

        container.appendChild(figure);
    });
}

/* ==========================================================================
   LIGHTBOX (AMPLIAR FOTOGRAFÍAS O VIDEOS)
   ========================================================================== */
function openLightbox(photo) {
    const isVideo = photo.type === "video" || photo.src.toLowerCase().endsWith(".mp4");

    if (isVideo && lightboxVideoEl) {
        lightboxImgEl.classList.add("hidden");
        lightboxImgEl.src = "";
        lightboxVideoEl.classList.remove("hidden");
        lightboxVideoEl.src = photo.src;
        lightboxVideoEl.play().catch(() => {});
    } else {
        if (lightboxVideoEl) {
            lightboxVideoEl.pause();
            lightboxVideoEl.classList.add("hidden");
            lightboxVideoEl.src = "";
        }
        lightboxImgEl.classList.remove("hidden");
        lightboxImgEl.src = photo.src;
    }

    lightboxFilenameEl.textContent = photo.src.split("/").pop().toUpperCase();
    lightboxDateEl.textContent = photo.date || "";
    lightboxCaptionEl.textContent = photo.caption || "";

    lightboxEl.classList.remove("hidden");
    requestAnimationFrame(() => {
        lightboxEl.classList.add("active");
    });
}

function closeLightbox() {
    lightboxEl.classList.remove("active");
    setTimeout(() => {
        lightboxEl.classList.add("hidden");
        lightboxImgEl.src = "";
        if (lightboxVideoEl) {
            lightboxVideoEl.pause();
            lightboxVideoEl.src = "";
        }
    }, 280);
}

/* ==========================================================================
   EVENTOS DE BOTONES Y TECLADO
   ========================================================================== */
function setupEventListeners() {
    btnOpenLetter.addEventListener("click", () => {
        switchScreen(screens.intro);
        playIntroTypewriter();
    });

    btnToMenu.addEventListener("click", () => {
        switchScreen(screens.menu);
    });

    btnBackMenu.addEventListener("click", () => {
        switchScreen(screens.menu);
    });

    btnMenuCenter.addEventListener("click", () => {
        switchScreen(screens.menu);
    });

    btnPrevChapter.addEventListener("click", () => {
        if (currentChapterIndex > 0) {
            openChapter(currentChapterIndex - 1);
        }
    });

    btnNextChapter.addEventListener("click", () => {
        if (currentChapterIndex < CHAPTERS_DATA.length - 1) {
            openChapter(currentChapterIndex + 1);
        }
    });

    lightboxCloseBtn.addEventListener("click", closeLightbox);
    lightboxBackdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !lightboxEl.classList.contains("hidden")) {
            closeLightbox();
        }
    });
}