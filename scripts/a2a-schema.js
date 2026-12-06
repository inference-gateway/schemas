const fs = require('fs');
const yaml = require('js-yaml');
const dumpYaml = require('./dump-yaml.js');
const sortKeysDeep = require('./sort-keys.js');
const { A2A_SCHEMA_JSON, A2A_SCHEMA_YAML } = require('./paths.js');

/** Loads the generated A2A schema from its YAML output. */
const readA2ASchema = () => yaml.load(fs.readFileSync(A2A_SCHEMA_YAML, 'utf8'));

/** Key-sorts the A2A schema and writes it as both JSON and YAML, the single serialization rule for every stage. */
const writeA2ASchema = (schema) => {
  const sortedSchema = sortKeysDeep(schema);
  fs.writeFileSync(A2A_SCHEMA_JSON, JSON.stringify(sortedSchema, null, 2));
  fs.writeFileSync(A2A_SCHEMA_YAML, dumpYaml(sortedSchema));
};

module.exports = { readA2ASchema, writeA2ASchema };
