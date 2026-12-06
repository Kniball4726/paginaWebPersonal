# Spec 006 — Formulario Futurista Transparente de Solicitud de Proyecto

- **ID:** `006`
- **Tipo:** Aplicación Web (Formulario interactivo validado por esquema)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Hasta la `Spec 005`, los clientes interesados debían iniciar contacto únicamente abriendo un enlace `mailto:` o copiando el correo electrónico. El titular solicita crear un **formulario futurista con acabado transparente** que recopile de forma estructurada los **datos del cliente** y el **tipo de desarrollo solicitado** (web, escritorio, software a medida o stack a elección), ubicado en el punto de mayor conversión dentro de la página.

## 2. Ubicación recomendada e implementada

Se implementa como una **sección dedicada `#contacto` inmediatamente después de `#servicios` y antes de `SiteFooter`**, completando el embudo natural **Hero (propuesta) → Servicios (capacidades) → Contacto (acción estructurada)**:

- Evita saturar el Hero o tapar el núcleo 3D en pantallas móviles (`320px`).
- Permite que el acabado transparente (`backdrop-filter: blur(18px)`) deje respirar el fondo 3D de Three.js sin perjudicar la lectura.
- Se conecta con las tarjetas de `#servicios` para que al consultar un servicio se preseleccione automáticamente ese tipo de desarrollo en el formulario.

## 3. Objetivos

- Diseñar un formulario **futurista transparente (glassmorphism óptico)** compatible con modo oscuro y modo claro, manteniendo contraste WCAG AA (≥ 4.5:1) en etiquetas, campos, placeholders y errores.
- Aplicar validación por esquema en `src/domain/inquiryForm.ts` con comportamiento **`onDynamic`** (valida al primer envío y, a partir de allí, valida dinámicamente al editar cada campo), incluyendo **validación condicional** del campo `Stack preferido` cuando el cliente elige `"En el stack que prefieras"`.
- Recolectar los datos del cliente (nombre completo, correo electrónico, empresa/proyecto opcional) y los del desarrollo (tipo de desarrollo solicitado, stack preferido y descripción del proyecto).
- Proveer confirmación clara tras el envío válido con resumen estructurado, acción para abrir el mensaje listo en correo (`mailto:`) y botón para copiar el resumen al portapapeles o iniciar una nueva consulta.

## 4. No objetivos (fuera de alcance en Spec 006)

- Backend propio o envío SMTP directo sin servidor configurado (el servicio queda desacoplado para conectar un endpoint/Formspree/Resend en una iteración futura sin modificar la UI).
- Carga de archivos adjuntos.

## 5. Requisitos funcionales

- **RF-01 (Datos del cliente):** El formulario debe solicitar:
  - `clientName` (obligatorio, mínimo 2 caracteres)
  - `clientEmail` (obligatorio, formato de correo válido)
  - `company` (opcional)
- **RF-02 (Tipo de desarrollo y detalles):** El formulario debe solicitar:
  - `developmentType` (obligatorio: `web` Aplicaciones web, `desktop` Aplicaciones de escritorio, `custom` Software a medida, `stack` En el stack que prefieras)
  - `preferredStack` (opcional por defecto; obligatorio con mínimo 2 caracteres cuando `developmentType === 'stack'`)
  - `projectDetails` (obligatorio, mínimo 15 caracteres)
- **RF-03 (Validación por esquema con UX `onDynamic`):** Los errores no deben mostrarse agresivamente antes del primer intento de envío; tras el primer submit inválido se muestran mensajes específicos por campo con `aria-invalid="true"` y `aria-describedby`, y se revalidan dinámicamente en cada cambio.
- **RF-04 (Conexión con Servicios y navegación):**
  - El menú de navegación (escritorio y móvil) debe incluir acceso directo `"Contacto"` (`#contacto`).
  - Al pulsar `"Consultar sobre este desarrollo"` en cualquier tarjeta de `#servicios`, debe preseleccionarse esa categoría en el formulario y navegar a `#contacto`.
- **RF-05 (Acabado transparente futurista dual):** Contenedor e inputs translúcidos (`backdrop-filter: blur(18px)`) calibrados para `[data-theme="dark"]` y `[data-theme="light"]`, totalmente responsive desde `320px` hasta `1440px+`.
- **RF-06 (Estado enviado y entrega lista):** Al enviar datos válidos, mostrar confirmación accesible (`role="status"`) con el resumen generado, enlace `mailto:` precargado con todos los datos del cliente y botón para copiar el resumen o enviar otra consulta.

## 6. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.1 AA):** Agrupación semántica con `<fieldset>` y `<legend>`, asociación estricta `<label htmlFor>` / `id`, `aria-invalid`, `aria-describedby`, foco automático al primer campo inválido al fallar envío y objetivos táctiles `>= 44px`.
- **RNF-02 (Seguridad y cero dependencias nuevas):** Validación y codificación segura de `mailto:` sin inyección HTML; cero dependencias externas añadidas.
- **RNF-03 (Modularidad):** Dominio en `src/domain/inquiryForm.ts`, hook en `src/hooks/useInquiryForm.ts`, componentes cohesivos en `src/components/contact/` y pase obligatorio de refactorización modular.

## 7. Criterios de aceptación

- [x] **CA-01:** Dados valores incompletos o inválidos, cuando se valida en `src/domain/inquiryForm.ts`, entonces devuelve errores específicos por campo; si `developmentType === 'stack'` y `preferredStack` está vacío, exige especificar el stack.
- [x] **CA-02:** Dado un visitante que intenta enviar el formulario vacío en pantalla, cuando pulsa enviar, entonces aparecen mensajes accesibles (`aria-invalid="true"`) y desaparecen dinámicamente al corregir los campos.
- [x] **CA-03:** Dado un visitante que pulsa consultar en `"Aplicaciones de escritorio"` dentro de `#servicios`, cuando ocurre la interacción, entonces el selector del formulario queda preseleccionado en `"desktop"`.
- [x] **CA-04:** Dado un formulario válido enviado, cuando se completa el envío, entonces se muestra el estado de confirmación con los datos del cliente, enlace `mailto:` codificado, botón para copiar el resumen y opción para reiniciar el formulario.
- [x] **CA-05:** Dado el código refactorizado al cierre de la iteración, cuando se ejecutan `npm run typecheck`, `npm test` y `npm run build`, entonces todos finalizan con código `0`.
