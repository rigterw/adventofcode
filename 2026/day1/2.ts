
export function main(input: string[]): any {
    const entries = Array<number>(1000).fill(0);

    for (let line of input) {
        entries[Number(line)]++;
    }
    let one = Infinity;
    let two = Infinity;
    let three = Infinity;
    let oneId = 0;
    let twoId = 0;
    let threeId = 0;

    for (let i = 0; i < entries.length; i++) {
        if (entries[i] == 0) {
            continue;
        }
        if (entries[i] <= one) {
            three = two;
            two = one;
            one = entries[i];
            threeId = twoId;
            twoId = oneId;
            oneId = i;
            continue;
        }
        if (entries[i] <= two) {
            three = two;
            two = entries[i];
            threeId = twoId;
            twoId = i;
            continue;
        }
        if (entries[i] <= three) {
            three = entries[i];
            threeId = i;
        }
    }
    console.log(one, two, three)
    return oneId * twoId * threeId;
}