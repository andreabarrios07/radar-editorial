'use strict';
// Las mismas reglas se ejecutan en Node y en el nodo Code de n8n.
function seleccionar(filas) {
  const urls = new Set(), temas = new Set(), edicion = [], registro = [];
  for (const f of filas) {
    let motivo = '';
    if (!['tema','titulo','resumen','fuente','fecha_fuente','evidencia'].every(k => typeof f[k] === 'string' && f[k].trim())) motivo = 'incompleta';
    else if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[^\s]*)?$/i.test(f.fuente)) motivo = 'revisar enlace';
    else if (urls.has(f.fuente)) motivo = 'fuente repetida';
    else if (edicion.length === 3) motivo = 'reserva';
    else if (temas.has(f.tema)) motivo = 'tema cubierto';
    else {
      const {titulo,tema,fecha_fuente,resumen,fuente,evidencia} = f;
      edicion.push({titulo,tema,fecha_fuente,resumen,fuente,evidencia});
      urls.add(fuente); temas.add(tema); motivo = 'preselección';
    }
    registro.push({id:f.slug || '?',motivo});
  }
  return {estado:'revisión humana',edicion,registro};
}
module.exports = seleccionar;
if (require.main === module) {
  const fs=require('node:fs');
  const filas=JSON.parse(fs.readFileSync(process.argv[2] || 'ejemplo.json','utf8'));
  console.log(JSON.stringify(seleccionar(filas),null,2));
}
