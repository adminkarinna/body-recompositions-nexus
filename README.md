# BODY RECOMPOSITIONS · NEXUS KNOWLEDGE 2.0

**Rediseño premium · noviembre de 2026** · Sitio estático multipágina con ecommerce de **ebooks informativos** mediante consulta por WhatsApp.

## Estructura

```text
Body_Recompositions_Nexus_Pro_2026/
├── index.html               # Inicio, categorías, ebooks destacados, magazine y carrusel
├── ebooks.html              # Catálogo de 13 guías con búsqueda, filtros y carrito
├── informacion.html         # Historia, investigación, mecanismos, actualidad y fuentes
├── comunidad.html           # Comunidad, FAQ y formulario WhatsApp
├── assets/
│   ├── css/styles.css       # Diseño responsive, menú flotante, barras y animaciones
│   ├── js/data.js           # Datos editables, precios, WhatsApp, reseñas y artículos
│   ├── js/app.js            # Navegación, buscador, carrito y formularios
│   └── img/                 # Logo original, favicon BR, 13 portadas SVG y órbitas
├── robots.txt
└── sitemap.xml
```

## Abrir en VS Code y previsualizar

1. Extrae el ZIP y abre la carpeta en **Visual Studio Code**.
2. Usa **Live Server** y abre `index.html` o, desde la carpeta, ejecuta:

   ```bash
   python -m http.server 8000
   ```

3. Abre `http://localhost:8000/`.
4. Navega Inicio / Ebooks / Información / Comunidad.
5. Para publicar en hosting con soporte HTML estático, sube el **contenido de esta carpeta** a la raíz pública correspondiente (`public_html` en muchos hostings). Mantén las rutas de `assets/`.

## Contenido del catálogo — 13 ebooks

- **Metabolismo:** Reta 10mg, Reta 20mg, Reta 30mg, Reta 40mg bolígrafo, Tirzepatide 10mg.
- **Estética y piel:** Ghk-cu GPlabs 4, Ghk-cu 100mg, Crema Ghk-cu, Serum ghk.
- **Longevidad:** Epitanol, Nad+.
- **Recuperación:** Bpc-157+TB500.
- **Laboratorio:** Agua bac.

**Importante:** los números en mg y las palabras «bolígrafo», «crema», «sérum», «agua» corresponden a **temas/títulos editoriales**, no son venta de productos físicos, pautas de dosificación ni recomendaciones clínicas. Confirmar si «Epitanol» significa «Epitalon» y a qué se refiere exactamente «Ghk-cu GPlabs 4» antes de publicar las guías correspondientes. No se ha cambiado silenciosamente la terminología del catálogo proporcionado.

## Editar precios, WhatsApp, Instagram y reputación

En `assets/js/data.js`:

```js
window.BR_CONFIG = {
  whatsapp: '56986743340',
  whatsappDisplay: '+56 9 8674 3340',
  instagram: '', // Incorporar URL oficial validada
  verifiedSocialProof: false,
  rating: '5,0',
  verifiedCustomers: '+1.000',
};
```

- Los **precios de ebooks** están en `BR_PRODUCTS`, propiedad `price: null`.
- Edita cada importe en CLP, por ejemplo `price: 14990`. **No se reutilizan precios de viales.**
- El hero incluye un módulo de reputación preparado para `★★★★★ 5,0 · valorado por clientes con compra verificada · +1.000 clientes en Chile`, **pero desactivado** mientras los datos no estén validados. Solo usa `verifiedSocialProof: true` con respaldo comprobable de la **marca propia**, nunca cifras de un competidor.
- El carrusel de **7 espacios para testimonios** está configurado con ubicaciones Santiago Centro, Providencia, Las Condes y Ñuñoa, más Valparaíso, Concepción y La Serena. Actualmente muestra **marcadores de posición expresamente identificados**, no reseñas falsas. Sustituir por citas reales, autorizadas, con evidencia de compra cuando se afirme verificación.
- Los links de Instagram y otra comunidad no se inventan. Completar `instagram` al contar con la URL oficial.

## Carrito por WhatsApp

- Cada guía tiene CTA **AGREGAR AL CARRO**.
- La selección puede mantenerse al navegar entre las cuatro páginas usando `localStorage` cuando se sirve desde HTTP/HTTPS.
- El visitante puede agregar varias ediciones, modificar cantidades y eliminar ebooks.
- El formulario solicita nombre, email, ciudad opcional y comentario opcional; además requiere consentimiento para compartir esos datos **solo mediante el mensaje de WhatsApp**.
- El pedido abre `https://wa.me/56986743340?text=...` con la información, nombres de ebooks, cantidades, subtotal (si hay precios), contacto y observaciones. **El cliente aún debe pulsar Enviar en WhatsApp.**
- No existe pasarela de pagos, base de datos, confirmación de compra, descarga PDF automática ni verificación de transacciones. El pago y la entrega digital se coordinan posteriormente.
- La barra de confianza utiliza «Pago coordinado por canal oficial» para evitar afirmar falsamente que hay una pasarela **segura** implementada.

## SEO y contenido científico

- Cuatro páginas con títulos SEO, meta description, `lang="es-CL"`, favicon, Open Graph básico, `sitemap.xml` y `robots.txt`.
- Información sobre péptidos y beneficios **en investigación** redactada distinguiendo evidencia preclínica y ensayos con humanos. Sin instrucciones de administración.
- Fuente estructural de agrupación: <https://www.gplabschile.com/>, usado **solo como referencia de organización** (no se reproducen reseñas ni certificados de ese comercio).
- Fuentes de artículos científicos y regulaciones dentro de `BR_PRODUCTS` y `BR_ARTICLES` en `assets/js/data.js`.
- Antes de publicar, revisar la fecha de las noticias y actualizar referencias obsoletas. No existe sincronización automática.

## Diseño, accesibilidad y UI

- Menú flotante centrado, fondo marino y textos en mayúsculas.
- Logo original en encabezado y footer; favicon derivado del isotipo oficial.
- Barra de confianza marino en todas las páginas con iconos y movimiento hacia la izquierda a 70 segundos por ciclo; se pausa al pasar el cursor.
- Navy, oro luminoso, perla, lila, menta y azul grisáceo. Paneles con glassmorphism, card grids y bordes redondeados.
- Respeta `prefers-reduced-motion`, textos alternativos, labels, estados de foco, botones operativos y estructura semántica.

## Antes de pasar a producción

- [ ] Confirmar nombre oficial de «Epitanol» y la etiqueta «Ghk-cu GPlabs 4».
- [ ] Crear/verificar cada archivo PDF y sus derechos de distribución (los ebooks reales **no se incluyen**).
- [ ] Definir precios de ebooks y condiciones de entrega digital.
- [ ] Revisar razones sociales, políticas de privacidad y venta, devolución y facturación en Chile.
- [ ] Verificar WhatsApp y URLs de redes.
- [ ] Reemplazar los 7 espacios de reseñas por testimonios reales con autorización.
- [ ] Solo habilitar el módulo de «5,0 / +1.000» si se verifica con documentación real de Body Recompositions.
- [ ] Si se integra un procesador real, actualizar de «Pago coordinado» a «Pago seguro» únicamente después de validarlo.
- [ ] Revisar la información científica y avisos regulatorios antes de cada publicación.
- [ ] Probar en servidor HTTPS y en dispositivos reales.

**Estado:** frontend totalmente implementado. Ebooks PDF, precios, verificación de reputación y pagos **pendientes de configuración/validación**.
