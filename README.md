# RecetarioMedico

Aplicacion web de papeleria dinamica para consultorio medico.

Permite digitalizar recetas, diagnosticos y calculos nutricionales de pacientes
como apoyo al trabajo del profesional medico.

Incluye formatos de prescripciones, dietas, ejercicios, recomendaciones,
evaluacion nutricional, hospitalizacion y consulta de medicamentos.

## Estado actual

Este repositorio conserva la primera version web del proyecto. El sistema
utiliza HTML, CSS y JavaScript, con datos almacenados originalmente mediante
IndexedDB y archivos locales de respaldo.

## Antes de usar datos reales

No se deben publicar respaldos, expedientes de pacientes ni archivos que
contengan informacion sensible. Los siguientes contenidos quedan excluidos
por `.gitignore`:

- Archivos JSON de respaldo.
- Respaldos de bases de datos.
- Ejecutables e instaladores.
- Configuracion local de editores.

## Ejecucion

La aplicacion puede abrirse desde `index.html` en un navegador moderno.
El despliegue oficial requiere primero una migracion de datos, auditoria
de seguridad y validacion clinica.
