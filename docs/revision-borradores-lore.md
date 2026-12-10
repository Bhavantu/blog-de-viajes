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

### Qué hacer en Ubud en 3 días (`src/pages/diario/que-hacer-ubud-3-dias.md`, borrador del 10/12/2026)

Satélite de la guía de Ubud, armado con lo que ya estaba en la guía. Lo marcado "(a completar por Lore)" en el texto es lo que solo sabe Lore.

- [ ] Una o dos frases en la apertura con lo que más nos marcó de Ubud.
- [ ] Noches en Anugrah Twin y en D'tepi, y cuánto pagamos en cada uno (también va en la tarjeta de Anugrah Twin).
- [ ] Algo que nos pasó en el Monkey Forest.
- [ ] Dónde almorzamos o un warung del centro para recomendar.
- [ ] Noche del día 2: qué hicimos o qué recomendamos.
- [ ] En qué templo hicimos el ritual de purificación y qué sentimos.
- [ ] Confirmar que fuimos a Ulu Petanu y cómo nos movimos.
- [ ] Jatiluwih: si fuimos o si queda como investigado.
- [ ] Mes del viaje, para la tabla de costos.
- [ ] Seguro de viaje: link cuando haya programa ([LINK FALTANTE]).
- [ ] Al publicar: sumar este artículo a "Más guías de Bali" de los otros posts de Indonesia y un link desde la guía de Ubud.

### Dónde quedarse en Ubud (`src/pages/diario/donde-quedarse-ubud.md`, borrador del 10/12/2026)

- [ ] Noches en cada zona y qué fue lo que más y lo que menos nos gustó de Anugrah Twin y de D'tepi.
- [ ] Precio por noche de Anugrah Twin (en la tarjeta y en la lista) y lo que pagamos en D'tepi.
- [ ] Cuántas noches recomendamos en Ubud (pregunta frecuente).
- [ ] Los precios de los demás alojamientos son del 11/10/2026 (fecha de la búsqueda en la guía de Ubud): confirmar si se dejan así.
- [ ] Al publicar: link desde la guía de Ubud y desde "Más guías de Bali" de los otros posts.

### Clase de cocina balinesa en Ubud (`src/pages/diario/clase-de-cocina-balinesa-ubud.md`, borrador del 10/12/2026)

Completado por Lore el 10/12 en el doc de Drive y pasado al archivo.

