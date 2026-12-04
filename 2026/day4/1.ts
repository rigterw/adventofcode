import { Util } from '../util';

const options: string = "roygbv";

export function main(input: string[]): any {

    let cost: number = 0;
    for (let barcode of input) {
        cost += calculateCost(barcode);
    }

    return cost;
}

function calculateCost(barcode: string): number {
    for (let length = 1; length <= barcode.length; length++) {
        if (isValid(barcode, barcode.substring(0, length))) {
            return length;
        }
    }
    return -1;
}

function isValid(barcode: string, section: string): boolean {
    if (section.includes("?")) {
        for (let color of options) {
            if (isValid(barcode, section.replace("?", color))) {
                return true;
            }
        }
        return false;
    }

    return validate(barcode, section);

}

function validate(barcode: string, section: string): boolean {
    for (let i = 0; i < barcode.length; i++) {
        if (!(barcode[i] == "?" || barcode[i] == section[i % section.length])) {
            return false;
        }
    }

    return true;
}