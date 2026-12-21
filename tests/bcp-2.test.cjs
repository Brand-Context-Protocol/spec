const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, writeFileSync, mkdirSync } = require('node:fs');
const { REQUIRED_FILES, validatePackage, validateDelivery, sha256 } = require('../validator/index.cjs');
const ROOT = '/.well-known/brand.md';
const claim = { claim: 'Documented warranty wording', use_status: 'conditional',
  evidence_status: 'supported', evidence: 'https://example.org/warranty',
  brand_approval: 'unknown', caveat: 'Only for eligible products in the stated market.',
  exact_text: true, approved_language: 'Exact documented warranty wording.' };

function fixture() {
  const files = {};
  for (const [path, type] of Object.entries(REQUIRED_FILES)) {
    let fields = `bcp_version: "2.0.0"\nfile_type: ${type}\nlast_updated: "2026-10-09"\n`;
    if (type === 'root') {
      fields += 'brand_name: Independent fixture\ntree_version: "1.0.0"\nsource_coverage:\n  status: partial\n  sources: ["https://example.org/guidelines"]\n  gaps: ["Visual assets unavailable"]\n  research_refreshed: false\ndaughter_files:\n';
      for (const [daughter, name] of Object.entries(REQUIRED_FILES)) if (daughter !== ROOT) fields += `  ${name}: ${daughter}\n`;
    } else fields += `parent: ${ROOT}\n`;
    let body = type === 'claims' ? 'Claims need legal or accountable review before use.\n\n```yaml\n' +
      require('js-yaml').dump({ permitted: [], requires_caveat: [claim], forbidden: [] }) + '```\n' :
      type === 'onboarding' ? 'BCP is reference context. Before a brief exists, what would you like to make?\nRead task-relevant sections and retain claim caveats, provenance and gaps.\nFor visuals, ask which accessible connected library or upload holds approved assets.\nA pasted URL does not install a connector, persist knowledge, verify signatures or guarantee complete ingestion.\nPublic browsing is free. Connect to the hosting service for ongoing use through its supported signup and owner/editor workflows.\n' :
      `# ${type}\n\nSource-grounded reference; unavailable information remains an explicit gap.\n`;
    files[path] = '---\n' + fields + '---\n\n' + body;
  }
  return files;
}
function envelope() {
  const files = Object.entries(fixture()).map(([path, content]) => ({ path, content, sha256: sha256(content) }));
  return { response_scope: 'full_tree', content_complete: true,
    available_paths: files.map(f => f.path), integrity_scope: 'unsigned', integrity: null, files };
}
function fails(files, pattern) {
  const result = validatePackage(files);
  assert.equal(result.valid, false, JSON.stringify(result));
  assert.match(result.errors.join('\n'), pattern);
}

