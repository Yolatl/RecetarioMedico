# Casos clinicos anonimizados para pruebas

Todos los casos son sinteticos. No contienen nombres reales, identificadores,
telefonos, expedientes ni datos personales.

## Paciente adulto con hipertension

- Edad calculada: 55 anos.
- Sexo: femenino.
- Diagnostico: hipertension arterial.
- Medicacion: nifedipino 30 mg cada 12 horas.
- Casos de prueba:
  - Edad actual correcta.
  - Fecha de nacimiento en formato ISO.
  - Prescripcion visible una sola vez.
  - Respaldo y restauracion sin perder presentacion o dosis.
  - Exportacion sin datos personales adicionales.

## Paciente mayor con varias patologias

- Edad calculada: 82 anos.
- Sexo: masculino.
- Diagnosticos: insuficiencia cardiaca e hipertension.
- Medicacion controlada con duracion limitada.
- Casos de prueba:
  - Fecha imposible o posterior al dia actual.
  - Telefono vacio y telefono con letras.
  - Dos medicamentos del mismo principio activo.
  - Alerta de revision por edad y poli-farmacia.
  - Auditoria de modificacion y consulta.

## Menor de edad

- Edad calculada: 12 anos.
- Sexo: no especificado.
- Diagnostico: diabetes mellitus tipo 1.
- Casos de prueba:
  - Calculo de edad exacto entre anos bisiestos.
  - Campos requeridos del tutor separados del paciente.
  - Sin indicaciones de dosis basadas solo en peso sin revision clinica.

## Evaluacion nutricional incompleta

- Datos disponibles: peso 68 kg.
- Datos faltantes: talla, sexo y edad.
- Casos de prueba:
  - No mostrar un indice corporal sin talla.
  - Mostrar mensaje explicito de datos faltantes.
  - Permitir guardar los datos disponibles sin inventar valores.

## Evaluacion nutricional completa

- Edad: 45 anos.
- Sexo: masculino.
- Talla: 1.70 m.
- Peso: 68 kg.
- Casos de prueba:
  - IMC esperado cercano a 23.53 kg/m2.
  - Comparacion de resultados antiguos y nuevos.
  - Recalculo al modificar talla o peso.
  - Redondeo consistente en todas las pantallas.

## Ejercicio fisico

- Diagnostico: dolor lumbar.
- Restricciones: sin ejercicio aerobico intenso.
- Casos de prueba:
  - Mostrar solo ejercicios compatibles.
  - Conservar notas profesionales al cambiar de formato.
  - Exportar PDF sin perder saltos y titulos.

## Importacion y restauracion

- Respaldo JSON valido con 20 medicamentos.
- Respaldo JSON vacio.
- JSON truncado.
- JSON con campos desconocidos.
- JSON con un identificador duplicado.
- Casos de prueba:
  - Abortar completamente ante datos invalidos.
  - Informar el numero de registros aceptados y rechazados.
  - No sobrescribir registros existentes sin confirmacion.
  - Crear respaldo automatico antes de restaurar.
