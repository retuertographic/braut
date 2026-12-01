# Informe de mejoras — nueva web de BRAUT Asesores frente a la versión original

- Versión original: https://www.brautasesores.com (Joomla 3 + SP Page Builder, hosting cPanel)
- Versión nueva: https://retuertographic.github.io/braut/ (Next.js, sitio estático en GitHub Pages)
- Fecha de medición: 1 de diciembre de 2026

## Metodología

Chromium (Playwright) con un navegador normal, sin caché, en escritorio (1440×900) y en móvil emulado
(390×844, red y CPU limitadas). Tres pases por página; se muestra la mediana. Son mediciones de
laboratorio orientativas, no datos de usuarios reales (Core Web Vitals de campo).

## 1. Resumen

La nueva web mantiene el diseño y el contenido del original y es, de media, **8 veces más rápida**
en mostrar el contenido principal, pesa **entre un 26 % y un 77 % menos**, no carga ningún script de
terceros sin consentimiento y recupera y amplía todo el SEO técnico del original. Además elimina el
riesgo de seguridad de un CMS sin soporte.

## 2. Rendimiento (mediana de 3 pases)

| Página | Peso | Peticiones | Respuesta servidor (TTFB) | Contenido principal (LCP) | Estabilidad (CLS) |
|---|---|---|---|---|---|
| Inicio · escritorio | 2,64 → **0,95 MB** | 80 → **53** | 1,20 → **0,17 s** | 4,9 → **0,5 s** | 0,67 → **0,00** |
| Inicio · móvil | 2,56 → **0,59 MB** | 77 → **41** | 1,13 → **0,05 s** | 4,6 → **0,6 s** | 1,19 → **0,00** |
| Servicios · escritorio | 1,46 → **0,74 MB** | 63 → **50** | 1,11 → **0,04 s** | 4,2 → **0,2 s** | 0,09 → **0,01** |
| Servicios · móvil | 1,46 → **0,54 MB** | 62 → **43** | 0,84 → **0,05 s** | 4,9 → **0,5 s** | 0,24 → **0,04** |
| Contacto · escritorio | 1,26 → **0,93 MB** | 71 → **63** | 1,09 → **0,05 s** | 3,6 → **0,7 s** | 0,01 → **0,00** |
| Contacto · móvil | 0,94 → **0,50 MB** | 56 → **40** | 0,79 → **0,04 s** | 3,8 → **1,5 s** | 0,20 → **0,00** |

Umbrales de Google para una experiencia "buena": LCP ≤ 2,5 s y CLS ≤ 0,1. El original no cumple el
LCP en ninguna página y suspende el CLS en la home; la nueva web cumple ambos en todas.

Desglose de la home en escritorio: imágenes 1.777 → 564 KB, fuentes 481 → 148 KB,
JavaScript 303 → 162 KB, CSS 124 → 18 KB (transferido, comprimido).

### Optimizaciones aplicadas

- **Imágenes**: WebP en todas y AVIF en los fondos grandes (con WebP de reserva); versiones de 960 px
  para móvil; carga diferida de todo lo que está por debajo del primer pantallazo.
- **Imagen principal precargada** con prioridad alta en cada página (la que determina el LCP),
  con la variante adecuada para escritorio o móvil.
- **Vídeo de fondo**: de 4,1 MB a 172 KB (720p) y solo se descarga al llegar a su sección.
- **Fuentes**: alojadas en la propia web; solo se precarga la principal (antes se precargaban 10
  archivos en cada página); el resto se descarga solo donde se usa.
- **Mapa**: la librería y las teselas se cargan al acercarse al mapa, no al abrir la página.
- **CSS y JS**: sin hojas de estilo ni scripts del CMS; eliminado el CSS sobrante de la plantilla.
- **Sin saltos de maquetación**: el aviso de cookies flota sin empujar la página y el titular
  animado reserva su altura.

## 3. SEO y visibilidad en buscadores e IA

| Elemento | Original | Nueva web |
|---|---|---|
| Títulos de página | Genéricos ("Inicio", "Servicios") | Descriptivos y con marca ("Asesoría para autónomos \| BRAUT Asesores") |
| Meta descripción | La misma en todas las páginas | Única y específica por página |
| Canonical | Sí | Sí |
| Open Graph / Twitter | Parcial, sin imagen | Completo, con imagen de marca 1200×630 |
| Datos estructurados | WebSite, Organization, BreadcrumbList | **AccountingService** (dirección, horario, teléfono, geolocalización, redes), WebSite, BreadcrumbList y **FAQPage** |
| Título principal `<h1>` | Ninguno | Uno por página |
| robots.txt / sitemap.xml | No existen (404) | Sí |
| llms.txt / llm.txt / llms-full.txt | No | Sí (resumen y texto completo para IAs) |
| Acceso para herramientas automáticas | Bloquea con 403 "Malware detected" a clientes que no son navegador | Accesible |
| URL antiguas duplicadas | 13 URL con el mismo contenido | Redirigen a su página principal |

## 4. Seguridad, privacidad y legal

| Aspecto | Original | Nueva web |
|---|---|---|
| Plataforma | Joomla 3, sin soporte ni parches desde agosto de 2023 | Sitio estático: sin CMS, base de datos ni panel que atacar |
| Servidor | Muestra versiones (Apache, OpenSSL 1.1.1w, fuera de soporte) | GitHub Pages |
| HTTPS forzado (HSTS) | No | Sí |
| Caché del navegador | Desactivada (`no-store`) | Activada |
| Cookies al entrar | Google Analytics antes de cualquier consentimiento (incumple RGPD/AEPD) | Ninguna |
| Aviso de cookies | "Al navegar acepta" (consentimiento no válido) | Botones Aceptar / Rechazar; la analítica solo se activa al aceptar |
| Scripts de terceros | 9 dominios (Analytics, Tag Manager, Cloudinary…) | Solo el mapa (OpenStreetMap), y solo al verlo |
| Enlaces para compartir | `http://` | `https://` |
| Textos legales | Enlazaban a `.es`; copyright 2020 | Corregidos a `.com`; año actual automático |

## 5. Accesibilidad

- Todos los campos de formulario tienen etiqueta accesible (en el original no).
- Contraste del pie elevado al nivel WCAG AA (el original no lo cumplía).
- Jerarquía de encabezados corregida (un `<h1>` por página).
- Textos alternativos en las imágenes de contenido.

## 6. Mantenimiento

- Código versionado en git y despliegue automático en cada cambio.
- Hosting sin coste y sin actualizaciones de CMS ni plugins.
- Diseño y contenido idénticos al original (comparados página a página a 1440 px y 390 px).

## 7. Pendiente y limitaciones

- **Formularios**: se integrarán con el chat CRM (hoy validan y abren el correo del visitante).
- **Analítica**: preparada pero desactivada hasta configurar el contenedor de Google Tag Manager
  (variable `GTM_ID` del repositorio).
- **Dominio**: pasar brautasesores.com a la nueva web. Canonical, sitemap, llms.txt y botones de
  compartir se actualizan solos al cambiar la URL base.
- **Caché**: GitHub Pages fija una caché de 10 minutos; un hosting con cabeceras configurables
  (p. ej. Cloudflare Pages o Netlify) permitiría caché de larga duración para imágenes y scripts.
- **Contacto en móvil**: el LCP (1,5 s) depende de las teselas del mapa, que es lo primero que se
  ve; cumple el umbral de Google, pero es la página menos rápida de la nueva web.
- **Textos legales**: conviene que Braut los revise (el cambio de `.es` a `.com` se hizo sobre su texto).
