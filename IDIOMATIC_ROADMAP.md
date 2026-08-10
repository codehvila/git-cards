# Roadmap: hacer el código más idiomático

## Contexto

Revisión progresiva de los ficheros `.jsx` del repo en busca de patrones que
funcionan correctamente pero no siguen las convenciones idiomáticas de
React/JS moderno. Se documentan aquí como hoja de ruta para abordarlos más
adelante, sin fijar todavía la solución concreta de cada uno. Ampliar con una
nueva sección por fichero a medida que se revisen (componentes, tests, etc.).

## `src/App.jsx`

- [ ] **Cálculo de `cardsFiltered` con `let` + `if/else`** (declaración y
  reasignación condicional). El valor es 100% derivado de `cardFilter` y
  `cardList`; la forma de calcularlo no es la más idiomática.

- [ ] **Uso de `.map()` con efecto secundario en `cardObjectToCardList`**.
  Se usa `.map()` dos veces para iterar y hacer `push` sobre un array
  externo, devolviendo `null` en cada callback, en vez de usarlo para
  transformar y devolver un array nuevo.

- [x] **Mezcla de idiomas en el naming** — resuelto. La variable `tipos`
  (dentro del `reduce` que construye `uniqueCardTypeList`) se ha renombrado a
  `types`, consistente con el resto del fichero en inglés.

- [ ] **Acceso directo al DOM en `setFontSize`**. Usa
  `document.querySelector("html")` dentro del componente en vez del enfoque
  declarativo habitual de React para tocar el DOM.

- [x] **`key={uuidv4()}` generado en cada render** — resuelto. Las keys ahora
  se derivan de los propios datos: `` `${card.type}+${card.title}` `` para las
  tarjetas (único por construcción, ya que `title` es clave de objeto dentro
  de cada `type`) y `` `${index}-${sentence}` `` para las sentencias de cada
  card. El import de `uuidv4`/`uuid` se ha eliminado del fichero y de
  `package.json`.

- [ ] **Guardas `&&` redundantes antes de `.map()`**. Tanto
  `uniqueCardTypeList &&` como `cardsFiltered &&` comprueban valores que
  nunca pueden ser `null`/`undefined`, siempre son arrays.

- [x] **`<Fragment>` explícito donde no hace falta `key`** — resuelto. El
  bloque de botones de filtro ahora usa la sintaxis abreviada `<>...</>`, ya
  que ese Fragment no necesita `key` (no está dentro de un `.map()`). El
  import de `Fragment` se mantiene por los otros dos usos del fichero, que sí
  llevan `key`.

- [x] **Paréntesis superfluos** — resuelto. Las expresiones asignadas a
  `cardsFiltered` en el `if/else` ya no llevan paréntesis envolventes
  (`cardsFiltered = cardList.filter(...)` / `cardsFiltered = cardList;`).
  Parece resuelto como efecto colateral de formatear el fichero con
  Prettier, que reimprime el código omitiendo paréntesis no necesarios para
  el significado.

## `src/components/card/Card.jsx`

- [x] **`props` destructurado en el cuerpo en vez de en la firma** — resuelto.
  Ahora `Card({ children, title, type })` desestructura directamente en los
  parámetros de la función.

- [x] **Guarda redundante en el ternario del icono** — resuelto. Ahora es
  simplemente `type === "git"`, sin la comprobación `type &&` previa.

- [x] **Fallback implícito a `bashIcon`** — resuelto. Ahora `iconByType` es
  una tabla de lookup (`{ git: {src, alt}, bash: {src, alt} }`) y un `type`
  que no está en la tabla cae en un fallback explícito (`{ src: undefined,
  alt: "Unknown icon" }`) en vez de mostrarse como si fuera bash. Un tipo
  desconocido ahora se ve (icono roto + `alt="Unknown icon"`) en vez de
  esconderse.

## `src/components/command/Command.jsx`

- [x] **`<>...</>` envolviendo un único elemento** — resuelto. El componente
  devuelve directamente `<div className="commands">{children}</div>` sin
  Fragment envolvente.

## `src/components/popup/Popup.jsx`

- [x] **Valor por defecto de `notification` que nunca se usa en la práctica**
  — resuelto. Se ha eliminado el objeto por defecto (`"Hello!"` / `"info"`);
  `App.jsx` sigue siendo el único que renderiza `<Popup>`, y solo cuando
  `notification` ya es truthy, así que el fallback no aportaba nada.

