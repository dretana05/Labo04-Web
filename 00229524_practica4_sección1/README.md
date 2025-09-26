-> Pregunta de la página 8: <-

Analicemos ¿Qué ocurre en cada caso presentado anteriormente con los operadores y porqué JS me permite esto?

Respuesta:

Se desarrolla con la prioridad de operadores aritméticos:

(3 + 7) * 10  // 100  -Es decir primero paréntesis, luego multiplicación.

3 + 7 * 10    // 73   -Acá va la multiplicación antes que la suma.

2 ** 3 ** 2   // 512  -Y la exponenciación va de derecha a izquierda.

Aquí incrementa o decrementa:

let inicio = 5;

++inicio;  // 6 -Incrementa y luego devuelve.

inicio++;  // 6 -Devuelve y luego incrementa.

--inicio;  // 5 -Decrementa y devuelve.

inicio--;  // 5 -Devuelve y luego decrementa.

Finalmente  se hace la asignación compuesta, en donde cada operación se hace sobre el valor actual y se vuelve a asignar:

let x=1, y=2, z=3;

x = y;   -Obteniendo 2.

x += z;  -Obteniendo 5.

x *= y;  -Obteniendo 10.

x /= y;  -Obteniendo 5.

x %= x;  -Obteniendo 0.

En JS permite esto porque no es algo tan complicado de escribir y es bastante dinámico, ya que convierte valores según el contexto, usa reglas de precedencia o de orfen claras y permite flexibilidad.

-> Pregunta de la página 9: <-

Analicemos ¿El comportamiento de los flujos de control es similar a otros lenguajes y ambientes de desarrollo?

Respuesta:

Sí, el comportamiento de los flujos de control en JavaScript es bastante parecido al de otros lenguajes como C, Java o Python. Esto se debe a que la estructura if/else evalúa una condición booleana y ejecuta un bloque de código con base en el resultado. La diferencia radica en que las condiciones son más flexibles en JS debido a la coerción de tipos, como por ejemplo una cadena no vacía ("texto") se evalúa como verdadera.