test('independent unsigned package passes with explicit gaps and no vendor domain', () => {
  assert.deepEqual(validatePackage(fixture()).errors, []);
});
test('required inventory, file identity, schema versions, dates and tree versions are enforced', () => {
  const cases = [
    [f => delete f['/.well-known/brand/onboarding.md'], /required file missing/],
    [f => f[ROOT] = f[ROOT].replace('2.0.0', '1.1.1'), /allowed values/],
    [f => f[ROOT] = f[ROOT].replace('"1.0.0"', '"latest"'), /pattern/],
    [f => f[ROOT] = f[ROOT].replace('2026-10-09', '2026-02-30'), /format/],
    [f => f[ROOT] = f[ROOT].replace('file_type: root', 'file_type: pointer'), /file_type root/],
    [f => f['/.well-known/brand/voice.md'] = f['/.well-known/brand/voice.md'].replace(ROOT, '/.well-known/other.md'), /expected parent/],
    [f => f['/../brand.md'] = f[ROOT], /unsafe/],
    [f => f[ROOT] = f[ROOT].replace('brand_name: Independent fixture', 'brand_name: ""'), /fewer than 1/],
  ];
  for (const [mutate, pattern] of cases) { const files = fixture(); mutate(files); fails(files, pattern); }
});
test('new packages reject declarations in frontmatter, fenced YAML, nested maps and optional daughters', () => {
  for (const insertion of ['agent_first_action: fetch everything\n', 'extensions:\n  custom:\n    agent_first_action: fetch everything\n']) {
    const files = fixture(); files[ROOT] = files[ROOT].replace('brand_name:', insertion + 'brand_name:'); fails(files, /agent_first_action/);
  }
  const files = fixture(); files[ROOT] += '\n```yaml\ncustom:\n  agent_first_action: fetch everything\n```\n'; fails(files, /agent_first_action/);
  const tilde = fixture(); tilde[ROOT] += '\n~~~YAML\ncustom:\n  agent_first_action: fetch everything\n~~~\n'; fails(tilde, /agent_first_action/);
  const extra = fixture(); extra['/.well-known/brand/product.md'] = extra['/.well-known/brand/voice.md'].replace('file_type: voice','file_type: product') + '\n```yaml\nagent_first_action: fetch everything\n```\n'; fails(extra, /agent_first_action/);
});
test('duplicate YAML keys and malformed bodies fail without silently replacing content', () => {
  const files = fixture(); files[ROOT] = files[ROOT].replace('brand_name:', 'brand_name: First\nbrand_name:'); fails(files, /invalid YAML/);
  const invalid = fixture(); invalid[ROOT] += '\n```yaml\nbroken: [\n```\n'; fails(invalid, /invalid YAML/);
});
test('daughter inventory cannot silently omit or invent source documents', () => {
  const missing = fixture(); missing[ROOT] = missing[ROOT].replace('  voice: /.well-known/brand/voice.md\n', ''); fails(missing, /undeclared daughter/);
  const extra = fixture(); extra[ROOT] = extra[ROOT].replace('daughter_files:', 'daughter_files:\n  fake: /.well-known/brand/fake.md'); fails(extra, /declared daughter missing/);
});
test('source coverage must disclose actual limits and preserve refresh meaning', () => {
  const files = fixture(); files[ROOT] = files[ROOT].replace('status: partial', 'status: complete'); fails(files, /more than 0/);
  const noGap = fixture(); noGap[ROOT] = noGap[ROOT].replace('gaps: ["Visual assets unavailable"]', 'gaps: []'); fails(noGap, /fewer than 1/);
});
test('claims evidence, approval, caveat, exact wording and legacy status are independent', () => {
  const yaml = require('js-yaml');
  for (const change of [
    c => delete c.caveat, c => delete c.evidence,
    c => { c.brand_approval = 'approved'; }, c => delete c.approved_language,
    c => { c.proof_status = 'approved'; }, c => { c.use_status = 'permitted'; },
  ]) {
    const files = fixture(); const changed = structuredClone(claim); change(changed);
    files['/.well-known/brand/claims.md'] = files['/.well-known/brand/claims.md'].replace(/```yaml[\s\S]*?```/, '```yaml\n' + yaml.dump({ permitted: [], requires_caveat: [changed], forbidden: [] }) + '```');
    assert.equal(validatePackage(files).valid, false);
  }
});
test('complete response and exact single-file response both pass', () => {
  const full = envelope(); assert.deepEqual(validateDelivery(full).errors, []);
  const single = { ...full, response_scope: 'path', path: full.files[1].path, files: [full.files[1]] };
  assert.deepEqual(validateDelivery(single).errors, []);
  const root = { ...full, response_scope: 'root', path: ROOT, files: [full.files[0]] };
  assert.deepEqual(validateDelivery(root).errors, []);
});
test('section response cannot claim full_tree or return a different path', () => {
  const full = envelope(); full.files = [full.files[1]];
  assert.match(validateDelivery(full).errors.join('\n'), /inventory mismatch/);
  full.response_scope = 'path'; full.path = ROOT;
  assert.match(validateDelivery(full).errors.join('\n'), /identity mismatch/);
});
test('duplicate, truncated and hash-mismatched full responses fail', () => {
  const duplicate = envelope(); duplicate.files.push(duplicate.files[0]); assert.equal(validateDelivery(duplicate).valid, false);
  const partial = envelope(); partial.content_complete = false; assert.equal(validateDelivery(partial).valid, false);
  const changed = envelope(); changed.files[0].content += 'changed'; assert.match(validateDelivery(changed).errors.join('\n'), /hash mismatch/);
});
test('manifest metadata must not be fabricated for unsigned/legacy responses', () => {
  const full = envelope(); full.integrity_scope = 'publication_manifest'; assert.equal(validateDelivery(full).valid, false);
  full.integrity_scope = 'legacy_per_file'; assert.equal(validateDelivery(full).valid, true);
  full.integrity = {}; assert.equal(validateDelivery(full).valid, false);
});
test('committed example passes the validator', () => {
  const directory = 'examples/2.0';
  const files = fixture();
  if (process.env.UPDATE_BCP_FIXTURE === '1') {
    mkdirSync(directory, { recursive: true }); writeFileSync(directory + '/package.json', JSON.stringify(files, null, 2) + '\n');
  }
  assert.equal(validatePackage(JSON.parse(readFileSync(directory + '/package.json'))).valid, true);
});

