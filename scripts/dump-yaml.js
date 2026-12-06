const yaml = require('js-yaml');

const YAML_NO_WRAP = { lineWidth: -1 };

/** Serializes a generated schema to YAML without line wrapping, so long descriptions stay diff-stable. */
const dumpYaml = (value) => yaml.dump(value, YAML_NO_WRAP);

module.exports = dumpYaml;