- [x] Duración (5 horas), horarios (7:30, 12:30 y 16:00), punto de encuentro (estacionamiento conocido del centro), quién los acompañó (Depi) y cómo reservar. Resuelto el 10/12.
- [x] Precio: Lore pidió no poner nada, porque hoy figura USD 37 y ella recuerda haber pagado USD 25. Resuelto el 10/12: el artículo no menciona el precio. La guía de Ubud sigue diciendo USD 35: revisar si se actualiza.
- [x] Qué no gustó: nada, se sacó. Recomendada también para familias con niños.
- [x] Fotos: elegidas y procesadas el 11/12 (8 de las 34 que había en Drive, `fotos/Clase de cocina en Bali`). Ya están en `public/img/diario/`. El resto son repetidas o no suman.
- [x] Fotos: insertadas el 11/12 (portada, dos pares y la mesa servida; Lore confirmó, según Santi). Falta mirar la portada en celular y compu en la deploy preview. Propuesta aplicada: Todas son verticales, 1440x1920, y van en pares. Propuesta:
  - **Portada:** `main_image: /img/diario/clase-cocina-ubud-huerta-palmeras.webp` (la huerta con palmeras, sin gente). Reemplaza el collage de hoy. Revisarla en celular y compu.
  - **Después de "Después nos mostró la huerta orgánica…":** cosecha y árbol de canela (en el cartel se lee el nombre de la granja, Taman Dukuh).

  ```html
  <div class="post-img-par">
  <div class="post-img-box img-completo img-centro"><img src="/img/diario/clase-cocina-ubud-cosecha-huerta.webp" alt="Recolectando verdes en la huerta de la granja, en las afueras de Ubud" width="1440" height="1920" loading="lazy"><span class="img-caption">Recolectando verdes en la huerta de la granja, en las afueras de Ubud</span></div>
  <div class="post-img-box img-completo img-centro"><img src="/img/diario/clase-cocina-ubud-arbol-canela.webp" alt="El árbol de canela (kayu manis) de la granja, cerca de Ubud" width="1440" height="1920" loading="lazy"><span class="img-caption">El árbol de canela (kayu manis) de la granja, cerca de Ubud</span></div>
  </div>
  ```

  - **Antes de la lista de platos:** mortero y cortando verduras.

  ```html
  <div class="post-img-par">
  <div class="post-img-box img-completo img-centro"><img src="/img/diario/clase-cocina-ubud-mortero-bumbu-bali.webp" alt="Moliendo la pasta de especias en un mortero gigante, en la clase de cocina de Ubud" width="1440" height="1920" loading="lazy"><span class="img-caption">Moliendo la pasta de especias en un mortero gigante, en la clase de cocina de Ubud</span></div>
  <div class="post-img-box img-completo img-centro"><img src="/img/diario/clase-cocina-ubud-cortando-verduras.webp" alt="Cortando y moliendo ingredientes en la clase de cocina balinesa" width="1440" height="1920" loading="lazy"><span class="img-caption">Cortando y moliendo ingredientes en la clase de cocina balinesa</span></div>
  </div>
  ```

  - **Después de la lista de platos:** los dos platos en el fuego.

  ```html
  <div class="post-img-par">
  <div class="post-img-box img-completo img-centro"><img src="/img/diario/clase-cocina-ubud-curry-tofu-tempeh.webp" alt="Tempeh y tofu a fuego lento en leche de coco" width="1440" height="1920" loading="lazy"><span class="img-caption">Tempeh y tofu a fuego lento en leche de coco</span></div>
  <div class="post-img-box img-completo img-centro"><img src="/img/diario/clase-cocina-ubud-tempeh-friendose.webp" alt="Tempeh friéndose para el tempeh asam manis" width="1440" height="1920" loading="lazy"><span class="img-caption">Tempeh friéndose para el tempeh asam manis</span></div>
  </div>
  ```

  - **Después de "Cuando llegó el momento de comer…":** la mesa servida, sola. Reemplaza el collage (`clase-de-cocina-balinesa-en-granja-orgánica.webp`), que sigue en la guía de Ubud.

  ```html
  <div class="post-img-box img-completo img-centro"><img src="/img/diario/clase-cocina-ubud-mesa-platos.webp" alt="La mesa con los platos que cocinamos en la granja, en Ubud" width="1440" height="1920" loading="lazy"><span class="img-caption">La mesa con los platos que cocinamos en la granja, en Ubud</span></div>
  ```

  - Confirmar con Lore: que lo del mortero sea el bumbu bali y que los platos del fuego sean los que dice el epígrafe.
- [x] Menú cocinado (10/12): se sumó la lista de platos; el arroz negro no lo cocinaron (se lo explicaron); pisang goreng no está porque Lore no está segura. Se sacó la frase de que el equipo ayuda con el fuego. Precio: unos USD 37 por persona, aproximado.

### Dónde quedarse en Gili Air (`src/pages/diario/donde-quedarse-gili-air.md`, borrador del 10/12/2026)

Armado con las notas de Lore del doc de esqueletos. Lo vivido es solo lo que escribió ella; zonas, barcos y alojamientos más lindos están marcados "investigado" con fuente.

- [x] Alojamiento: Beranda Hostel, link de Booking limpio (sin `aid` ni sesión). Resuelto el 10/12.
- [x] Título cambiado a "Dónde quedarse en Gili Air: qué zona elegir" y la zona pasa a segundo plano (10/12, pedido de Lore): solo conviene cerca del puerto con mucho equipaje. Beranda queda en el centro.
- [ ] Precio por noche de Beranda Hostel (con mes).
- [ ] Un alojamiento con linda vista para sugerir (hoy Grand Sunset y Villa Batu Kalyana, investigados, sin haber visto las vistas).
- [ ] Links de Booking y precios de las opciones más lindas (Omah Gili Hotel, Grand Sunset Gili Air, Pachamama): hoy son `#`; elegir cuáles recomendamos.
- [ ] Sin foto de portada: falta `main_image` (si no, el sitio usa una foto genérica).
- [ ] Marea en Turtle Point: no quedó claro qué pasa cuando las playas "bajan".
- [ ] Equipo de snorkel: 25.000 IDR cada uno y 50.000 con patas de rana, confirmar.
- [ ] Cómo llegamos desde Lombok y cómo nos fuimos a Bali (puerto, duración, precio).
- [ ] Link al artículo de snorkel en Lombok cuando se publique.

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
