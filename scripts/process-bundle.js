const fs = require('fs');
const yaml = require('js-yaml');
const sortKeysDeep = require('./sort-keys.js');
const { A2A_DIR, A2A_SCHEMA_JSON, A2A_SCHEMA_YAML, YAML_NO_WRAP } = require('./paths.js');

const BUNDLE_SUFFIX = '.jsonschema.strict.bundle.json';
const DEFINITION_SUFFIX = '.jsonschema.strict.json';
const STRIPPED_PACKAGE_PREFIXES = ['lf.a2a.v1.', 'google.protobuf.'];

/** Strips the proto package prefixes and the plugin's file suffix from a definition name or $ref. */
const stripGeneratedNaming = (name) =>
  [...STRIPPED_PACKAGE_PREFIXES, DEFINITION_SUFFIX].reduce(
    (stripped, part) => stripped.replaceAll(part, ''),
    name
  );

const files = fs
  .readdirSync(A2A_DIR)
  .filter(f => f.endsWith(BUNDLE_SUFFIX))
  .sort();
if (files.length === 0) throw new Error('No bundle files found');

const schema = {
  '$schema': 'http://json-schema.org/draft-07/schema#',
  definitions: {}
};

files.forEach(bundleFile => {
  const bundle = JSON.parse(fs.readFileSync(`${A2A_DIR}/${bundleFile}`, 'utf8'));
  if (bundle.$defs) {
    Object.assign(schema.definitions, bundle.$defs);
  }
});

const normalized = {};
for (const [key, value] of Object.entries(schema.definitions)) {
  normalized[stripGeneratedNaming(key)] = value;
}
schema.definitions = normalized;

/** Calls visit on every object or array in the tree, parent before children, so a visitor can prune what gets walked. */
const walkNodes = (node, visit) => {
  if (typeof node !== 'object' || node === null) return;
  visit(node);
  Object.values(node).forEach(child => walkNodes(child, visit));
};

/** Strips MkDocs snippet markers from a description and drops it when nothing is left. */
const cleanDescription = (node) => {
  if (typeof node.description !== 'string') return;
  const cleaned = node.description
    .replace(/--8<--\s*\[start:\w+\]\s*/g, '')
    .replace(/\s*--8<--\s*\[end:\w+\]/g, '')
    .trim();
  if (cleaned === '') {
    delete node.description;
  } else {
    node.description = cleaned;
  }
};

/** Points a $ref at the merged definitions under their stripped names. */
const normalizeRef = (node) => {
  if (typeof node.$ref !== 'string') return;
  node.$ref = stripGeneratedNaming(node.$ref.replace('#/$defs/', '#/definitions/'));
};

/** Drops patternProperties, which downstream code generators cannot handle. */
const removePatternProperties = (node) => {
  if (node.patternProperties) delete node.patternProperties;
};

const NODE_RULES = [removePatternProperties, cleanDescription, normalizeRef];
walkNodes(schema, node => NODE_RULES.forEach(rule => rule(node)));

const sortedSchema = sortKeysDeep(schema);
fs.writeFileSync(A2A_SCHEMA_JSON, JSON.stringify(sortedSchema, null, 2));
fs.writeFileSync(A2A_SCHEMA_YAML, yaml.dump(sortedSchema, YAML_NO_WRAP));

files.forEach(f => fs.unlinkSync(`${A2A_DIR}/${f}`));

console.log(`✓ Processed ${files.length} bundle files into unified schema`);
