import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {reuseInputMappingArtifact} from './lib/input-mapping-artifact.mjs';

test('an editorial edit reuses a complete scientific projection but composition and corruption regenerate it', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'brain-mapping-artifact-'));
    try {
        for (const name of ['docs/foods', 'docs/substances', 'docs/biological-targets', 'system/sec-assessments', 'registry', 'scripts/lib', 'src/lib', 'src/data', 'system']) {
            fs.mkdirSync(path.join(dir, name), {recursive: true});
        }
        for (const name of ['package-lock.json', 'system/food-target-research.json']) {
            fs.writeFileSync(path.join(dir, name), '{}');
        }
        const relative = 'docs/foods/example.md';
        const source = path.join(dir, relative);
        function write(iron, introduction) {
            fs.writeFileSync(source, `---\nnutrition_per_100g:\n  iron_mg: ${iron}\n---\n\n${introduction}\n`);
        }
        let count = 0;
        const build = () => reuseInputMappingArtifact(dir, {brs: 'BRS1'}, () => ({
            source_records: [relative], source_revision: fs.statSync(source).mtimeMs, count: ++count,
        }));

        write(1, 'First introduction');
        assert.equal(build().count, 1);
        write(1, 'Edited introduction');
        assert.equal(build().count, 1);
        write(2, 'Edited introduction');
        assert.equal(build().count, 2);

        const cache = path.join(dir, '.brain-build-cache/scientific');
        const [artifact] = fs.readdirSync(cache);
        fs.appendFileSync(path.join(cache, artifact), 'corrupt');
        assert.equal(build().count, 3);
        fs.writeFileSync(path.join(cache, artifact), 'null\n');
        assert.equal(build().count, 4);
        fs.writeFileSync(path.join(dir, 'system/dietary-input-historical-baseline.json'), '{}');
        assert.equal(build().count, 5);
        fs.writeFileSync(path.join(dir, 'system/dietary-input-identity-reconciliations.json'), '{}');
        assert.equal(build().count, 6);
        const form = path.join(dir, 'docs/substances/example.md');
        fs.writeFileSync(form, '## Free form {#free-form}');
        assert.equal(build().count, 7);
        fs.writeFileSync(form, '## Bound form {#bound-form}');
        assert.equal(build().count, 8);
    } finally {
        fs.rmSync(dir, {recursive: true, force: true});
    }
});
