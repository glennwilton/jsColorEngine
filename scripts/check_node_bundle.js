// Exercise the standalone artefacts. Loading src/main.js would hide a missing worker.
'use strict';
const assert = require('node:assert/strict');
const {Transform, eIntent, version} = require('../build/jsColorEngine.js');

async function check(){
    assert.equal(version, require('../package.json').version);
    const t = new Transform({dataFormat: 'int8', buildLut: true});
    t.create('*sRGB', '*AdobeRGB', eIntent.relative);
    const pixelCount = 100000;
    const data = new Uint8Array(pixelCount * 3).fill(123);
    const expected = t.transformArray(data, false, false, false, pixelCount);
    try {
        const result = await t.transformImages([{data, pixelCount}], {
            multicore: {cores: 2, maxThreads: 2}, requireWorkers: true
        });
        assert.equal(result.workersUsed, 2);
        assert.deepEqual(result.images[0], expected);
        console.log('Node bundle ' + version + ' matched sequential output using two workers.');
    } finally {
        await Transform.disablePool();
    }
}

check().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