- [x] **`notification.setNotification(null)`** — resuelto. `setNotification`
  ya no viaja embebido dentro del objeto `notification`; ahora `Popup` la
  recibe como prop de primer nivel (`const { setNotification, notification }
  = props`), separada de los datos que describen la notificación (ver también
  la sección de `Sentence.jsx`, donde se originaba el acoplamiento).

- [x] **`TIMEOUT` declarado dentro del componente** — resuelto. Ahora es una
  constante a nivel de módulo, fuera de `Popup`, ya que no depende de
  props/estado.

- [x] **Array de dependencias obsoleto en `useCallback` de `hidePopup`** —
  resuelto. El array pasó de `[notification]` (que ya no se leía dentro del
  callback) a `[setNotification]`, la dependencia real: es una prop, así que
  puede cambiar entre renders. `TIMEOUT` (constante de módulo) y `timeoutID`
  (objeto `ref`, estable) no necesitan estar en el array.

## `src/components/sentence/Sentence.jsx`

- [x] **`children.toString()`** — resuelto. `textSentenceNotification` ahora
  es directamente `children`, sin la conversión implícita, trabajando con el
  valor ya disponible en vez de asumir que admite `.toString()`.

- [x] **`event.target.textContent` en `copyContent`** — resuelto.
  `copyContent` ya no recibe el `event` ni lee del DOM; usa `children`
  directamente en `navigator.clipboard.writeText(children)`. De paso se
  eliminaron los alias intermedios `textSentenceNotification`/`textContent`
  (ambos eran simplemente `children` sin ninguna transformación), dejando
  `children` usado directamente donde no hace falta derivar nada, y
  `TEXT_NOTIFICATION` como la única constante que sí aplica una
  transformación real (el ternario + template string).

- [x] **`TEXT_NOTIFICACION`** — resuelto. Renombrada a `TEXT_NOTIFICATION`,
  consistente con el resto del fichero en inglés.

- [x] **`setNotification` incluido dentro del objeto que se pasa a
  `setNotification({...})`** — resuelto. El payload de la notificación ya
  solo lleva `{ text, category }`; `setNotification` ya no viaja como campo
  de datos, resolviendo el acoplamiento señalado también en `Popup.jsx`. Los
  tests de `Popup.test.jsx` se actualizaron al nuevo contrato (`setNotification`
  como prop de primer nivel en vez de anidada en `notification`).

- [x] **`<>...</>` envolviendo un único elemento** — resuelto. Igual que en
  `Command.jsx`, el `<div className={styles.sentence}>` era el único hijo, así
  que se elimina el Fragment envolvente.

## `src/main.jsx`

- [x] **`import React from "react"` solo para `React.StrictMode`** — resuelto.
  Ahora se importa `StrictMode` como named export (`import { StrictMode } from
  "react"`), sin necesidad del import por defecto de `React`.

## `src/App.test.jsx`

- [x] **Selección por orden en el DOM** — resuelto. Cada `<span>` de tamaño
  de fuente lleva ahora su propio `data-testid`
  (`rootfontsizesmall`/`rootfontsizenormal`/`rootfontsizebig`) y el test los
  consulta con `screen.getByTestId(...)` en vez de depender del orden
  devuelto por `getAllByText('A')`. Reordenar los `<span>` en `App.jsx` ya no
  rompería este test.

- [x] **Acoplamiento a los literales de `data.js`** — resuelto. El fichero
  ahora importa `cardGitList`/`cardBashList` de `./data/data` y deriva
  `firstGitText`/`firstBashText` con `Object.keys(...)[0]` en vez de retipar
  los títulos como strings sueltos. Los tests afectados (render inicial,
  filtrado por git/bash, reset con "All cards") usan esas constantes, así que
  editar el contenido de `data.js` ya no rompe estos tests mientras sigan
  existiendo tarjetas de cada tipo.

## Notas

- Este documento nace de una revisión de idiomaticidad, no de bugs (los
  `useEffect` innecesarios de `App.jsx` ya se eliminaron, ver `92fd520`).
- La nota pendiente de `MIGRATION_PLAN.md` sobre keys estables en vez de
  `uuidv4()` queda resuelta con este cambio (ver sección `src/App.jsx`).
- El cambio de keys en `App.jsx` (`${card.type}+${card.title}` y
  `${index}-${sentence}`) no afecta a la fragilidad de `App.test.jsx`: los 8
  tests del fichero siguen en verde, ya que ninguno consulta por `key` (no es
  un atributo observable en el DOM), solo por texto/rol.
