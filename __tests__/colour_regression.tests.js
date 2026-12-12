// Recorded from jsColorEngine 1.7.3 before the profile and pool fixes.
// These are drift detectors, independent of the installed LittleCMS version.
// Review intentional changes against the relevant profile and ICC maths.
const path = require('path');
const {Transform, Profile, eIntent} = require('../src/main');
const print = new Profile('file:' + path.join(__dirname, 'GRACoL2006_Coated1v2.icc'));
const adobe = new Profile('file:' + path.join(__dirname, 'AdobeRGB1998.icc'));

test.each([
    ['matrix', adobe, '*sRGB', [120, 80, 20], 'relative', false, [133, 79, 2]],
    ['shadow', '*sRGB', print, [12, 18, 34], 'relative', false, [255, 186, 55, 231]],
    ['shadow', '*sRGB', print, [12, 18, 34], 'relative', true, [247, 203, 123, 210]],
    ['shadow', '*sRGB', print, [12, 18, 34], 'perceptual', false, [245, 187, 90, 219]],
    ['shadow', '*sRGB', print, [12, 18, 34], 'saturation', false, [255, 203, 64, 245]],
    ['proof', print, '*sRGB', [20, 140, 230, 45], 'absolute', false, [183, 111, 48]],
    ['proof', print, '*sRGB', [20, 140, 230, 45], 'relative', false, [195, 118, 50]],
    ['Lab', print, '*Lab', [180, 150, 170, 170], 'relative', false, [61, 126, 130]],
    ['Lab', print, '*Lab', [180, 150, 170, 170], 'relative', true, [52, 126, 130]]
])('%s sample %#', (_, from, to, pixel, intent, BPC, expected) => {
    const t = new Transform({dataFormat: 'int8', buildLut: false, BPC});
    t.create(from, to, eIntent[intent]);
    expect(t.chainInfo()).toContain('Intent: ' + intent);
    expect(t.transform(pixel)).toEqual(expected);
});
