# IA PROMT

## Objetivo

Utilizar una herramienta de inteligencia artificial como auditor del briefing realizado para detectar posibles problemas antes de comenzar el desarrollo.

La IA no se utilizará para proponer soluciones, sino para encontrar aspectos ambiguos, riesgos, restricciones que no se hayan tenido en cuenta y preguntas que deberían resolverse.

## Prompt utilizado

> Actúa como consultor de proyectos software. Revisa nuestro briefing. Identifica información ambigua, objetivos mal definidos, restricciones no contempladas, riesgos y preguntas que deberíamos realizar antes de iniciar el desarrollo. No propongas soluciones todavía.
>
> El proyecto consiste en desarrollar una aplicación web de tipo dashboard personal. La aplicación permitirá al usuario organizar planes, actividades, pequeños gastos, hábitos y objetivos desde una única interfaz.
>
> El proyecto será desarrollado por alumnado de DAW y deberá realizarse dentro del plazo establecido para la actividad.
>
> El objetivo principal es crear una aplicación funcional, sencilla de utilizar y accesible desde diferentes dispositivos.
>
> El proyecto contempla un dashboard principal, gestión de planes, actividades, gastos, hábitos y objetivos, además del almacenamiento de los datos y una interfaz responsive.
>
> Analiza el briefing desde el punto de vista de un proyecto software y no propongas soluciones. Devuelve únicamente:
>
> 1. Información ambigua.
> 2. Objetivos mal definidos.
> 3. Restricciones no contempladas.
> 4. Riesgos.
> 5. Preguntas que deberíamos responder antes de comenzar el desarrollo.

## Análisis de la respuesta de la IA

Después de realizar la consulta, se deben revisar las observaciones proporcionadas por la IA y comprobar cuáles son realmente relevantes para el proyecto.

### Información ambigua

Algunos aspectos todavía no están completamente definidos:

- No se ha definido el sistema de usuarios.
- No está completamente especificado qué información tendrá cada tipo de registro.
- No se ha definido el funcionamiento exacto del dashboard.
- No están determinadas todas las tecnologías que se utilizarán.
- No está definido el nivel de seguridad necesario.

Estas cuestiones deberían aclararse antes de comenzar el desarrollo para evitar cambios importantes posteriormente.

### Objetivos que pueden estar poco definidos

El objetivo general está definido de forma bastante clara, pero algunos objetivos específicos necesitan mayor concreción.

Por ejemplo, indicar que se realizará un "seguimiento de hábitos" no determina exactamente qué información se almacenará ni cómo se medirá el progreso.

Lo mismo ocurre con los objetivos personales, ya que sería necesario determinar cómo se representa su progreso.

### Restricciones no contempladas inicialmente

La auditoría permite identificar algunas restricciones que podrían tener importancia:

- Tiempo disponible para el desarrollo.
- Conocimientos técnicos del alumnado.
- Capacidad del servidor o entorno de desarrollo.
- Seguridad de los datos.
- Compatibilidad entre navegadores.
- Adaptación a diferentes dispositivos.
- Protección de datos personales.

### Riesgos identificados

Los principales riesgos detectados son:

| Riesgo | Posible consecuencia |
|---|---|
| Alcance demasiado grande | No terminar el proyecto a tiempo |
| Cambios de requisitos | Tener que rehacer parte del desarrollo |
| Falta de experiencia técnica | Retrasos durante el desarrollo |
| Problemas con la base de datos | Pérdida o errores en la información |
| Errores de seguridad | Exposición de información personal |
| Falta de pruebas | Aparición de errores en la versión final |
| Mala planificación | Acumulación de trabajo al final |

### Preguntas pendientes

Antes de comenzar el desarrollo sería conveniente responder a las siguientes preguntas:

1. ¿Será necesario crear una cuenta para utilizar la aplicación?
2. ¿Qué datos tendrá cada apartado?
3. ¿Qué funcionalidades serán obligatorias?
4. ¿Qué funcionalidades se consideran secundarias?
5. ¿Qué tecnologías se utilizarán?
6. ¿Qué tipo de base de datos se utilizará?
7. ¿Qué dispositivos y navegadores deberán ser compatibles?
8. ¿Qué requisitos de seguridad debe cumplir la aplicación?
9. ¿Qué datos personales se almacenarán?
10. ¿Cuál será exactamente el plazo disponible?

## Conclusión

La auditoría mediante IA ha permitido detectar varios aspectos que todavía necesitan definición.

El briefing inicial sirve como punto de partida, pero antes de comenzar el desarrollo será necesario concretar los requisitos y resolver las principales incertidumbres.

La IA se ha utilizado como herramienta de revisión y detección de problemas, no como herramienta para tomar las decisiones del proyecto.