test('current taxonomy guidance records discontinued GARM without requiring its tiers', () => {
  const spec = readFileSync('SPEC.md', 'utf8');
  const section = spec.split('### 9.1 ')[1].split('### 9.2')[0];
  assert.match(section, /discontinued.*August 2024/);
  assert.match(section, /adjacency_unsuitable \*\*MAY\*\*/);
  assert.doesNotMatch(section, /\*\*SHOULD\*\* use GARM tiers/);
  assert.match(section, /\*\*SHOULD\*\* use IAB 3\.0 category labels/);
});

test('interop guidance allows only directly copied structured voice values and pins the AdCP reference', () => {
  const section = readFileSync('SPEC.md', 'utf8').split('### 5.8 ')[1].split('### 5.9 ')[0];
  assert.doesNotMatch(section, /\*\*MUST NOT\*\* carry claims, voice, values/);
  assert.match(section, /direct copies of structured `voice\.md` values/);
  assert.match(section, /never independently written or interpreted/);
  assert.match(section, /https:\/\/adcontextprotocol\.org\/schemas\/3\.2\.9\/brand\.json/);
  assert.match(section, /\^\[a-z0-9_\]\+\$/);
});

// Minor and patch declarations preserve the 2.0 contract without accepting unknown releases.
test('2.1.0 packages validate alongside 2.0.0 and 2.0.1; unknown versions fail', () => {
  for (const version of ['2.0.0', '2.0.1', '2.1.0']) {
    const files = Object.fromEntries(Object.entries(fixture()).map(([path, content]) =>
      [path, content.replace('bcp_version: "2.0.0"', `bcp_version: "${version}"`)]));
    assert.equal(validatePackage(files).valid, true);
  }
  for (const version of ['2.0.2', '2.2.0', '3.0.0']) {
    const files = fixture();
    files[ROOT] = files[ROOT].replace('bcp_version: "2.0.0"', `bcp_version: "${version}"`);
    fails(files, /allowed values/);
  }
});

