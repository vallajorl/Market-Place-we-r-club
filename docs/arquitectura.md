# Arquitectura de la información — werclub.com

Documento vivo. Describe qué páginas hay, para qué sirve cada una y en qué orden cuenta las cosas. Antes de tocar contenido, ajusta este documento primero.

## Modelo de referencia

La organización sigue el patrón de las webs de software por sectores (tomamos como referencia easymanager.app), con nuestra marca, nuestros módulos y nuestro tono:

- **Menú por público y por función**: un desplegable "Para tu club" (una entrada por tipo de club) y otro "Funcionalidades" (módulos agrupados).
- **Dos caminos en todas partes**: probar gratis o pedir una demo.
- **Una página propia por tipo de club**, que cuenta los mismos módulos con los ejemplos de ese tipo de club.
- **La home recorre**: para quién → el cambio → el dolor nº 1 (cuotas) → todo incluido → el día de la actividad → cómo empezar → precios.

Lo que **no** copiamos: cifras de uso y testimonios. No los ponemos hasta tener datos reales de clubs piloto.

## Mapa del sitio

```
/                       Home: para quién es y por qué
├── /para-clubs/        Índice de tipos de club + roles
│   └── /montana/       Página propia: clubs de montaña y naturaleza
├── /producto/          Funcionalidades (la URL se mantiene), por grupos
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

Pendientes de página propia (de momento enlazan a su ancla en `/para-clubs/`): Deportivo (`#deportivo`), Peña y cultural (`#pena-cultural`) y Vecinal (`#vecinal`). Para crear una, copiar `/para-clubs/montana/` y cambiar ejemplos, textos y visuales.

## Navegación

| Zona | Contenido |
|---|---|
| Cabecera | Logo · **Para tu club ▾** · **Funcionalidades ▾** · Precios · Contacto · Entrar · Pide una demo · **Prueba gratis** |
| Para tu club ▾ | Montaña y naturaleza · Deportivo · Peña y cultural · Vecinal · Ver todos los tipos |
| Funcionalidades ▾ | Gestiona el club (Socios y cuotas, Material) · Organiza la actividad (Actividades, Escuela) · Comunica y vende (Comunidad, Merchandising) · Ver todas |
| Móvil (≤ 900 px) | Lo mismo, con los desplegables abiertos dentro del menú |
| 901–1100 px | Se oculta "Pide una demo" de la cabecera para que quepa |
| Pie | Marca + frase + Prueba gratis / Pide una demo · Funcionalidades · Para tu club · we'r club (Precios, Crear un club, Entrar, Contacto) · barra inferior con © y legales |

Los desplegables se abren al pasar el ratón en escritorio y con clic o teclado en cualquier pantalla (`js/nav.js`). El botón del desplegable se marca como sección actual en `/para-clubs/…` y `/producto/`.

La cabecera, el pie y el `<head>` común se editan **solo** en `_partials/` y se copian con `node tools/partials.mjs`.

## Recorrido principal

```
Home ──► Para tu club (tipo) / Funcionalidades ──► Precios ──► Alta ──► Revisa tu email
  ├────────── "Prueba gratis" en cada página ──────────────────┘
  └────────── "Pide una demo" ──► /contacto/?motivo=demo (motivo ya elegido)
```

## Estructura de cada página

### Home: "¿Esto es para mí y por qué?"
1. **Hero**: "La app para tu {club de montaña | club deportivo | peña | asociación vecinal}" (la palabra rota; texto completo para lectores de pantalla; sin rotación si se prefiere menos movimiento) + lema "Tu club, en orden. Y en el bolsillo." + Prueba gratis / Pide una demo + mockup.
2. **Para cada tipo de club**: 4 tarjetas. Montaña lleva a su página; el resto, a su ancla en /para-clubs/.
3. **El cambio**: Antes / Después.
4. **Socios y cuotas**: el dolor nº 1 de la tesorería, con mockup de cuotas.
5. **Todo incluido**: los 6 módulos.
6. **El día de la salida** (fondo oscuro): inscripción, coches, material con QR, asistencia.
7. **Cómo empezar**: 3 pasos.
8. **Avance de precios**.
9. **CTA final** con las dos acciones.

### Para tu club › Montaña: "¿Sirve para un club como el mío?"
Hero con ficha de material QR → Material (EPI, préstamos) → Salidas (nivel, cupo, coches) → El día de la salida → Y el resto del club (Socios y cuotas, Escuela, Comunidad) → CTA.

### Para clubs (índice): "¿Encaja en mi tipo de club?"
Hero → Tipos de club (4, con ancla cada uno; Montaña enlaza a su página) → Roles → CTA.

### Funcionalidades (/producto/): "¿Qué hace exactamente?"
Hero → subnavegación fija por grupos → Gestiona el club (Socios y cuotas, Material) → Organiza la actividad (Actividades, Escuela) → Comunica y vende (Comunidad, Merchandising) → Plataforma (roles: socio, monitor, tesorería, junta) → CTA.

### Precios: "¿Cuánto y cuál elijo?"
Hero → 3 planes → tabla comparativa → FAQ → CTA.

### Contacto
Canales (comercial, soporte, privacidad, prensa) + formulario. Con `?motivo=demo` se elige "Quiero una demo", el título pasa a "Pide una demo." y en móvil se baja hasta el formulario.

## Pendiente de decidir (contenido)
- **Mensaje de precios y beta**: precio real o "gratis durante la beta"; facturación mensual o anual. Hoy se contradicen.
- **Prueba social**: cifras y testimonios cuando haya clubs piloto que se puedan nombrar. Irían tras el hero (cifras) y antes del CTA final (testimonios).
- **Páginas de Deportivo, Peña y cultural y Vecinal**.
- **Mockups**: el de la home (estilo web) y los de producto (estilo app real) no se parecen. Hay que elegir uno.

## Aplazado hasta preparar la publicación
Legales (titular, aviso legal, cookies), conexión de formularios al backend, email fuera de la URL, SEO (OG por página, canonical, sitemap, robots, 404), cabeceras de seguridad, analítica, fuentes alojadas en el propio dominio y revisión de las afirmaciones comerciales. Detalle completo en `reviews/audit-plan-full.md`.
