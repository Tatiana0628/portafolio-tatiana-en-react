# Portafolio de Tatiana Moreno en React

Portafolio personal de Lizeth Tatiana Moreno Rosero hecho con React y Vite. La información sale de mi hoja de vida.

## Vistas

- Inicio: banner con foto, biografía, redes sociales y botones para ver proyectos y contacto.
- Proyectos: labores que he realizado en mis trabajos, con filtro por categoría y nombre, paginación de 10 y panel con el detalle.
- Stack: tecnologías que conozco, herramientas de inteligencia artificial y línea de tiempo de mi experiencia.
- Contacto: formulario con validaciones, mensaje de agradecimiento y testimonios.

## Requerimientos de cada vista

Inicio
- Banner de presentación con foto, nombre y cargo.
- Menú para ir a las demás vistas.
- Biografía con 3 elementos: formación, experiencia y habilidades.
- 3 redes sociales: GitHub, LinkedIn y WhatsApp.
- 2 botones: Ver proyectos y Contáctame.
- Footer con un resumen de mis datos.

Proyectos
- Tarjetas con 5 datos: nombre, categoría, empresa, cargo y año.
- Carga de los 10 primeros y paginación de 10 por página.
- Botón Ver detalle que abre un panel lateral con 8 datos.
- Filtro por categoría (selector) y por nombre (texto).
- Botones Filtrar y Limpiar.

Stack
- 4 tecnologías con imagen: HTML, CSS, JavaScript y React.
- 2 herramientas de inteligencia artificial: Claude y Gemini.
- Línea de tiempo con 3 experiencias laborales.

Contacto
- Formulario con nombre, apellidos, correo, teléfono y descripción.
- Nombre y apellidos solo letras, máximo 20 caracteres.
- Correo válido y teléfono solo números.
- Todos los campos obligatorios.
- Mensaje de agradecimiento al enviar.
- 5 testimonios.

## Partes del proyecto

- data: mis datos, labores, tecnologías y testimonios.
- services: entrega los datos con una promesa.
- context: comparte el perfil con toda la app.
- components: header, footer, redes sociales y tarjetas.
- pages: las vistas del portafolio.

## Conceptos usados

Componentes, props, useState, useEffect, useContext, eventos, arreglos, objetos y promesas.

## Ramas

Cada módulo se hizo en una rama y luego se unió a main: estructura, inicio, proyectos, stack, contacto y documentacion.

## Cómo ejecutarlo

1. Instalar Node.js.
2. Clonar el repositorio: `git clone https://github.com/Tatiana0628/portafolio-tatiana-en-react.git`
3. Entrar a la carpeta: `cd portafolio-tatiana-en-react`
4. Instalar dependencias: `npm install`
5. Iniciar el proyecto: `npm run dev`
6. Abrir en el navegador: http://localhost:5173