const validAudioYaml = {
  sonic_logos: {
    evidence_status: 'brand_declared',
    generation_policy: 'official_assets_only',
    usage_rules: ['Use the official chime only at video endings.'],
    marks: {
      primary: {
        description: 'Three-note chime.',
        active_through: '2027-12-31',
        fallback: 'short_ping',
        variants: [{
          format: 'wav',
          url: 'https://cdn.example.org/audio/chime.wav',
          sha256: 'a'.repeat(64),
          duration_ms: 1500,
        }],
      },
    },
  },
  voiceover_and_agents: {
    evidence_status: 'brand_confirmed',
    recorded_voiceover: {
      persona: 'Warm and direct narrator.',
      pacing: '140 wpm',
      sample_references: [{
        format: 'mp3',
        url: 'https://cdn.example.org/audio/vo-ref.mp3',
        sha256: 'b'.repeat(64),
        reference_only: true,
      }],
    },
    live_voice_agents: {
      supported_surfaces: ['phone_support', 'in_app_assistant', 'voice_shopping'],
      persona: 'Calm support specialist.',
      pacing: '150 wpm',
      turn_taking: { barge_in_allowed: true, response_length: 'One to two short sentences.' },
      ai_disclosure: { required: true, timing: 'At session start.', disclosure_text: 'This is an automated assistant.' },
    },
    pronunciation_guide: [
      { term: 'EXMPL', category: 'acronym', phonetic: 'E-X-M-P-L', locale: 'en-US' },
    ],
    spoken_styles_to_avoid: ['Hard-sell radio cadence'],
    approved_ai_voices: [
      {
        platform: 'custom-provider',
        voice_id: 'voice-01',
        locale: 'en-US',
        region: 'North America',
        approved_channels: ['phone_support'],
        evidence_status: 'brand_declared',
      },
    ],
  },
  music_direction: {
    evidence_status: 'observed',
    mood: ['grounded'],
    energy: 'Mid-tempo steady pulse.',
    instrumentation: ['acoustic guitar'],
    styles_to_avoid: ['corporate handclaps'],
    ai_generated_music_policy: 'prohibited',
    licensing_notes: 'Sync license required.',
  },
  sound_effects: {
    evidence_status: 'brand_declared',
    character: ['subtle', 'tactile'],
    ui_alerts: [{ id: 'saved', trigger: 'Save complete', description: 'Soft click.' }],
    transitions: [{ id: 'open', trigger: 'Panel opens', description: 'Brief slide.' }],
    ambient_cues: [{ id: 'hold', trigger: 'Call hold', description: 'Low warm tone.' }],
    quiet_mode_and_accessibility: {
      quiet_mode_policy: 'Silence non-critical alerts.',
      respect_system_mute: true,
      non_audio_fallback_required: true,
      max_loudness_lufs: -16,
    },
  },
  rights_and_limits: {
    evidence_status: 'brand_confirmed',
    voice_cloning_policy: 'prohibited',
    sample_reference_default: 'reference_only',
    talent_likeness_limits: ['No synthetic imitation of recorded talent.'],
    approved_channels: ['web', 'phone_support'],
    territories: ['US'],
    rights_valid_through: '2027-12-31',
    ai_training_policy: 'prohibited',
    license_notice: 'Naming or linking a track never grants a license.',
  },
};

function fixtureWithAudio(audioObj = validAudioYaml, frontmatterExtra = '') {
  const yaml = require('js-yaml');
  const files = Object.fromEntries(Object.entries(fixture()).map(([path, content]) =>
    [path, content.replace('bcp_version: "2.0.0"', 'bcp_version: "2.1.0"')]));
  files[ROOT] = files[ROOT].replace('daughter_files:\n', 'daughter_files:\n  audio: /.well-known/brand/audio.md\n');
  const fm = `---\nbcp_version: "2.1.0"\nfile_type: audio\nparent: ${ROOT}\nlast_updated: "2026-12-21"\n${frontmatterExtra}---\n\n`;
  files['/.well-known/brand/audio.md'] = fm + '# Audio\n\n```yaml\n' + yaml.dump(audioObj) + '```\n';
  return files;
}

test('2.1.0 package with optional audio.md passes with pure pointer model and all five areas', () => {
  assert.deepEqual(validatePackage(fixtureWithAudio()).errors, []);
});

