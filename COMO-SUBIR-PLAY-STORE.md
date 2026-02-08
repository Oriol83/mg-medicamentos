# Cómo generar la app en APK/AAB para Google Play Store

**No necesitas Firebase** para publicar esta app. Firebase es opcional (sirve si quieres alojar la web o usar servicios en la nube). Aquí se explica cómo empaquetar tu app con **Capacitor** y subirla a Play Store.

---

## Requisitos previos

1. **Node.js** (LTS) instalado: [https://nodejs.org](https://nodejs.org)
2. **Android Studio** instalado: [https://developer.android.com/studio](https://developer.android.com/studio)
3. **Cuenta de Google Play Developer** (pago único ~25 €): [https://play.google.com/console](https://play.google.com/console)

---

## Paso 1: Instalar dependencias

En la carpeta del proyecto (`MG-Medicamentos`), abre una terminal y ejecuta:

```bash
npm install
```

Esto instala Capacitor y sus dependencias.

---

## Paso 2: Crear la carpeta web y la plataforma Android

```bash
npm run copy-web
npx cap add android
```

- `copy-web` copia `index.html`, `styles.css`, `app.js`, `medicamentos.js`, `translations.js`, `medicamentos-i18n-data.js` y `privacy-policy.html` a la carpeta `www/`.
- `cap add android` crea la carpeta `android/` con el proyecto Android.

---

## Paso 3: Sincronizar y abrir en Android Studio

Cada vez que cambies algo en la web (HTML, CSS, JS), ejecuta:

```bash
npm run sync
```

O, para sincronizar y abrir Android Studio a la vez:

```bash
npm run build:android
```

Se abrirá Android Studio con el proyecto Android.

---

## Paso 4: Generar el AAB (recomendado para Play Store)

En Android Studio:

1. Menú **Build → Generate Signed Bundle / APK**.
2. Elige **Android App Bundle** (recomendado para Play Store) y **Next**.
3. Crea o selecciona un **keystore** (archivo `.jks` o `.keystore`).  
   - Si es la primera vez: **Create new**, pon contraseña y guarda el keystore y la clave en un lugar seguro. Sin ellos no podrás actualizar la app en Play Store.
4. Rellena **Key alias**, contraseña del alias y datos del certificado (nombre, organización, etc.).
5. Elige **release** y **Finish**.

El archivo **AAB** se generará en `android/app/release/app-release.aab`.

---

## Paso 5: Subir a Google Play Console

1. Entra en [Google Play Console](https://play.google.com/console).
2. Crea una **nueva aplicación** (o selecciona una existente).
3. En **Producción** (o **Prueba interna/cerrada**), **Crear nueva versión**.
4. Sube el archivo **app-release.aab**.
5. Rellena la **ficha de Play Store** (descripción, capturas, icono, **política de privacidad**).
6. Completa la **declaración de contenido** (si la pide), la **declaración de apps de salud** (Health apps declaration) y envía la versión a revisión.

---

## Política de privacidad y Play Store

Google Play **exige** un enlace público a la política de privacidad, tanto en la ficha de la app como accesible desde dentro de la app.

### URL para la ficha de Play Store

En **Play Console → Tu app → Política de la app** (o **Política de privacidad** en la ficha de la tienda), introduce esta URL:

```
https://oriolalcala.github.io/mg-medicamentos/privacy-policy.html
```

> **Importante:** Debes hospedar `privacy-policy.html` en una URL pública accesible. Si usas otro dominio o GitHub Pages con otro usuario/organización, actualiza `PRIVACY_POLICY_URL` en `translations.js` y la URL anterior según corresponda.

### En la app

La app incluye un enlace a la política de privacidad en el pie de página. El enlace usa la URL configurada en `translations.js` (`PRIVACY_POLICY_URL`).

### Apps de salud

Para apps que ofrecen información sobre salud (como esta), Google Play requiere:

- **Disclaimer:** La app muestra el aviso de que no es un dispositivo médico (en ES, CA y EN).
- **Política de privacidad:** Enlace público y visible en la app.

---

## Resumen de comandos útiles

| Acción | Comando |
|--------|--------|
| Copiar web a `www/` | `npm run copy-web` |
| Sincronizar con Android | `npm run sync` |
| Abrir proyecto en Android Studio | `npm run build:android` |
| Añadir plataforma Android (solo la primera vez) | `npx cap add android` |

---

## ¿Y Firebase?

- **No es obligatorio.** Esta app funciona offline y se empaqueta toda dentro del APK/AAB.
- **Firebase Hosting** solo sería necesario si quisieras una versión “solo web” alojada en una URL.
- **Firebase Analytics** u otros servicios son opcionales si más adelante quieres estadísticas o notificaciones.

Si sigues estos pasos, puedes tener la app empaquetada y lista para subir a Play Store sin usar Firebase.
