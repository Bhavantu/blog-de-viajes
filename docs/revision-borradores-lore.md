# Revisión de borradores de Lore

Este archivo es para Lore y para el Claude con el que trabaja. Tiene dos partes:

1. **Pendientes por artículo.** Lo que falta en cada borrador. Se tacha a medida que se resuelve.
2. **Errores que encontramos.** Lo que Santi tuvo que corregir en borradores anteriores. Sirve como lista de control para que los próximos borradores lleguen ya corregidos.

## Instrucciones para Claude

- Leé este archivo antes de trabajar en un borrador, junto con `CLAUDE.md`, `docs/guia-estilo-blogcito.md` y `docs/plantilla-articulo.md`.
- Trabajá los pendientes del artículo que toque. Cuando resuelvas uno, marcalo con `[x]` y agregá la fecha y cómo se resolvió en una línea (por ejemplo: `[x] ... Resuelto el 12/11: Lore confirmó que...`).
- Lo que solo Lore sabe (qué vivimos, qué pagamos, dónde comimos) se le pregunta a ella. Si no se acuerda, no se inventa: se saca del texto o queda como [VERIFICAR].
- Antes de abrir o actualizar el pull request, recorré la parte 2 completa sobre el borrador y corregí lo que aparezca.
- Si encontrás un error nuevo que se repite, sumalo al final de la parte 2.
- Ramas y PR: según la sección "Ramas, borradores y deploy previews" de `CLAUDE.md`. Con la cuenta de Lore nunca se hace push ni merge a main: se trabaja en la rama del borrador, se pushea la rama y se usa el PR en borrador.

---

## Parte 1. Pendientes por artículo

### Furongzhen (`src/pages/diario/furongzhen-que-ver.md`, rama `borrador/furongzhen-que-ver`, PR #126)

Ya corregido por Santi el 10/11/2026 (no hace falta tocarlo): voseo ("podés", "te quedás"), una o dos noches (nos quedamos dos, con una bien planificada alcanza), Jianghu dentro del recinto, entrada a 98 CNY (USD 14,98), precios con yuanes primero, ropa tradicional miao, la foto de Xi Jinping, los 818 años (pasó a "más de 800 años, hasta 1729"), sede de los tusi y traslado a Laosicheng en 1135, hogares reemplazados por el censo de 2010, y los otros tres hoteles con "No nos quedamos".

**Fotos**
- [x] Sumar fotos propias con epígrafe que incluya el nombre del lugar, en cada sección, y la portada (`main_image`). Resuelto el 12/11 por Santi con `/fotos`: 18 fotos en el cuerpo (tres pares de verticales) y portada de día con la cascada.
- [x] En "Nuestra experiencia" dice "sacamos fotos en varios de los puntos iluminados que compartiré a continuación". Resuelto el 12/11: justo después va el par de fotos de Lore con el traje miao (en el puesto y de noche en el puente Tuwang).

