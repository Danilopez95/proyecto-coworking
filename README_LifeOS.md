# LifeOS

LifeOS es una aplicación web de organización personal desarrollada con **HTML, CSS y JavaScript**. Permite gestionar tareas, consultar un calendario, registrar gastos y organizar eventos desde una interfaz común.

## Funcionalidades

- **Inicio:** resumen de la actividad y las tareas.
- **Tareas:** creación, edición, finalización, eliminación y filtrado de tareas.
- **Calendario:** visualización de días, tareas y eventos, con navegación entre meses.
- **Gastos:** registro, edición y eliminación de gastos.
- **Eventos:** creación, edición y eliminación de eventos.

Los datos se guardan en el **localStorage** del navegador, por lo que se conservan al recargar la página en el mismo navegador y origen.

## Tecnologías

- HTML5
- CSS3 (Flexbox y Grid)
- JavaScript
- Vite
- Node.js y npm para el entorno de desarrollo

## Requisitos

Es necesario tener instalados **Node.js** y **npm**, con una versión de Node.js compatible con Vite 8.

Para comprobar la instalación:

```bash
node -v
npm -v
```

## Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir una terminal y entrar en la carpeta `app`, que contiene `package.json`:

   ```bash
   cd app
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección local que indique Vite en la terminal (habitualmente `http://localhost:5173/`).

Para detener el servidor, pulsar `Ctrl + C` en la terminal.

## Comandos npm

| Comando | Descripción |
|---|---|
| `npm install` | Instala las dependencias definidas en `package.json`. |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run build` | Genera los archivos optimizados para producción en `dist/`. |
| `npm run preview` | Permite previsualizar localmente la versión de producción generada. |

> Para ejecutar `npm run preview`, primero se debe ejecutar `npm run build`.

Todos los comandos deben ejecutarse desde la carpeta **`app`**.

## Estructura general

```text
proyecto-coworking/
└── app/
    ├── index.html
    ├── tareas.html
    ├── calendario.html
    ├── gastos.html
    ├── eventos.html
    ├── package.json
    └── src/
        ├── style.css
        ├── main.js
        ├── index.js
        ├── calendario.js
        ├── gastos.js
        └── eventos.js
```

## Almacenamiento

LifeOS utiliza `localStorage` para guardar los datos localmente. No requiere una base de datos ni un servidor backend. Los datos no se sincronizan automáticamente entre dispositivos o navegadores.
