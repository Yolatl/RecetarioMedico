# Estado de preparacion de migracion

Fecha de revision: 2026-12-28

## 1. Commit inicial

Estado: cubierto.

- Se creó el commit inicial `0eba9f6`.
- Se añadieron `.gitignore` y `.gitattributes`.
- Los respaldos, JSON, ejecutables y configuracion local quedaron excluidos.
- La historia se conectó y publicó en `Yolatl/RecetarioMedico`.

## 2. Copia protegida

Estado: cubierto.

- Se conservaron los 533 archivos existentes antes del inventario.
- La copia protegida se encuentra fuera del repositorio, en la carpeta de estado
  persistente del asistente.
- Archivo: `Pac2-protected-copy.zip`
- Tamaño: 144107804 bytes.
- SHA-256:
  `1843553833148ABDD0DF5BB7AFAFEF3719311A91CAE961183A8825C8F53C3D03`

La copia ZIP no contiene datos personales nuevos; conserva exactamente el
contenido original recibido para recuperacion.

## 3. Copias duplicadas

Estado: identificado, no eliminado automaticamente.

- Se encontraron 93 grupos con contenido exactamente duplicado.
- Se encontraron 174 instancias redundantes en esos grupos.
- Se generó `duplicados-exactos.md` con cada ruta y su huella SHA-256.

La eliminación masiva no se aplicó porque pueden existir referencias relativas
distintas desde páginas existentes. Primero debe seleccionarse la versión
vigente de cada grupo y actualizar referencias. Las rutas actuales principales
propuestas son:

- Código principal de recetas: `BdRecetas/`.
- Controles médicos: `ControlesMedicos/`.
- Paciente y prescripciones: `PacRec2/`.
- Recursos generales: `Imagenes/`, `imagenesECG/` y `css/`.

Las copias bajo `boot/`, directorios de respaldo y estructuras `esquemas/`
deben conservarse hasta comprobar que ningún HTML las usa.

## 4. Inventario de páginas

Estado: cubierto.

- Se identificaron 116 páginas HTML físicas.
- Se generó `inventario-paginas.md` con scripts y hojas de estilo referenciados.
- Se generó `inventario-paginas.json` para procesamiento automático.

## 5. Casos clínicos para pruebas

Estado: cubierto con datos sintéticos.

Se creó `CASOS_CLINICOS_PRUEBA.md` con casos anonimizados para:

- Hipertensión y prescripción.
- Paciente mayor con varias patologías.
- Menor de edad.
- Evaluación nutricional incompleta y completa.
- Ejercicio físico.
- Importación y restauración de datos.

Los casos no utilizan nombres, expedientes, teléfonos ni diagnósticos reales.
