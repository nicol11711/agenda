# Contexto del proyecto

## Un mundo contigo

Juego web romántico para compartir con cualquier pareja. Abre agenda.html directamente en el navegador. #agenda.css contiene los estilos, agenda.js gestiona la aventura y arcade.js concentra la lógica y el dibujo de los retos de arcade. puzzle.js administra el tablero del rompecabezas. Los paisajes, la lógica y la música son locales. musica.js controla la pista musica.m4a extraída del video proporcionado.

La ruta panorámica tiene nueve recuerdos y cuatro retos. Cada parada ilustrada tiene su propio paisaje. Entre las paradas nuevas están el cine, el museo, el picnic junto al sauce, el muelle, la heladería y el circo. Atrás y Siguiente permiten recorrer la ruta. Los recuerdos y las victorias se conservan durante la visita.

- Saltos de luciérnaga. El personaje avanza hacia la meta. Cruza siete huecos de anchura variable con ↑, Espacio o el botón Saltar. El recorrido dura unos doce segundos si se completa de una vez.
- Helados para dos. Cambia de carril con ← y → o con los botones del tablero y atrapa cinco bolas de helado.
- Luces del circo. Observa la secuencia y repítela con los botones numerados o con las teclas 1, 2 y 3. Hay tres rondas, de tres a cinco luces.

- Un recuerdo en piezas. Intercambia dos fichas para reconstruir una ilustración de la pareja ante el lago. El tablero tiene nueve piezas, una vista de referencia y un botón para volver a mezclar.

La llegada comprueba los nueve recuerdos y los cuatro retos antes de mostrar el sobre. Si falta algo, Volver a lo que falta lleva a la primera parada pendiente. Ver la sorpresa inicia un plano panorámico ampliado de la playa: aparece «Mi amor» letra por letra, se dibuja un corazón, la ola borra la inscripción y trae una botella. La carta, el pastel y el regalo aparecen con confeti y globos redondos de colores y globos rojos de corazón. Ir a la carta permite omitir la animación. Después, un sobre con el sello rojo TICKET se abre al pulsarlo y muestra los veinte tickets antes de la despedida GRACIAS. La despedida usa gracias-final.png, la imagen pixelada proporcionada. Los veinte tickets describen planes concretos para compartir.

Los títulos y retratos usan canvas de píxeles. La portada muestra un saludo y cada capítulo tiene su propia acción de entrada, como tomarse de la mano, abrazarse, bailar, señalar un cuadro o acariciar el pelo en el cine. Las transiciones respetan la preferencia de movimiento reducido. Activar música reproduce la pista local y Pausar música detiene el audio en su posición actual. Silenciar tiene su propio botón. El juego usa una sola pista. Si se activa la música en otra pestaña del juego, la anterior se pausa mediante BroadcastChannel cuando el navegador lo admite.


En la portada se mecen algunos girasoles. En la feria se balancean los caballos del carrusel y las luces recorren la rueda. Los paisajes animados respetan la preferencia de movimiento reducido.

En la sala de cine se proyecta un fotograma original en pixel art de dos personas junto a un faro. En la playa se mueven el agua, los reflejos y las hojas de las palmeras. En el Valle de los cerezos se balancean varias copas floridas. Estos detalles se dibujan sobre las ilustraciones existentes.


Las cascadas del valle y del refugio tienen agua en movimiento. En el refugio también se animan los reflejos del lago y los cerezos. En el picnic se balancean el sauce y las plantas mientras el farol se apaga y enciende. Bajo la misma luna se mecen las ramas de los cerezos.

Los retratos de la pareja tienen siluetas y paletas propias, mechones, rubor y brillos en los ojos. El vestuario añade detalles en costuras, puños y suelas. En el beso cierran los ojos como parte del gesto.
Al resolver el rompecabezas, la imagen aparece sin divisiones con luciérnagas y el mensaje «De todos mis recuerdos, mis favoritos son contigo». Siguiente se habilita tras la celebración de 3,2 segundos o de inmediato con movimiento reducido.