**Datos para confirmar con Lore (si no se confirman, se sacan)**
- [x] Que adolescentes y personas mayores pagan menos la entrada. Resuelto el 11/11: Lore lo confirmó (además una guía de viajes lo indica: 54 CNY para 14 a 18 y 60 a 65 años sobre un adulto de 108 CNY); se deja como está. Aparece en la tabla de datos, en la tabla de costos y en la pregunta frecuente de la entrada.
- [x] Horario del recinto, de 8:00 a 24:00. Resuelto el 11/11: Lore confirmó que es de 8:00 a 24:00 (es lo que vieron ellos); se deja el texto. La ficha de Klook dice de 7:30 a 23:59.
- [x] "En verano se enciende antes" (pregunta frecuente de la cascada). Resuelto el 11/11: Lore pidió sacarlo; la FAQ quedó "Hacia las 19:00 en octubre. Confirmalo en la entrada el día que vayas".
- [x] "La cascada va más fuerte de junio a septiembre" (pregunta frecuente de la mejor época). La tabla de datos solo dice que baja de diciembre a febrero. Resuelto el 11/11: Lore pidió sacarlo (una guía de viajes incluso dice que julio y agosto traen crecidas con agua turbia); la FAQ quedó solo con "baja mucho entre diciembre y febrero".
- [x] "Hay más de diez salidas por día" del tren desde Zhangjiajie. Resuelto el 11/11: confirmado en la guía de transporte de China Discovery (más de 10 trenes por día entre Zhangjiajie West y Furongzhen); se deja el texto.
- [x] El taxi de la estación al pueblo a 15-25 CNY. Resuelto el 11/11: no lo tomaron. Se cambió por el dato de la guía de transporte de Trip.com (unos 20 CNY, USD 3, EUR 2,6) diciendo que no lo tomaron y que les pasaron a buscar.
- [x] Arroz con verduras (16 CNY) y arroz con pollo (20 CNY) de la tabla de costos: dónde los comimos. Resuelto el 11/11: Lore confirmó el arroz con verduras; lo otro eran fideos con carne (20 CNY), en un restaurante con vista al río, sin nombre (no es relevante). La fila pasó a "Fideos con carne". Si fue en un lugar con nombre, sumarlo en "Qué comer".
- [x] Llegada a Jianghu (resuelto el 11/11: Lore confirmó que el auto los llevó primero a la entrada del recinto, donde escanearon QR y pasaportes, y después los dejó en la calle del hotel; ahora los dos textos coinciden): en "Nuestra experiencia" el auto nos lleva hasta la entrada del recinto, donde escanean el QR, y en "Dónde quedarse" el auto nos deja en la calle del hotel. Contar cómo fue en un solo lugar y que el otro coincida.
- [x] Jianghu: cuánto pagamos por noche. Resuelto el 11/11: Lore confirmó USD 18 por noche; el texto pasó de "desde unos 120 CNY" a "pagamos unos 120 CNY (USD 18, EUR 16) por noche".
- [x] Cambio de nombre de Wangcun a Furongzhen (resuelto el 11/11: no hay fuente firme, dos medios chinos dicen 2007 y páginas de Hunan dicen 1997; se cambió por "años después" y se sacó el [VERIFICAR]): el texto dice 2007, pero dos páginas del gobierno de Hunan dicen 1997. Quedó marcado [VERIFICAR]. Si no se encuentra una fuente firme, cambiar por "años después" y sacar el año.

**Estructura (ver `docs/plantilla-articulo.md`)**
- [x] Índice "En este artículo". Resuelto el 11/11: no hace falta tocar nada, BlogPostLayout genera solo el índice a partir de los H2 y H3.
- [x] Sección "Qué saltearíamos". Resuelto el 11/11: Lore pidió sacar esa idea; se eliminó "no nos saltearíamos nada" de la apertura y de "Nuestra experiencia", y no hay sección de "Qué saltearíamos".
- [x] Sección "Lo que nos gustó, lo que no y ¿vale la pena?" (resuelto el 11/11: se agregó antes de las preguntas frecuentes; lo que nos costó es el recinto laberíntico y leer el mapa, con el Palacio Tusi como ejemplo), con algo que no nos gustó o nos costó (la gente a la tarde, las escaleras con valija, lo que sea).
- [ ] Seguro de viaje en "Antes de ir a Furongzhen". Parcial el 11/11: se sumó la línea "contratalo antes de salir", sin link porque todavía no hay seguro de afiliado; cuando haya, agregar el URL directo en esa línea.
- [ ] Recuadro 🎒 del principio: enlazar a la guía pilar de China cuando esté publicada (ver `docs/mapa-cluster-china.md`).
- [x] Bloque "Si tenés poco tiempo" (resuelto el 11/11: quedaron tres, Presupuesto = Jianghu, Confort = Huayangnianhua Inn y Con vista a la cascada = Tuwang Palace; Furong Town and Slow Yueshe queda solo en "Dónde quedarse", por estar fuera del recinto): la guía pide tres alojamientos (económico, medio, alto) con estrellas. Hoy hay cuatro en dos grupos.
- [ ] "Más guías de China": sumar los satélites que se vayan publicando.

