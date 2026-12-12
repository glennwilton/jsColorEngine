const {Transform, eIntent} = require('../src/main');
const pool = require('../src/pool');
const multicore = {cores: 2, maxThreads: 2, minThreads: 2};
const batch = Array.from({length: 8}, (_, i) => ({
    pixelCount: 16000, data: new Uint8Array(48000).fill(17 + i)
}));

function transform(){
    const t = new Transform({dataFormat: 'int8', buildLut: true});
    t.create('*sRGB', '*AdobeRGB', eIntent.relative);
    return t;
}

afterEach(() => {
    jest.restoreAllMocks();
    pool.destroyAll();
});

test('an error with unsent fragments settles active and queued batches', async () => {
    const t = transform();
    const live = pool.acquire(multicore);
    await live.start();
    const worker = live.all[0];
    const send = worker.postMessage.bind(worker);
    let injected = false;
    jest.spyOn(worker, 'postMessage').mockImplementation((msg, transfers) => {
        if(msg.type !== 'run') return send(msg, transfers);
        injected = true;
        setImmediate(() => worker.emit('message', {type: 'error', id: msg.id, message: 'test failure'}));
    });
    const [first, queued] = await Promise.all([
        t.transformImages(batch, {multicore}), t.transformImages(batch, {multicore})
    ]);
    expect(injected).toBe(true);
    expect(first.workersUsed).toBe(0);
    expect(queued.images).toHaveLength(batch.length);
    expect(live.destroyed).toBe(true);
    const retry = await t.transformImages(batch, {multicore, requireWorkers: true});
    expect(retry.workersUsed).toBe(2);
}, 30000);

test('a late crash preserves completed buffers and calls onImage once per image', async () => {
    const t = transform();
    const live = pool.acquire(multicore);
    await live.start();
    const calls = [];
    const result = await t.transformImages(batch, {multicore, onImage(i, data){
        calls.push({i, data});
        if(calls.length === 1) live.all[0].emit('error', new Error('test crash'));
    }});
    expect(result.workersUsed).toBe(0);
    expect(calls).toHaveLength(batch.length);
    expect(new Set(calls.map(c => c.i)).size).toBe(batch.length);
    for(const {i, data} of calls){
        expect(result.images[i]).toBe(data);
        const expected = t.transformArray(batch[i].data, false, false, false, batch[i].pixelCount);
        expect(Buffer.from(data).equals(Buffer.from(expected))).toBe(true);
    }
}, 30000);

test('requireWorkers propagates startup failures and releases the queue', async () => {
    const live = pool.acquire(multicore);
    jest.spyOn(live, 'start').mockRejectedValue(new Error('test startup failure'));
    const t = transform();
    await expect(t.transformImages(batch, {multicore, requireWorkers: true}))
        .rejects.toThrow(/test startup failure/);
    expect(pool.queueDepth()).toBe(0);
});
