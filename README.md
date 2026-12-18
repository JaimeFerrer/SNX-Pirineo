# Pirineo: descenso libre

Juego 3D de deportes de montaña en el navegador, sobre el relieve real del Pirineo aragonés. Baja en esquí, snowboard o parapente por las rutas clásicas del Aneto, Monte Perdido, Balaitús y Collarada, por pistas de Cerler, Formigal, Panticosa, Candanchú y Astún, o en freeride libre desde cualquier punto del mapa.

## Cómo jugar

Abre `index.html` desde la web del repositorio (GitHub Pages) o con cualquier servidor local. No funciona abriendo el archivo con doble clic, porque el juego carga el relieve desde la carpeta `data`.

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```

**Tipos de juego**

- **Carrera:** compites contra 4 esquiadores. Gana el primero que cruza la meta.
- **Contrarreloj:** pasa por todas las banderillas. Cada fallo suma 5 s.
- **Bajada libre:** sin reloj ni rivales, para practicar saltos, grinds y trucos.

**Controles de teclado**

| Tecla | Acción |
| --- | --- |
| A / D o ← / → | Girar |
| W | Agacharse (más velocidad) |
| S | Frenar |
| Espacio (mantener y soltar) | Salto cargado |
| Shift o B | Turbo (se llena con trucos) |
| En el aire: A / D | Giros |
| En el aire: W / S | Mortales |
| En el aire: mantener Espacio | Grab |
| R | Reiniciar |
| M | Mapa (en freeride) |
| Esc | Menú |

En el móvil aparecen botones táctiles.

## Créditos

- Relieve: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) de Mapzen en AWS (fuentes: SRTM, EU-DEM y otras).
- Motor 3D: [three.js](https://threejs.org/) r128, licencia MIT.
- Los trazados de las pistas son aproximados.