**Redacción**
- [x] Primer párrafo de "Un pueblo colgado de una cascada": "etnia Tujia" se repite dos veces en la misma oración. Resuelto el 11/11: la primera mención pasó a "casas tujia".
- [x] Frases largas sin puntos ni comas, para partirlas (resuelto el 11/11: se agregaron puntos y comas, sin cambiar las palabras):
  - "Como nos quedábamos dos noches el primer día aprovechamos para caminar con calma, conocer y probar el famoso tofu de arroz, "mi doufu" fuimos al local más icónico…"
  - "la pasarela es divertida pasamos por detrás varias veces…"
  - "acá vimos "El llanto de la novia" la previa de una boda tujia alrededor de las 14:30" (le falta el punto final).
- [x] La entrada se explica cinco veces (intro, resumen rápido, tabla de datos, después de los trenes y FAQ). Dejar el detalle en la tabla y en un solo párrafo, y en el resto solo el precio. Resuelto el 11/11: la intro ya no repite el precio, el resumen rápido deja solo el precio, y el párrafo posterior a los trenes deja solo el link; el detalle queda en la tabla y la FAQ.

**Después del borrador**
- [x] `docs/mapa-cluster-china.md` (resuelto el 11/11 para la fila de Furongzhen y el gancho de Kunming; quedan otras filas con "por libre" de otros artículos): el slug queda `furongzhen-que-ver` (no `furongzhen-por-libre`) y el alojamiento es Jianghu (no Wangxiansheng Homestay).
- [x] Kunming (resuelto el 11/11, Lore confirmó): se agregó la anécdota del disfraz en la sección del Pueblo de las Etnias, con link a `/diario/furongzhen-que-ver/`; sale publicada junto con esta guía. Texto original del pendiente: en la sección del Pueblo de las Etnias se puede sumar que Lore quería disfrazarse y no lo hizo, y que en Furongzhen se animó con la ropa miao, con link a esta guía cuando se publique. Lo confirma Lore.
- [ ] Traducción al inglés, cuando el español quede cerrado.
- [ ] Pasar el PR #126 a "Ready for review" y avisar a Santi.

### Amed (`src/pages/diario/que-hacer-amed-que-ver-guia-presupuesto.md` y su traducción `src/pages/en/journal/what-to-do-amed-bali-real-guide-budget.md`)

Es el post con más chances de generar ingresos pronto: en Search Console está en posición 9 a 10 para "qué hacer en Amed" y "qué ver en Amed". Revisión de Santi y Claude del 12/11/2026. Todo lo que se cambie en español se pasa también a la traducción.

