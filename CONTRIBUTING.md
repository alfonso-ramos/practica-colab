# Guía de Contribución

¡Gracias por tu interés en contribuir a este proyecto de práctica de Git! Sigue estos pasos para participar:

## Cómo Contribuir

1. **Haz un Fork del Repositorio**
   - Haz clic en el botón "Fork" en la esquina superior derecha de esta página
   - Esto creará una copia del repositorio en tu cuenta de GitHub

2. **Clona tu Fork**
   ```bash
   git clone https://github.com/tu-usuario/proyecto-colab.git
   cd proyecto-colab
   ```

3. **Configura el Repositorio Remoto**
   ```bash
   git remote add upstream https://github.com/original-owner/proyecto-colab.git
   git fetch upstream
   ```

4. **Crea una Nueva Rama**
   ```bash
   git checkout -b feature/tu-nombre-retos
   ```
   Ejemplo: `git checkout -b feature/juan-estilos`

5. **Selecciona un Reto**
   - Revisa los retos disponibles en `index.html`
   - Elige uno que aún no esté completado o que quieras mejorar

6. **Desarrolla tu Solución**
   - Realiza los cambios necesarios para completar el reto
   - Asegúrate de seguir las mejores prácticas de desarrollo

7. **Haz Commit de tus Cambios**
   ```bash
   git add .
   git commit -m "[TIPO] Breve descripción de los cambios"
   ```
   
   Tipos de commit sugeridos:
   - `[FEAT]` Para nuevas características
   - `[FIX]` Para correcciones de errores
   - `[STYLE]` Para cambios de formato
   - `[DOCS]` Para actualizaciones de documentación

8. **Haz Push a tu Fork**
   ```bash
   git push origin feature/tu-nombre-retos
   ```

9. **Crea un Pull Request**
   - Ve a la pestaña "Pull Requests" en GitHub
   - Haz clic en "New Pull Request"
   - Selecciona la rama `develop` como base
   - Describe los cambios que realizaste
   - Envía el Pull Request

## Reglas de Contribución

- No modifiques el trabajo de otros colaboradores sin su permiso
- Mantén tus commits atómicos y bien documentados
- Sigue el estilo de código existente
- Asegúrate de que tu código funcione correctamente antes de hacer push
- Se respetuoso con otros colaboradores

## Estructura del Proyecto

```
proyecto-colab/
├── index.html         # Página principal
├── styles.css        # Estilos CSS
├── script.js         # Lógica de la aplicación
├── images/           # Directorio para imágenes
├── README.md         # Documentación principal
└── CONTRIBUTING.md   # Esta guía
```

## Proceso de Revisión

1. Crearás un Pull Request a la rama `develop`
2. Revisaré los cambios y proporcionaré retroalimentación
3. Una vez aprobado, fusionaré tus cambios
4. Tu nombre aparecerá en la lista de colaboradores

## Preguntas Frecuentes

**¿Puedo trabajar en más de un reto?**
¡Claro! Solo asegúrate de crear una rama separada para cada reto.

**¿Qué pasa si tengo problemas?**
Abre un "Issue" en el repositorio y con gusto te ayudaré.

¡Gracias por contribuir y feliz codificación! 🚀
