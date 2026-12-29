# Conversion de IndexedDB a SQLite

Esta migracion conserva los identificadores originales para permitir
comparacion, auditoria y reversibilidad. No debe ejecutarse directamente sobre
datos reales hasta haber probado el proceso con la carpeta
[CASOS_CLINICOS_PRUEBA.md](./CASOS_CLINICOS_PRUEBA.md).

## Bases y almacenes conocidos

| IndexedDB | Object store | Destino SQLite |
|---|---|---|
| `basedeDePersonas` | `personaE` | `patients`, `encounters`, `diagnoses` |
| `basedeFarms` | `farmMedic` | `medications` |
| `basedeSV` | `SignosV` | `vital_signs` |

## Campos a mapear

### Pacientes

| Campo antiguo | Campo nuevo |
|---|---|
| `id` | `legacy_id` |
| `nombre` | `given_name` |
| `apellidos` | `surname` |
| `fechaDeNac` | `birth_date` |
| `Sexo` | `sex` |
| `Localiza` | `phone` |
| `Diagnosticos` | Registro separado en `diagnoses` y `patient_diagnoses` |
| `fecha1`/`fechaUltima` | `encounter_at` |
| `Indicaciones` | `encounter.indication_summary` |
| `Identificacion` | Solo dato de trazabilidad temporal hasta sustituirse por UUID |

No generar claves nuevas a partir de nombre y fecha. La llave primaria nueva
debe ser un UUID; `legacy_id` conserva el valor anterior.

### Medicamentos

| Campo antiguo | Campo nuevo |
|---|---|
| `id` | `legacy_id` |
| `nombre` | `commercial_name` |
| `formula` | `generic_name` |
| `presentacion` | `strength_presentation` |
| `indicacion` | `standard_direction` |
| `tiempoU` | `duration` |
| `control` | `sales_status` |
| `Mecanismo` | `mechanism` |
| `Paque` | `use_description` |
| `Peligros` | `risks` |

Los registros con el mismo medicamento, fuerza y presentación deben compararse
por contenido normalizado antes de combinarse.

### Signos vitales

Los registros `SignosV` deben validarse individualmente antes de insertar
campos numericos. No se debe insertar texto libre dentro de columnas reales.
Registros sin paciente confirmado pueden conservarse temporalmente con
`patient_id = NULL` solo si la estructura final permite ese estado.

## Pasos seguros

1. Crear una copia completa de IndexedDB y el perfil del navegador.
2. Exportar cada Object Store con `tools/export-indexeddb.html`.
3. Validar JSON, contar registros y calcular un hash del archivo exportado.
4. Crear una base SQLite nueva con `migrations/001_initial.sql`.
5. Ejecutar la migracion dentro de una sola transaccion.
6. Guardar todos los registros rechazados en `migration_rejections`.
7. Generar un reporte:
   - registros leidos;
   - registros migrados;
   - registros rechazados;
   - identificadores duplicados;
   - campos modificados o normalizados.
8. Comparar conteos entre origen y destino.
9. Validar casos clinicos y resultados numericos.
10. Realizar una copia cifrada de la base antes de eliminar IndexedDB.

## Ejemplo de transaccion

```sql
BEGIN;

INSERT INTO patients (
    id,
    legacy_id,
    given_name,
    surname,
    birth_date,
    sex,
    phone,
    created_at,
    updated_at
)
VALUES (
    'uuid-generado-por-la-aplicacion',
    'id-antiguo',
    'Nombre',
    'Apellidos',
    '1980-01-31',
    'Masculino',
    '5550000000',
    '2026-12-28T00:00:00Z',
    '2026-12-28T00:00:00Z'
);

COMMIT;
```

La aplicacion debe convertir fechas y tiempos a ISO-8601 antes de escribir
SQLite. Una fecha de nacimiento no debe importarse como fecha completa si el
origen contiene texto libre.

## Validaciones obligatorias

- Ningun registro requerido puede quedar vacío.
- `birth_date` no puede ser posterior a la fecha de migracion.
- Los telefonos solo deben contener símbolos permitidos y deben cifrarse si
  son datos personales sensibles.
- Los identificadores de medicamentos deben conservarse como `legacy_id`.
- Los duplicados exactos deben reportarse, no combinarse automaticamente.
- No borrar IndexedDB hasta confirmar una restauracion completa.

## Recomendacion de cifrado

Para SQLite local se recomienda SQLCipher o cifrado a nivel de archivo mediante
la API DPAPI de Windows. La migracion debe almacenar la llave fuera de la
base y nunca dentro del archivo o del repositorio.