Publicado el 13/11 (PR #129, mergeado): bloque "Si tenés poco tiempo" antes de la Introducción, con los tres hoteles de la tabla de costos: Bali Yogi Amed (económico), Valomia Beachfront (medio) y Surya Amed Beach (alto), con los precios que ya tenía el post.

**Para Lore (lo que solo ella sabe)** — actualizado el 15/11/2026. Mandar las respuestas a Santi, que las pasa al post con Claude Code; las fotos van a Drive, en `fotos/amed`.
- [x] ~~¿Dónde nos quedamos en los 15 días en Amed?~~ Decidido por Santi el 12/11/2026: en este post no se dice en qué alojamiento nos quedamos, así que el bloque va sin "Nos quedamos acá".
- [ ] Confirmar que los nombres de los hoteles del bloque son esos: Bali Yogi Amed, Valomia Beachfront y Surya Amed Beach (salieron de los links de Booking).
- [ ] **Cómo llegar a Amed** (hoy el post no lo dice): desde dónde fuimos, en qué (chofer, Grab, bus), cuánto tardamos y cuánto pagamos.
- [ ] **Cuándo ir**: en qué mes estuvimos y cómo estaban el mar y el clima. Si sabés de la temporada de lluvias por experiencia o por lo que nos contaron, decí cuál de las dos.
- [ ] Tours de snorkel: ¿hicimos alguno de los dos de GetYourGuide que están en el post (barco por los 3 puntos con el templo submarino, o snorkel con pesca y cocina)? Si sí, contá cómo fue; si no, queda como está.
- [x] ~~Confirmar de dónde es la foto `heavens-door-mount-agung.webp`.~~ Resuelto el 15/11: es de **Lahangan Sweet**, no de Lempuyang (lo aclaró Santi). Va en esa sección, en el PR #140. Pura Lempuyang sigue sin foto: si hay fotos propias de Lempuyang, subirlas a `fotos/amed`.
- [ ] Confirmar si la portada (`mount-agung.webp`) es el Agung **visto desde Amed**: si es así, se repite en la sección "Senderismo en volcanes", que hoy no tiene foto.
- [ ] Fotos de **Tirta Gangga** (las carpas koi, los senderos de piedra), si las hay: subirlas a `fotos/amed`. Es la única sección de templos sin foto.
- [ ] Secciones "Lo que nos gustó, lo que no y ¿vale la pena?" y "Qué saltearíamos" (si hay algo): faltan y solo las puede escribir Lore.

**De Santi**
- [ ] Fotos de snorkel de la GoPro (Jemeluk, Lipah, el naufragio japonés) en `fotos/amed`: es el tramo más largo sin foto (1.443 palabras). Con la foto de las puertas (ya puesta en Lahangan Sweet), 4 de snorkel y la del Agung, el post llega a 12 fotos, una cada 366 palabras (la mediana del blog es 360).

**Mejoras de texto y estructura (se pueden hacer con Claude)**
- [x] (Hecho el 12/11 en PR #129.) La experiencia aparece tarde: el post arranca con "Hace años tenía el sueño de viajar a Bali" y los "15 días" recién aparecen en "Circuitos turísticos". Llevar a los primeros párrafos cuánto tiempo estuvimos, dónde nos quedamos y el consejo clave (por ejemplo, el de los cajeros sin efectivo).
- [x] (Hecho el 15/11 en PR #140.) Título: "Qué hacer en Amed, Bali: snorkel, qué ver y presupuesto (15 días) 2026". En el mismo PR: descripción con los 15 días, dos precios en dólares corregidos, la altura del Agung ("unos 3.000 metros"), los encabezados "¿Dónde queda Amed?" y "¿Cómo es Amed y por qué nos quedamos 15 días?" (sin "slow travelers") y la foto de Lempuyang.
- [ ] (Airalo hecho el 12/11 en PR #129; falta el seguro de viaje.) Afiliados que faltan en "Todo lo que necesitás saber antes de ir": eSIM de Airalo (link de Impact de siempre) y seguro de viaje (cuando haya afiliado). Evaluar un traslado desde Ubud o el aeropuerto.
- [x] (Hecho el 12/11 en PR #129; los tips de equipo de snorkel quedaron en su lugar con otro título.) Preguntas frecuentes: están como viñetas en dos lugares ("Preguntas frecuentes de snorkel" y "Preguntas frecuentes"). Pasarlas a una sola sección al final, con cada pregunta como H3.
- [x] (Hecho el 12/11 en PR #129.) Costos: hay 4 secciones H2 seguidas sobre costos y presupuesto. Unirlas en una ("¿Cuánto cuesta Amed? Precios 2026") con las tablas adentro. En la tabla los USD van con punto ("8.36"): pasarlos a coma, como en el resto del blog.
- [ ] (Texto corregido el 12/11 en PR #138; falta el descargable a cambio del mail.) Calculadora: el texto promete que el presupuesto llega "al mail en formato Excel" (y dice "recinir"), pero solo se descarga un CSV. Corregir el texto ya y, más adelante, convertirla en un descargable a cambio del mail. La versión en inglés del post linkea a la calculadora en español.
- [ ] Más adelante, satélites: "Snorkel en Amed", "Dónde quedarse en Amed" y "Excursiones desde Amed". No dividir el post todavía.

---

### Pandas en Chengdu (`src/pages/diario/pandas-chengdu.md`, rama `borrador/pandas-chengdu`)

- [x] ~~Fotos con epígrafe y portada (`main_image`)~~: fotos en el cuerpo y portada con dos pandas jugando (9/12). Sin fotos donde se vea a Lore de frente (pedido del 9/12); con la de Lore de espaldas mirando pandas en "¿Vale la pena?". Retocadas con contraste y nitidez suaves; los originales de Drive no se tocaron.
- [x] Sumado a "Más guías de China" de Kunming, Furongzhen y Zhangjiajie (ES y EN), y traducción al inglés en `src/pages/en/journal/chengdu-panda-base.md` (9/12).
- [x] Fotos (9/12): la de `Pandacachorro1` es un panda joven (confirmado por Santi). Las fotos de Hua Hua de Drive (`huahua.jpg`, `huahuaconotros.jpg`) son de panda-q.com, con todos los derechos reservados: no se usan. En su lugar va un video oficial de iPanda embebido (9/12).
- [x] Fecha actualizada al 9/12 (se vuelve a ajustar si se publica otro día).
- [x] Título: sin "errores a evitar" (9/12, decisión de Lore: son consejos para disfrutar la visita). Queda "Pandas en Chengdu: entradas, horarios y consejos para la visita".
- [x] La sección pasa a "Lo que nos gustó y ¿vale la pena?" (9/12): la fila de Hua Hua no fue algo malo ("nos parece bien que la panda salga cuando quiera"). Si Lore quiere sumar un "lo que no", se agrega.
- [x] (Queda así para este artículo, decisión de Santi del 9/12.) "Si tenés poco tiempo" es un H2 con un resumen y la tarjeta va aparte con su propio título; en Zhangjiajie el bloque es la tarjeta ("Si tenés poco tiempo: dónde quedarte") y el resumen va como "Resumen rápido". Unificar.
- [x] "Vimos casi todo" en todo el artículo (9/12).
- [x] Villa n.º 6: según el aviso oficial de la base (panda.org.cn), lo que cierra los lunes es la villa, no la puerta (9/12).
- [x] Oración del robot peluche separada con punto (9/12).
- [x] Preguntas frecuentes: quedan la de la puerta y la de los cachorros; salen hora, precio y zoológico, que repetían el cuerpo (9/12).
- [x] "Antes de ir" con Airalo (lo usamos en el viaje), Alipay y sol y agua (9/12). Seguro de viaje: todavía no tenemos programa.
- [x] Al pasar la rama a `main` (8/12): tarjetas con el formato nuevo (la descripción no pasa por debajo del botón), Zhangjiajie en "Más guías de China", total de la tabla en USD 12,68 (8,21 + 4,47) y precios de la tarjeta con el formato "USD 16 / EUR 14".
- [ ] Recuadro hacia la guía pilar de China cuando exista.
- [x] Alojamientos: Smiley's Long Time No See Hostel (donde nos quedamos) no se recomienda. Resuelto el 4/12: Lore eligió POSHPACKER, Xiyue · Guanyu y Atour Kuanzhai Alley.

### Qué ver en Chengdu (`src/pages/diario/que-ver-chengdu.md`, rama `claude/project-thread-p7zyhc`)

Pasado al repo el 11/12 desde el borrador de Lore en Claude Docs (Lore ya hizo todas sus correcciones).

- [x] Links de entradas, trenes y hoteles con el ID de Blogcito, sin nombrar al comercio en el texto (11/12). Cuentan cuando se mergee el PR #157.
- [x] Precios con yuanes primero y tabla de costos con columnas CNY, USD, EUR y nota (11/12). Ópera unificada con su artículo: 78 CNY (USD 11,69); bus de pandas como en su artículo: USD 4,47.
- [x] Sin promesas sin link (11/12): sale la frase del link al artículo de la ópera y "que viene en la próxima guía" de Chongqing.
- [x] Mapa (12/12): propio, en `public/mapas/chengdu.html`, con 21 lugares y filtro por día. Los mismos puntos quedan en `docs/mapas/chengdu.kml`, por si se quiere importar a Google My Maps. Faltan en el mapa Su Shan Miansushi y los tres hoteles (no encontramos la ubicación exacta).
- [x] Fotos (12/12): la carpeta `fotos/Chengdu` de Drive está vacía, así que se usaron fotos de las carpetas de la ópera y de los pandas: 5 en el cuerpo y la portada (Lore en las flores violetas de la base de pandas).
- [x] Fotos de Lore (13/12): de las 50 de `fotos/Chengdu` entraron 15, ubicadas por el GPS de cada foto: Chunxi Road (panda del IFS, tienda de robots, pantalla 3D), Parque de la Gente (portal y anuncios del mercado de novios, sin caras), templo Wuhou, templo Wenshu, Wenshufang al atardecer, Su Shan Miansushi, Monte Qingcheng (entrada, sendero, templo en el bosque, Lore y Santi en el Pabellón de Laojun, vista desde la cima) y el mapa del metro. Sale la calle al atardecer sin ubicar (IMG_1802). No hay fotos de Kuanzhai ni de las cintas de Jinli.
- [x] Apertura de los pandas (13/12): el itinerario decía 7:00 y el artículo de pandas, 7:30 u 8:00 según la época. Quedó "a la apertura".
- [x] Portada (13/12): a pedido de Santi sale la de Lore en las flores; va la pantalla 3D con pandas de Chunxi Road (IMG_1832), que sale del cuerpo para no repetirla. Santi va a sumar fotos de su cámara: si hay una mejor, se cambia.
- [x] Traducción al inglés (13/12): `/en/journal/what-to-see-chengdu/`, con el mapa en inglés (`/mapas/chengdu.html?lang=en`).
- [x] Link al artículo de la ópera (12/12): en la sección de la ópera y en "Más guías de China".
- [ ] Seguro de viaje en "Antes de ir": todavía no tenemos programa.
- [ ] Recuadro hacia la guía pilar de China cuando exista.
- [x] Publicado el 13/12 (PR #161), con Chengdu y la ópera en "Más guías de China" de Kunming, Furongzhen, Zhangjiajie y pandas (ES y EN; en inglés, al original en español). Falta: indexación en Search Console y traducción al inglés.

### Ópera de Sichuan (`src/pages/diario/opera-de-sichuan-chengdu.md`, rama `borrador-opera-de-sichuan-chengdu`)

- [x] **Publicado en español el 12/12 (PR #159) como estaba,** por pedido de Santi, para que empiece a posicionar.
- [ ] **Mejorar la ópera, ya publicada (pedido de Santi, 11/12):** Santi va a pasar fotos de su cámara (mejor calidad que las del celular y capturas de video que hay hoy) para reemplazar las actuales, y la portada se rehace con una de ellas. Lore: si querés que se mejore algo del texto, anotalo acá.
- [x] Fotos y portada (11/12): elegidas por Santi/Claude de las 14 de Drive (`fotos/Opera de sichuan`) y puestas en su lugar: escenario (cantante), tetera de pico largo + té en gaiwan (par), sombras con las manos, plumas de faisán, títere con cintas, cambio de máscaras y carteles de la escalera. Portada: recorte de la foto del cambio de máscaras (máscara de panda). Lore: confirmar que la foto de los carteles es la entrada del teatro y que el títere con cintas es del número de títeres de varilla. No se usó la foto de los músicos (parece el escenario de la calle peatonal, no la función) ni las de Lore en la mesa.
- [x] Corregido: la primera frase decía "la ópera china" y el artículo habla de la ópera de Sichuan; el link de Shu Feng Ya Yun llevaba a un tour en bicicleta por Pekín (se sacó el link y queda el nombre).
- [x] Epígrafes confirmados por Lore (10/12): la foto de los carteles es la entrada del teatro y el títere con cintas es del número de títeres de varilla. También le parece bien el resto de los cambios de Santi.
- [ ] Link de Shu Feng Ya Yun: el link de GetYourGuide que se sacó (`/chengdu-l1697/tour-en-bicicleta-de-3-horas-por-pekin-despues-del-anochecer-t14788/`) sí es la entrada a Shu Feng Ya Yun: el slug dice "bicicleta por Pekín", pero la página es la de la ópera (visto el 10/12). Lore lo charla con Santi y cree que lo deja.
- [ ] Fuente de las 454 casas de té de 1909 y las "más de 20.000" de hoy: las dos cifras salen de una nota de Xinhua publicada en People's Daily Online (10/6/2024): https://en.people.cn/n3/2024/0610/c90000-20179675.html. Falta que Lore decida si se cita.
- [x] Link a "Qué ver en Chengdu" (13/12): en el recuadro 🎒 del principio y en "Más guías de China".
- [x] Sumado a "Más guías de China" de los demás artículos de China (13/12, con Qué ver en Chengdu).
- [x] Versión en inglés (13/12): `/en/journal/sichuan-opera-chengdu/`.

## Parte 2. Errores que encontramos (revisar en cada borrador)

1. **Voseo con tilde.** "Podés", "tenés", "te quedás", "llegás". "Podes" sin tilde y "te quedas" son errores. El subjuntivo con forma de tú ("acuerdes", "debas") está bien y no se corrige.
2. **El mismo dato igual en todo el artículo.** Noches que nos quedamos, precio de la entrada, ubicación del hotel, horarios. Si la recomendación es distinta de lo que hicimos, explicarlo ("nos quedamos dos, pero con una alcanza").
3. **Precios con la moneda local primero.** Formato "98 CNY (USD 14,98 o unos EUR 13)". Decimales con coma. Si el precio estaba en USD (Trip.com), poner los yuanes aproximados con "unos". Indicar el mes de los precios.
4. **El alojamiento donde nos quedamos va marcado y contado.** "Nos quedamos acá", cuántas noches, cuánto pagamos y qué nos gustó y qué no. En los demás no hace falta escribir "No nos quedamos" (regla cambiada el 11/11/2026).
5. **Datos históricos y de terceros con fuente.** Fechas, cifras, años de gobierno, población: verificarlos o marcarlos [VERIFICAR]. No usar "según las guías" o "según medios" sin decir cuál. Preferir cifras de fuentes oficiales (por ejemplo, un censo) a las de blogs turísticos.
6. **Lo que nos contaron no es lo que pasó.** Si nos mostraron una foto o nos contaron algo, escribirlo así ("nos mostraron una foto de…"), sin afirmarlo como hecho.
7. **Nombres de etnias, lugares y personas correctos.** Ojo con mezclar tujia y miao, o lugares parecidos.
8. **No prometer lo que no está.** Fotos "a continuación", artículos "que vamos a publicar" sin link, secciones que no existen.
9. **Superlativos solo si son de Lore.** Los que Lore escribe en sus notas o borradores quedan como están. Claude no agrega superlativos por su cuenta ("al 100%", "increíble", "absolutamente") ni los suma al corregir o completar un texto. Lo mismo con las frases de folleto ("un paraíso escondido", "un rincón donde el tiempo se detiene"): las de Lore quedan, Claude no agrega ninguna (regla cambiada el 12/11/2026).
10. **Estructura según la plantilla.** Índice, "Nuestra experiencia", seguro de viaje en "Antes de ir", "Más guías de [destino]" y recuadro hacia la guía pilar. Las piezas "si aplica" ("Qué saltearíamos", "Lo que nos gustó, lo que no y ¿vale la pena?", preguntas frecuentes, "¿Para quién es?") van solo si aportan algo; si van, las preguntas frecuentes llevan cada pregunta como H3 (regla cambiada el 12/11/2026).
11. **Frases cortas y con puntuación.** Releer los párrafos de experiencia: ahí suelen quedar frases pegadas sin punto o sin coma.
12. **Lista final en el PR.** En la descripción del PR, listar lo que quedó como [VERIFICAR] y lo que falta (por ejemplo, fotos).
13. **Bloque "Si tenés poco tiempo" solo cuando el lector está eligiendo dónde dormir** (dónde quedarse, guía pilar, "qué hacer" de un lugar donde se hace noche, itinerarios) y en formato compacto: cada alojamiento en una fila con nombre, etiqueta y botón "Ver alojamiento" en la misma línea, y debajo del nombre una línea con categoría y precio que nunca pasa por debajo del botón (formato cambiado el 8/12/2026). Sin títulos por grupo ni espacios grandes. Modelo: el bloque de Furongzhen.
14. **Tablas.** Observaciones de pocas palabras (el detalle va en el texto) y los conceptos con link natural (entrada, tren, alojamiento, sección del artículo) enlazados.
