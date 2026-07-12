# Especificación de la API REST

La API de desarrollo es proporcionada por JSON Server y utiliza el archivo `db.json`.

## Entidad Event

```json
{
  "id": 1,
  "title": "Taller de React",
  "type": "Taller",
  "date": "2026-08-27",
  "time": "09:00",
  "modality": "Presencial",
  "location": "Laboratorio 204",
  "link": "",
  "capacity": 35,
  "speaker": "Ing. Carlos Mendoza",
  "description": "Descripción del evento"
}
```

## Entidad Participant

```json
{
  "id": 1,
  "name": "Nombre del participante",
  "email": "correo@continental.edu.pe",
  "code": "20260001",
  "role": "Estudiante"
}
```

## Entidad Enrollment

```json
{
  "id": 1,
  "eventId": 1,
  "participantId": 1,
  "registeredAt": "2026-07-10T14:30:00.000Z"
}
```

## Reglas de negocio implementadas

- No se admite una segunda inscripción del mismo participante en el mismo evento.
- No se admite una inscripción cuando la capacidad máxima fue alcanzada.
- Los formularios validan campos obligatorios antes de enviar datos.
