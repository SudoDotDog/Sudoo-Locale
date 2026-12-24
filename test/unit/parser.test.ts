/**
 * @author WMXPY
 * @namespace Locale
 * @description Verify
 * @override Unit
 */

import { expect } from 'chai';
import { describe, it } from 'mocha';
import { IETF_LOCALE, POSIX_LOCALE, verifyIETFLocale, verifyPOSIXLocale } from '../../src';

describe('Locale identifiers', (): void => {

    it('keeps Latin American Spanish distinct from Mexico and Spain', (): void => {

        expect(IETF_LOCALE.SPANISH_LATIN_AMERICA).to.equal('es-419');
        expect(POSIX_LOCALE.SPANISH_LATIN_AMERICA).to.equal('es_419');
        expect(verifyIETFLocale('es-419')).to.be.true;
        expect(verifyPOSIXLocale('es_419')).to.be.true;
        expect(IETF_LOCALE.SPANISH_MEXICO).to.equal('es-MX');
        expect(IETF_LOCALE.SPANISH_SPAIN).to.equal('es-ES');
    });

    for (const [tag, expected] of [
        [IETF_LOCALE.CHINESE_HONG_KONG, 'zh-HK'],
        [IETF_LOCALE.CHINESE_SINGAPORE, 'zh-SG'],
        [IETF_LOCALE.ENGLISH_AUSTRALIA, 'en-AU'],
        [IETF_LOCALE.ENGLISH_INDIA, 'en-IN'],
        [IETF_LOCALE.GERMAN_GERMANY, 'de-DE'],
        [IETF_LOCALE.ITALIAN_ITALY, 'it-IT'],
        [IETF_LOCALE.PORTUGUESE_BRAZIL, 'pt-BR'],
        [IETF_LOCALE.PORTUGUESE_PORTUGAL, 'pt-PT'],
    ] as const) {
        it(`supports ${expected} and its underscore form`, (): void => {
            expect(tag).to.equal(expected);
            expect(verifyIETFLocale(expected)).to.be.true;
            expect(verifyPOSIXLocale(expected.replace('-', '_'))).to.be.true;
        });
    }

    it('keeps the public IETF and POSIX identifiers paired and unique', (): void => {

        const keys = Object.keys(IETF_LOCALE) as Array<keyof typeof IETF_LOCALE>;
        expect(Object.keys(POSIX_LOCALE)).to.have.members(keys);
        expect(new Set(Object.values(IETF_LOCALE)).size).to.equal(keys.length);
        for (const key of keys) {
            const tag = IETF_LOCALE[key];
            const name = POSIX_LOCALE[key];
            expect(name).to.equal(tag.replace('-', '_'));
            expect(verifyIETFLocale(tag)).to.be.true;
            expect(verifyPOSIXLocale(name)).to.be.true;
            expect(verifyIETFLocale(name)).to.be.false;
            expect(verifyPOSIXLocale(tag)).to.be.false;
        }
    });

    it('rejects incomplete, unlisted and noncanonical identifiers', (): void => {

        for (const input of ['es', 'es-41', 'es_0419', 'es-999', 'ES-419', 'es_419.UTF-8']) {
            expect(verifyIETFLocale(input)).to.be.false;
            expect(verifyPOSIXLocale(input)).to.be.false;
        }
    });
});
