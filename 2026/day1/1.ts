
export function main(input: string[]): any {
    const entries = Array<number>(1000).fill(0);

    for (let line of input) {
        entries[Number(line)]++;
    }
    let one = 0;
    let two = 0;
    let three = 0;
    let oneId = 0;
    let twoId = 0;
    let threeId = 0;

    for (let i = 0; i < entries.length; i++) {
        if (entries[i] >= one) {
            three = two;
            two = one;
            one = entries[i];
            threeId = twoId;
            twoId = oneId;
            oneId = i;
            continue;
        }
        if (entries[i] >= two) {
            three = two;
            two = entries[i];
            threeId = twoId;
            twoId = i;
            continue;
        }
        if (entries[i] >= three) {
            three = entries[i];
            threeId = i;
        }
    }

    return oneId * twoId * threeId;
}