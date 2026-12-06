const fs = require('fs');
const { A2A_JSONRPC_PROTO, A2A_PROTO } = require('./paths.js');

const protoContent = [A2A_PROTO, A2A_JSONRPC_PROTO]
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');

const requiredFields = {};
let currentMessage = null;
let statement = '';

const lines = protoContent.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  const messageMatch = line.match(/^message\s+(\w+)\s*\{/);
  if (messageMatch) {
    currentMessage = messageMatch[1];
    requiredFields[currentMessage] = [];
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

  if (statement.includes('(google.api.field_behavior) = REQUIRED')) {
    const fieldMatch = statement.match(/(?:optional\s+|repeated\s+)?(?:map<[^>]+>|(?:\w+\.)*\w+)\s+(\w+)\s*=\s*\d+/);
    const jsonNameMatch = statement.match(/json_name\s*=\s*"([^"]+)"/);
    if (jsonNameMatch) {
      requiredFields[currentMessage].push(jsonNameMatch[1]);
    } else if (fieldMatch) {
      const fieldName = fieldMatch[1];
      const camelCase = fieldName.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
      requiredFields[currentMessage].push(camelCase);
    } else {
      throw new Error(`Cannot parse REQUIRED field in message ${currentMessage}: ${statement.trim()}`);
    }
  }

  statement = '';
}

const filtered = {};
for (const [msg, fields] of Object.entries(requiredFields)) {
  if (fields.length > 0) {
    filtered[msg] = fields;
  }
}

module.exports = filtered;

if (require.main === module) {
  const assert = require('assert');
  assert.deepStrictEqual(filtered.SendMessageRequest, ['message']);
  assert.deepStrictEqual(filtered.GetTaskRequest, ['id']);
  assert.ok(!Object.values(filtered).some((fields) => fields.includes('tenant')));
  assert.ok(filtered.AgentInterface.includes('protocolVersion'));
  assert.ok(filtered.AgentCard.includes('supportedInterfaces'));
  assert.deepStrictEqual(filtered.JSONRPCRequest, ['jsonrpc', 'method']);
  console.log('✓ parse-proto-required self-check passed');
}