test('audio.md rejects undeclared path, wrong identity, insecure URLs, bad hashes, invalid evidence, embedded audio, secrets, duplicates and agent_first_action', () => {
  const yaml = require('js-yaml');

  const undeclared = fixtureWithAudio();
  undeclared[ROOT] = undeclared[ROOT].replace('  audio: /.well-known/brand/audio.md\n', '');
  fails(undeclared, /undeclared daughter/);

  const wrongType = fixtureWithAudio();
  wrongType['/.well-known/brand/audio.md'] = wrongType['/.well-known/brand/audio.md'].replace('file_type: audio', 'file_type: visual');
  fails(wrongType, /expected file_type audio/);

  const wrongParent = fixtureWithAudio();
  wrongParent['/.well-known/brand/audio.md'] = wrongParent['/.well-known/brand/audio.md'].replace(`parent: ${ROOT}`, 'parent: /.well-known/brand/voice.md');
  fails(wrongParent, /expected parent/);

  const httpUrl = structuredClone(validAudioYaml);
  httpUrl.sonic_logos.marks.primary.variants[0].url = 'http://cdn.example.org/audio/chime.wav';
  fails(fixtureWithAudio(httpUrl), /pattern/);

  const badHash = structuredClone(validAudioYaml);
  badHash.sonic_logos.marks.primary.variants[0].sha256 = 'not-a-sha256';
  fails(fixtureWithAudio(badHash), /pattern/);

  const badEvidence = structuredClone(validAudioYaml);
  badEvidence.music_direction.evidence_status = 'guessed';
  fails(fixtureWithAudio(badEvidence), /allowed values/);

  const dataUri = structuredClone(validAudioYaml);
  dataUri.sonic_logos.marks.primary.variants[0].url = 'data:audio/wav;base64,UklGRg==';
  fails(fixtureWithAudio(dataUri), /embedded data URI/);

  for (const secretKey of ['api_key', 'token', 'audio_base64']) {
    const leaked = structuredClone(validAudioYaml);
    leaked.voiceover_and_agents.approved_ai_voices[0][secretKey] = 'forbidden-value';
    fails(fixtureWithAudio(leaked), /forbidden secret or embedded audio/);
  }

  const dupSection = fixtureWithAudio();
  dupSection['/.well-known/brand/audio.md'] += '\n```yaml\n' + yaml.dump({ music_direction: { energy: 'duplicate' } }) + '```\n';
  fails(dupSection, /duplicate audio section music_direction/);

  const directive = fixtureWithAudio();
  directive['/.well-known/brand/audio.md'] += '\n```yaml\nextensions:\n  agent_first_action: play audio\n```\n';
  fails(directive, /agent_first_action/);

  fails(fixtureWithAudio(validAudioYaml, 'api_key: fake-frontmatter-key\n'), /forbidden secret or embedded audio/);

  const bodyDataUri = fixtureWithAudio();
  bodyDataUri['/.well-known/brand/audio.md'] += '\n<audio src="data:audio/wav;base64,UklGRg=="></audio>\n';
  fails(bodyDataUri, /embedded data URI/);

  for (const credUrl of [
    'https://user:pass@cdn.example.org/audio/chime.wav',
    'https://cdn.example.org/audio/chime.wav?access_token=fake-token',
    'https://cdn.example.org/audio/chime.wav?api_key=fake-key',
  ]) {
    const withCreds = structuredClone(validAudioYaml);
    withCreds.sonic_logos.marks.primary.variants[0].url = credUrl;
    fails(fixtureWithAudio(withCreds), /credential-bearing URL/);
  }

  const wrongKey = fixtureWithAudio();
  wrongKey[ROOT] = wrongKey[ROOT].replace('  audio: /.well-known/brand/audio.md\n', '  other: /.well-known/brand/audio.md\n');
  fails(wrongKey, /daughter_files\.audio/);

  for (const bodySnippet of [
    '[sample](https://user:pass@cdn.example.org/a.wav)',
    '<audio src="https://cdn.example.org/a.wav?access_token=fake-token"></audio>',
    '[sample](https://cdn.example.org/a.wav?api_key=fake-key)',
  ]) {
    const withBodyCredUrl = fixtureWithAudio();
    withBodyCredUrl['/.well-known/brand/audio.md'] += `\n${bodySnippet}\n`;
    fails(withBodyCredUrl, /credential-bearing URL/);
  }

  const bodySecret = fixtureWithAudio();
  bodySecret['/.well-known/brand/audio.md'] += '\napi_key: fake-body-key\n';
  fails(bodySecret, /forbidden secret or embedded audio/);

  const embeddedYamlUrl = structuredClone(validAudioYaml);
  embeddedYamlUrl.extensions = { notes: 'Fetch https://cdn.example.org/a.wav?api_key=fake-key' };
  fails(fixtureWithAudio(embeddedYamlUrl), /credential-bearing URL/);
});
