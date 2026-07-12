# Casos de prueba

| ID | Tipo | Caso | Resultado esperado |
|---|---|---|---|
| PU-01 | Unitaria | Renderizar tarjeta de evento | Se muestran título, lugar y enlace de edición |
| PU-02 | Unitaria | Pulsar eliminar en una tarjeta | Se invoca el manejador con el evento correcto |
| PU-03 | Unitaria | Enviar formulario vacío | Se muestran mensajes de validación |
| PI-01 | Integración | Completar y enviar evento válido | Se entrega un objeto con los datos normalizados |
| PI-02 | Integración | Seleccionar evento y participante | Se crea la solicitud de inscripción |
| PF-01 | Funcional | Buscar por texto | Solo se muestran eventos coincidentes |
| E2E-01 | E2E | Buscar evento publicado | La tarjeta correspondiente permanece visible |
| E2E-02 | E2E | Abrir registro y enviar vacío | El formulario informa los campos obligatorios |

## Criterios de aceptación

- Todos los casos automatizados deben finalizar correctamente.
- No deben existir errores en consola durante los flujos principales.
- La interfaz debe adaptarse a escritorio, tableta y móvil.
