import fs from 'fs';
import path from 'path';

function parseCSV(csvText) {
  const lines = csvText.trim().split("\n");

  const headers = lines[0].split(",").map(h => h.trim());

  const data = lines.slice(1).map(line => {
    const values = line.split(",").map(v => v.trim());
    const row = {};

    headers.forEach((header, i) => {
      row[header] = values[i] || null;
    });

    return row;
  });

  return data;
}

function readFiles(csvFileName, jsonSchemaFileName) {
  const dirName = path.dirname(new URL(import.meta.url).pathname)
  const csvPath = path.join(dirName, csvFileName)
  const jsonSchemaPath = path.join(dirName, jsonSchemaFileName)

  const csvText = fs.readFileSync(csvPath, 'utf-8');
  const jsonSchemaText = fs.readFileSync(jsonSchemaPath, 'utf-8');

  return { csvText, jsonSchemaText }
}

function parseToSchema(data, schema) {
  const jsonSchema = JSON.parse(schema)
  const errors = []

  data.forEach((row, rowIndex) => {
    Object.keys(jsonSchema).forEach(column => {
      const rules = jsonSchema[column]
      const value = row[column]

      if (rules.required && value === null) {
        errors.push(`ERR: Fila ${rowIndex + 1} -> La columna "${column}" es obligatoria.`)
        return
      }

      if (rules.type === 'string') {
        if (typeof value !== 'string' && rules.required) {
          errors.push(`ERR: Fila ${rowIndex + 1} -> La columna "${column}" debe ser una cadena.`)
          return
        }

        if (rules.min !== undefined && value.length < rules.min) {
          errors.push(`ERR: Fila ${rowIndex + 1} -> La columna "${column}" debe tener al menos ${rules.min} caracteres.`)
        }

        if (rules.max !== undefined && value.length > rules.max) {
          errors.push(`ERR: Fila ${rowIndex + 1} -> La columna "${column}" debe tener como máximo ${rules.max} caracteres.`)
        }

      } else if (rules.type === 'integer') {
        const intValue = parseInt(value, 10)

        if (isNaN(intValue) && rules.required) {
          errors.push(`ERR: Fila ${rowIndex + 1} -> La columna "${column}" debe ser un entero.`)
          return
        }
        if (rules.min !== undefined && intValue < rules.min) {
          errors.push(`ERR: Fila ${rowIndex + 1} -> La columna "${column}" debe ser al menos ${rules.min}.`)
        }
        if (rules.max !== undefined && intValue > rules.max) {
          errors.push(`ERR: Fila ${rowIndex + 1} -> La columna "${column}" debe ser como máximo ${rules.max}.`)
        }
      } else {
        errors.push(`ERR: Fila ${rowIndex + 1} -> Tipo desconocido para la columna "${column}".`)
      }
    })
  })

  if (errors.length === 0) {
    const parsedData = data.map(row => {
      Object.keys(row).forEach(key => {
        if (row[key] === null) {
          delete row[key]
        }
      })

      return row
    })


    return { data: parsedData }
  }

  return { errors }
}

function writeToJson(data, outputFileName) {
  const dirName = path.dirname(new URL(import.meta.url).pathname)
  const outputFilePath = path.join(dirName, outputFileName)
  fs.writeFileSync(outputFilePath, JSON.stringify(data), 'utf-8');
}

function main() {
  const [csvFileName, jsonSchemaFileName] = process.argv.slice(2);

  if (!csvFileName || !jsonSchemaFileName) {
    console.error('Faltan argumentos. Uso: node 4005_juan-orozco_v1.js <archivo-csv> <archivo-json>');
    return;
  }

  const { csvText, jsonSchemaText } = readFiles(csvFileName, jsonSchemaFileName);

  const data = parseCSV(csvText);
  const { errors, data: parsedData } = parseToSchema(data, jsonSchemaText);

  if (errors) {
    errors.forEach(err => console.error(err));
    return;
  }

  writeToJson(parsedData, csvFileName.replace('.csv', '.json'));
}

main()

/* Esquema JSON

{
  <nombre-columna>: {
    "required": <boolean>,
    "type": <"string" | "integer">,
    "min": <int>,       // Propiedad opcional, para strings es longitud mínima y para enteros es valor mínimo
    "max": <int>        // Propiedad opcional, para strings es longitud máxima y para enteros es valor máximo
  },
  ...
}

  Ejemplo:
{
  "id": { "required": true, "type": "string", "min": 1, "max": 10 },
  "name": { "required": true, "type": "string", "min": 1, "max": 100 },
  "email": { "required": true, "type": "string", "min": 5, "max": 100 },
  "age": { "required": false, "type": "integer", "min": 0, "max": 150 }
}
*/

/* 
# Pruebas
  1) Transformar el archivo `data.csv` al esquema definido en `data.schema.json` sin ningún error.
    - data.csv: 
      id,name,email,age
      1,John Doe,john@example.com,30
      2,Jane Smith,jane@example.com,25
      3,Bob Johnson,bob@example.com,
    - data.schema.json:
      {
        "id": { "required": true, "type": "string", "min": 1, "max": 10 },
        "name": { "required": true, "type": "string", "min": 1, "max": 100 },
        "email": { "required": true, "type": "string", "min": 5, "max": 100 },
        "age": { "required": false, "type": "integer", "min": 0, "max": 150 }
      }
    - Resultado esperado: 
      [{"id":"1","name":"John Doe","email":"john@example.com","age":"30"},{"id":"2","name":"Jane Smith","email":"jane@example.com","age":"25"},{"id":"3","name":"Bob Johnson","email":"bob@example.com"}]
    - Comando: node 4005_juan-orozco_v1.js data.csv data.schema.json

  2) Probar con un archivo CSV que tenga errores de validación según el esquema JSON.
    - data_invalid.csv:
      id,name,email,age
      1,John Doe,john@example.com,30
      2,Jane Smith,jane@example.com,25
      3,Bob Johnson,bob@example.com,200
      4,,noemail,20
      5,Alice Wonderland,alice@example.com,-5
    - data.schema.json:
      {
        "id": { "required": true, "type": "string", "min": 1, "max": 10 },
        "name": { "required": true, "type": "string", "min": 1, "max": 100 },
        "email": { "required": true, "type": "string", "min": 10, "max": 100 },
        "age": { "required": false, "type": "integer", "min": 0, "max": 150 }
      }
    - Resultado esperado:
      ERR: Fila 3 -> La columna "age" debe ser como máximo 150.
      ERR: Fila 4 -> La columna "name" es obligatoria.
      ERR: Fila 4 -> La columna "email" debe tener al menos 10 caracteres.
      ERR: Fila 5 -> La columna "age" debe ser al menos 0.
    - Comando: node 4005_juan-orozco_v1.js data_invalid.csv data.schema.json

  3) Probar con un archivo CSV vacío.
    - empty.csv: (archivo vacío)
    - data.schema.json:
      {
        "id": { "required": true, "type": "string", "min": 1, "max": 10 },
        "name": { "required": true, "type": "string", "min": 1, "max": 100 },
        "email": { "required": true, "type": "string", "min": 5, "max": 100 },
        "age": { "required": false, "type": "integer", "min": 0, "max": 150 }
      }
    - Resultado esperado: (archivo JSON vacío)
      []
    - Comando: node 4005_juan-orozco_v1.js empty.csv data.schema.json
 */