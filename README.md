# World Cup Sticker Tracker

Para llevar la cuenta del álbum del Mundial cuando abres varios sobres seguidos. Escribe el código de cada estampa y revisa cuáles te faltan y cuáles puedes cambiar.

## Pruébalo con tres estampas

Con el álbum vacío, captura `MEX4`, otra vez `MEX4` y luego `FWC1`, una por una. Tendrás **3 estampas, 2 distintas y 1 repetida**. El avance del álbum cuenta solo las distintas.

La [entrada rápida](components/QuickInput.tsx) reconoce mayúsculas y minúsculas y consulta el [catálogo de estampas](data/stickers.json). Puedes recorrer el [álbum](app/album/page.tsx) o abrir las [estadísticas](app/stats/page.tsx) para ver el avance por sección.

## Uso local

```sh
npm ci
npm run dev
```

Esta versión web usa Next.js y TypeScript. [Zustand](store/stickerStore.ts) guarda las cantidades en el navegador. Si borras los datos del sitio, también se borra la colección local.

<details>
<summary>English overview</summary>

Track your World Cup sticker album by entering one code at a time. Two copies of MEX4 and one FWC1 give you three stickers, two unique entries and one spare to trade. Progress is stored in your browser.

</details>
