const { readA2ASchema, writeA2ASchema } = require('./a2a-schema.js');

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

replaceRequiredWithAnnotations(schema.definitions || {});

for (const typeName of Object.keys(requiredFieldsMap)) {
  if (!schema.definitions || !schema.definitions[typeName]) {
    console.warn(`⚠ Warning: Type ${typeName} not found in schema`);
  }
}

writeA2ASchema(schema);

console.log('\n✓ Schema updated with required fields');
