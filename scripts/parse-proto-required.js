/**
 * Returns the JSON name of a field statement annotated `(google.api.field_behavior) = REQUIRED` -
 * its `json_name` option, else its proto name in camelCase - or null for any other statement.
 * Throws when an annotated statement has no recognizable field, so the sync fails loudly.
 */
function requiredFieldName(statement, messageName) {
  if (!statement.includes('(google.api.field_behavior) = REQUIRED')) {
    return null;
  }
  const jsonNameMatch = statement.match(/json_name\s*=\s*"([^"]+)"/);
  if (jsonNameMatch) {
    return jsonNameMatch[1];
  }
  const fieldMatch = statement.match(/(?:optional\s+|repeated\s+)?(?:map<[^>]+>|(?:\w+\.)*\w+)\s+(\w+)\s*=\s*\d+/);
  if (!fieldMatch) {
    throw new Error(`Cannot parse REQUIRED field in message ${messageName}: ${statement.trim()}`);
  }
  return fieldMatch[1].replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

/**
 * Maps each top-level message in `protoContent` to the JSON names of its REQUIRED fields, in
 * declaration order (`{ MessageName: [camelCaseField, ...] }`). Messages without one are omitted.
 * Takes proto text instead of reading files so the self-check below can feed it fixtures.
 */
function parseRequiredFields(protoContent) {
  const requiredFields = {};
  let currentMessage = null;
  let statement = '';

  for (const line of protoContent.split('\n')) {
    const messageMatch = line.match(/^message\s+(\w+)\s*\{/);
    if (messageMatch) {
      currentMessage = messageMatch[1];
      statement = '';
      continue;
    }

    if (line.match(/^\}/)) {
      currentMessage = null;
      statement = '';
      continue;
    }

    if (!currentMessage) {
      continue;
    }

    statement += ' ' + line.replace(/\/\/.*$/, '').trim();
    if (!statement.includes(';')) {
      continue;
    }

    const fieldName = requiredFieldName(statement, currentMessage);
    if (fieldName) {
      (requiredFields[currentMessage] ??= []).push(fieldName);
    }
    statement = '';
  }

  return requiredFields;
}

module.exports = parseRequiredFields;

const REQUIRED_OPTION = '[(google.api.field_behavior) = REQUIRED]';

function protoMessage(name, ...fieldLines) {
  return [`message ${name} {`, ...fieldLines.map((line) => `  ${line}`), '}'].join('\n');
}

const PARSER_RULES = [
  {
    rule: 'joins a field statement spanning several lines',
    proto: protoMessage('M', 'repeated string ids = 1 [', '  (google.api.field_behavior) = REQUIRED', '];'),
    expected: { M: ['ids'] },
  },
  {
    rule: 'ignores an annotation inside a trailing // comment',
    proto: protoMessage('M', `string note = 1; // ${REQUIRED_OPTION}`),
    expected: {},
  },
  {
    rule: 'prefers the json_name option over the field name',
    proto: protoMessage('M', 'string task_id = 1 [json_name = "taskRef", (google.api.field_behavior) = REQUIRED];'),
    expected: { M: ['taskRef'] },
  },
  {
    rule: 'converts a snake_case field name to camelCase',
    proto: protoMessage('M', `string open_id_connect_url = 1 ${REQUIRED_OPTION};`),
    expected: { M: ['openIdConnectUrl'] },
  },
  {
    rule: 'reads the field name after a map<...> type',
    proto: protoMessage('M', `map<string, string> scopes = 1 ${REQUIRED_OPTION};`),
    expected: { M: ['scopes'] },
  },
  {
    rule: 'reads the field name after a dotted type',
    proto: protoMessage('M', `google.protobuf.Value result = 1 ${REQUIRED_OPTION};`),
    expected: { M: ['result'] },
  },
  {
    rule: 'omits a message without REQUIRED fields',
    proto: [protoMessage('Annotated', `string id = 1 ${REQUIRED_OPTION};`), protoMessage('Plain', 'string id = 1;')].join('\n'),
    expected: { Annotated: ['id'] },
  },
];

if (require.main === module) {
  const assert = require('assert');
  for (const { rule, proto, expected } of PARSER_RULES) {
    assert.deepStrictEqual(parseRequiredFields(proto), expected, rule);
  }
  assert.throws(
    () => parseRequiredFields(protoMessage('M', `oneof = 1 ${REQUIRED_OPTION};`)),
    /Cannot parse REQUIRED field in message M/,
    'throws on a REQUIRED statement without a recognizable field'
  );
  console.log(`✓ parse-proto-required self-check passed (${PARSER_RULES.length + 1} rules)`);
}
