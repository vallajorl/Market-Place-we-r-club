# Arquitectura de la información — werclub.com

Documento vivo. Describe qué páginas hay, para qué sirve cada una y en qué orden cuenta las cosas. Antes de tocar contenido, ajusta este documento primero.

## Principios

- **Solo clubs de montaña.** No hay páginas ni textos por tipo de club.
- **El menú se organiza por quién usa la app**: lo que tiene **el socio** en el móvil y lo que gestiona **el club** (la junta).
- **Dos caminos en todas partes**: probar gratis o pedir una demo.
- **Sin cifras de uso ni testimonios** hasta tener datos reales de clubs piloto.

## Mapa del sitio

```
/                       Home: qué es y para quién
├── /socio/             Para el socio: todas sus funcionalidades, con ancla cada una
├── /club/              Para el club: todas las funcionalidades de la junta, con ancla cada una
├── /precios/           Cuánto cuesta y qué plan elegir
├── /contacto/          Hablar con una persona; ?motivo=demo para pedir demo
├── /alta/              Crear el club (conversión)
│   └── /alta/enviada/
├── /entrar/            Acceso de clubs que ya existen
│   └── /entrar/enviado/
└── /legal/
    ├── privacidad/
    └── condiciones/
```

Las URL antiguas (`/producto/`, `/para-clubs/`, `/para-clubs/montana/`) redirigen con 301 desde `_redirects`.

## Navegación

| Zona | Contenido |
|---|---|
| Cabecera | Logo · **Para el socio ▾** · **Para el club ▾** · Precios · Contacto · Entrar · Pide una demo · **Prueba gratis** |
| Para el socio ▾ (2 columnas) | Avisos del club · Notificaciones · Alquiler de material · Inscripción a actividades · Compra de merchandising · Carpeta del socio · Mis recibos · Carnet de socio · Mis hitos y acreditaciones de la Escuela · Mi perfil · Ver todo |
| Para el club ▾ (2 columnas) | Ajustes de la entidad · Personalización · Roles y permisos · Gestión de socios · Materiales · Actividades · Merchandising · Escuela · Comunicación · Estadísticas · CRM de contabilidad · Ver todo |
| Móvil (≤ 900 px) | Lo mismo, con los desplegables en una columna dentro del menú |
| Pie | Marca + frase + Prueba gratis / Pide una demo · Para el socio · Para el club · we'r club (Precios, Crear un club, Entrar, Contacto) · © y legales |

Cada enlace del desplegable lleva a un ancla de su página (`/socio/#recibos`, `/club/#roles`…). Los desplegables se abren al pasar el ratón en escritorio y con clic o teclado en cualquier pantalla (`js/nav.js`); el botón se marca como sección actual en `/socio/` y `/club/`.

La cabecera, el pie y el `<head>` común se editan **solo** en `_partials/` y se copian con `node tools/partials.mjs`.

## Recorrido principal

```
Home ──► Para el socio / Para el club ──► Precios ──► Alta ──► Revisa tu email
  ├────────── "Prueba gratis" en cada página ──────────────┘
  └────────── "Pide una demo" ──► /contacto/?motivo=demo (motivo ya elegido)
```

## Estructura de cada página

### Home: "¿Esto es para mi club?"
1. **Hero**: "La app para tu club de montaña." + Prueba gratis / Pide una demo + mockup del móvil.
2. **Para el socio**: 6 tarjetas que enlazan a su ancla en /socio/ + botón "Ver todo".
3. **Para el club**: 6 tarjetas que enlazan a su ancla en /club/ + botón "Ver todo".
4. **El cambio**: Antes / Después.
5. **Contabilidad**: cuotas sin perseguir a nadie (enlaza a /club/#contabilidad).
6. **El día de la salida** (fondo oscuro).
7. **Cómo empezar**: 3 pasos.
8. **Avance de precios** y **CTA final**.

### Para el socio (/socio/)
Hero → subnavegación fija → Avisos (#avisos) + Notificaciones (#notificaciones) → Alquiler de material (#material) → Inscripción a actividades (#actividades) → Compra de merchandising (#merchandising) → Carnet (#carnet) + Mis recibos (#recibos) → "Y además": Carpeta (#carpeta), Hitos y acreditaciones (#hitos), Perfil (#perfil) → CTA.

### Para el club (/club/)
Hero → subnavegación fija → Configuración: Ajustes (#ajustes), Personalización (#personalizacion), Roles y permisos (#roles) → Socios (#socios) → Materiales (#material) → Actividades (#actividades) → Merchandising (#merchandising) → Escuela (#escuela) → Comunicación (#comunicacion) → CRM de contabilidad (#contabilidad) → Estadísticas (#estadisticas) → CTA.

### Precios: "¿Cuánto y cuál elijo?"
Hero → 3 planes por tamaño de club → tabla comparativa → FAQ → CTA.

### Contacto
Canales + formulario. Con `?motivo=demo` se elige "Quiero una demo", el título pasa a "Pide una demo." y en móvil se baja hasta el formulario.

## Pendiente de decidir (contenido)
- **Textos de las funcionalidades nuevas** (Carpeta, Notificaciones, Hitos, Perfil, Ajustes, Personalización, Estadísticas, CRM de contabilidad): revisar que describen lo que hace la app.
- **Nombres de los planes** (Peña, Club, Federación): se mantienen; valorar si encajan con un público solo de montaña.
- **Mensaje de precios y beta**: precio real o "gratis durante la beta"; facturación mensual o anual.
- **Prueba social**: cifras y testimonios cuando haya clubs piloto.
- **Capturas de la app**: son reales (`assets/app/`), sacadas del modo pruebas con datos inventados. Se rehacen con `tools/capturas-app.cjs` cuando cambie la app.

## Aplazado hasta preparar la publicación
Legales (titular, aviso legal, cookies), conexión de formularios al backend, SEO (OG por página, canonical, sitemap, robots, 404), cabeceras de seguridad, analítica y fuentes alojadas en el propio dominio. Detalle en `reviews/audit-plan-full.md`.
