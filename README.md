# Radar editorial · Research shortlist

De 16 fichas a tres candidatas para un boletín. Esta demo funciona localmente sin credenciales, cuentas ni dependencias de pago. Los textos de ejemplo son borradores educativos y las fuentes corresponden a sus autores. No se ha desplegado en CAOS.

**English.** This local prototype turns a curated source list into a three-topic shortlist for human review. It records the reason for each selection and does not publish anything.

## Reproducir
Con Node.js 22, abre la carpeta y ejecuta

```sh
node pruebas.js
node radar.js ejemplo.json
```

Compara con resultado.json. Las tres candidatas son corteza, Brainobot y verificación de citas. En ejemplo.json mueve el último objeto al inicio y vuelve a ejecutar. ¿Qué cambió? El orden lo decide la editora. La regla toma como máximo una noticia de cada tema hasta reunir tres. Si faltan opciones, devuelve menos.

## Uso opcional en n8n
Importa flujo.json desde archivo en una instancia de prueba. El flujo manual contiene sus propios ejemplos. Ejecuta Inicio manual, inspecciona Ejemplo local y abre Elegir tres. Compara edicion y registro con resultado.json. El flujo es independiente de los archivos externos. Si cambias el conjunto de ejemplo debes actualizar el nodo de datos también. [Documentación oficial](https://docs.n8n.io/workflows/export-import/).

## Qué revisar
La comprobación de URL solo evalúa formato. Las coincidencias exactas con enlaces seleccionados se marcan como repetidas. Dos artículos distintos sobre el mismo hallazgo requieren revisión editorial. El programa no descarga páginas, comprueba citas, traduce ni calcula relevancia por sí solo. Revisa los datos de entrada antes de compartir el repositorio y sustituye las fichas editoriales por ejemplos autorizados si usas datos de terceros.

## Ver la demostración en un navegador

Abre index.html en tu equipo y elige Mercados. La primera ficha cambia y el desplegable muestra el motivo de cada una de las 16 decisiones. La demostración funciona sin conexión. Los enlaces a los estudios requieren internet.

## Resultado comprobado

El flujo manual se importó y ejecutó en n8n 2.50.19. Con la entrada original, las tres fichas seleccionadas y las 16 decisiones coincidieron con resultado.json. Las ocho comprobaciones de Node también pasaron. Esta comparación prueba que ambos recorridos producen la misma salida para la muestra. No mide la calidad periodística de la selección.

Proyecto de aprendizaje de Andrea Barrios desarrollado con asistencia de IA.
