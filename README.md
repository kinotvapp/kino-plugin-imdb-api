# API KIMDb

Plugin de catálogo para Kino con los datos de IMDb. Trabaja por detrás.

## Qué hace

- **Completa la ficha de cualquier título** que Kino reconozca en IMDb, sea del plugin que sea, con lo que IMDb tenga: póster, fondo horizontal (una escena oficial), descripción, año, géneros, duración, notas y reparto con fotos. Kino solo rellena lo que falte.
- **Da el tráiler** en el Inicio del teléfono cuando el plugin del título no tiene uno (Kino 1.2.0 o superior).
- **Le da datos de IMDb a otros plugins**: [cómo usarla desde el tuyo](#usarlo-desde-tu-plugin).

La ficha sale en español de Latinoamérica, también los pósteres cuando IMDb los tiene, o en inglés si usas Kino en inglés.

No agrega filas al Inicio, ni búsqueda, ni pantalla, y no reproduce películas ni series. Se instala sola con los plugins que la usan, por eso no aparece al buscar plugins en Kino.

Si también tienes **KIMDb**, para los títulos de otros plugins manda API KIMDb: así no se le pide lo mismo dos veces a IMDb. KIMDb sigue con sus propios títulos y sus pantallas (Kino 1.2.0 o superior).

El código vive en kinotvapp/kino-plugin-imdb; esta carpeta se genera con `npm run build:api`.

## Instalación

**Instala API KIMDb desde GitHub** (`kinotvapp/kino-plugin-imdb-api`). Kino encuentra al proveedor por la dirección de GitHub desde la que se instaló: si lo importas desde un archivo `.kinoplugin`, los demás plugins no lo encuentran y reciben `provider_missing`. El `.kinoplugin` de `dist/` es solo para desarrollo local.

## Usarlo desde tu plugin

Los datos salen por la puerta `imdb`. Kino hace de intermediario (`kino.plugins.call`): tu plugin no necesita conocer los hosts ni las consultas de IMDb.

En tu `kino-plugin.json`:

```json
"consumes": { "imdb": { "repo": "kinotvapp/kino-plugin-imdb-api", "door": "imdb", "calls": ["search", "title", "cast", "trailer", "images", "person", "watch", "fullCast", "fromTmdb"] } }
```

Y en el código:

```js
const t = await kino.plugins.call("imdb", "trailer", { id: "tt0133093" });
```

## Llamadas

| Llamada | Entrada | Salida |
|---|---|---|
| `search` | `{ q: string, year: number? }` | `Title[]` (máx. 20, solo `tt…`) |
| `title` | `{ id: string }` | `Title?` |
| `cast` | `{ id: string }` | `Person[]` (máx. 20) |
| `trailer` | `{ id: string }` | `Trailer?` (con todos los tamaños en `sources` y los `subtitles`) |
| `images` | `{ id: string, after: string? }` | `{ images: Image[], next: string? }` |
| `person` | `{ id: string }` | `PersonDetail?` |
| `watch` | `{ id: string, country: string? }` | `WatchOption[]` |
| `fullCast` | `{ id: string, after: string? }` | `{ people: CastMember[], next: string? }` |
| `fromTmdb` | `{ tmdb: number, kind: string }` | `TitleRef?` |

`id` es `tt…` (títulos) o `nm…` (personas); `person` pide `nm…`, `images` acepta ambos. Un id con formato inválido llega a tu plugin como error `provider_failed` (el código por el que debes comparar).

Tipos (todo es opcional salvo `id` y el nombre):

- `Title`: `id`, `title`, `kind` (`"movie"` o `"series"`), `year?`, `overview?`, `poster?`, `backdrop?`, `genres?`, `runtimeMinutes?`, `rating?`, `metascore?`, `directors?`, `trailerId?`.
- `Person`: `id`, `name`, `image?`, `character?`.
- `PersonDetail`: `id`, `name`, `image?`, `professions?`, `bio?` (≤ 1500 caracteres), `birthDate?`, `birthPlace?`, `deathDate?`, `knownFor?` (`Title[]`).
- `Trailer`: `videoId`, `ref` (`video:vi…`, estable), `origin` (`kinotvapp/kino-plugin-imdb`), `name?`, `url?`, `mime?`, `expiresInSeconds?`, `sources?` (`[{url, mime, height?}]`: cada tamaño, MP4 de mayor a menor y al final el HLS, máx. 8; `url`/`mime` es la elección única de siempre), `subtitles?` (`[{lang, url, format}]`, `vtt` o `srt`), `thumbnail?`.
- `Image`: `url`, `caption?`.
- `WatchOption`: `provider`, `category`, `url?`, `logo?`, `price?`.
- `CastMember`: `id`, `name`, `image?`, `job`, `character?`, `episodes?`.
- `TitleRef`: `id`.

Detalles de las llamadas nuevas:

- `watch`: `country` es uno de `US`, `CA`, `GB`, `ES`, `MX` (por defecto `US`).
- `fullCast`: páginas de 50, en una lista plana ordenada por `job`; pasa `next` como `after` para la siguiente página.
- `fromTmdb`: `kind` es `movie` o `series`; devuelve `{ id }` con el `tt…` o `null`. Usa `kino.meta`, es decir la caché propia de Kino, así que normalmente no genera ninguna petición nueva a TMDB; solo guarda el `tt` durante 30 días.

## Cosas a tener en cuenta

- **`null` significa «IMDb no lo tiene»** (`title`, `trailer`, `person`); `cast` y `search` devuelven `[]`. Un fallo real de IMDb lanza error.
- **La `url` del tráiler caduca** (mira `expiresInSeconds`): no la guardes; vuelve a pedir el tráiler cuando la necesites.
- **Reproducirlo en KIMDb:** una tarjeta con `origin` + `ref` del tráiler lo reproduce dentro de KIMDb (necesita KIMDb instalado). La `url` directa sirve sin KIMDb.
- **Invitar a instalarlo:** declara `recommends` en tu manifiesto y ofrece `go.installPlugin` para que el usuario instale API KIMDb cuando falte.
- El idioma y el país por defecto son los de KIMDb sin ajustes: `US` e idioma automático.

## Aviso

Los datos y marcas pertenecen a IMDb; este plugin no está afiliado a IMDb ni a Amazon.
