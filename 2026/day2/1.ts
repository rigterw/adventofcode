export function main(input: string[]): any {
    const map: String[] = "roygbvroygbv".split("");
    const program: String[] = input[0].split("");
    let currentLetterIndex: number = 0;
    let distance: number = 0;

    for (let com of program) {
        const newIndex = map.indexOf(com, currentLetterIndex);
        if (newIndex == currentLetterIndex) {
            distance += 6;
            continue;
        }

        distance += newIndex - currentLetterIndex;

        currentLetterIndex = newIndex;
        if (currentLetterIndex >= 6) {
            currentLetterIndex -= 6;
        }

    }

    return distance;
}