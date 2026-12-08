import { ValueTransformer } from "typeorm";
import * as crypto from "node:crypto";

const ALGO = "aes-256-gcm";

function getKey(): Buffer {
    const raw = process.env.ENCRYPTON_KEY || 'temp_32_char_secret';
    return crypto.createHash('sha256').update(raw).digest();
}

export const aesGcmTransformer: ValueTransformer = {
    to(value?: string | null): string | null {
        if(!value) return value ?? null;
        const iv = crypto.randomBytes(12);
        const cipher = crypto.createCipheriv(ALGO, getKey(), iv);
        const encrypted = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
        const tag = cipher.getAuthTag();
        return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
    },
    from(value?: string | null): string | null {
        if (!value) return value ?? null;
        const parts = value.split(':');
        if(parts.length !== 3) return value;
        const [ivHex, tagHex, dataHex] = parts;
        const decipher = crypto.createDecipheriv(ALGO, getKey(), Buffer.from(ivHex, 'hex'));
        decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
        const decrypted = Buffer.concat([
        decipher.update(Buffer.from(dataHex, 'hex')),
        decipher.final(),
        ]);
        return decrypted.toString('utf8');
    },
};