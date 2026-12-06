const { readA2ASchema, writeA2ASchema } = require('./a2a-schema.js');
const { A2A_SCHEMA_YAML } = require('./paths.js');

const requiredFieldsMap = require('./parse-proto-required.js');

/**
 * Derives each definition's `required` solely from the proto's field_behavior annotations,
 * because the jsonschema plugin marks every implicit-presence scalar/enum field as required.
 */
function replaceRequiredWithAnnotations(definitions) {
  for (const [typeName, definition] of Object.entries(definitions)) {
    const fields = requiredFieldsMap[typeName];
    if (fields) {
      definition.required = fields;
      console.log(`✓ Added required fields to ${typeName}: [${fields.join(', ')}]`);
    } else if (definition.required) {
      delete definition.required;
      console.log(`✓ Removed plugin-generated required fields from ${typeName}`);
    }
  }
}

const schema = readA2ASchema();

const missingTypes = Object.keys(requiredFieldsMap).filter((typeName) => !schema.definitions[typeName]);
if (missingTypes.length > 0) {
  throw new Error(
    `Messages with REQUIRED annotations have no definition in ${A2A_SCHEMA_YAML}: [${missingTypes}]`
  );
}

replaceRequiredWithAnnotations(schema.definitions);

writeA2ASchema(schema);

console.log('\n✓ Schema updated with required fields');
