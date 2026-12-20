import { Util } from '../util';

const options: string = "roygbv";

export function main(input: string[]): any {

    let barcode: string = "";
    for (let code of input) {
        barcode += code;
    }

    for (let i = 1; i < barcode.length; i++) {
        console.log(i);
        const parts = splitString(barcode, i);
        if (isValid(parts, parts[0])) {
            return i;
        }
    }
}

function splitString(barcode: string, length: number): string[] {
    const parts: string[] = [];
    let index = 0;
    while (index < barcode.length) {
        parts.push(barcode.substring(index, index + length));

        index += length;
    }
    return parts;
}

function isValid(parts: string[], attempt: string): boolean {
    if (attempt.includes("?")) {
        for (let color of options) {
            if (isValid(parts, attempt.replace("?", color))) {
                return true;
            }
        }
        return false;
    }

    return validate(parts, attempt);
}

function validate(parts: string[], attempt: string) {

    for (let part of parts) {
        for (let i = 0; i < part.length; i++) {

            if (!(part[i] == "?" || part[i] == attempt[i])) {
                return false;
            }
        }
    }
    return true;
}