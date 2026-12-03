import { Util } from '../util';

export function main(input: string[]): any {

    const map: String[][] = Util.splitInput(input);

    let counter: number = 0;

    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            if (map[y][x] != "#") {
                continue;
            }

            for (let x2 = x + 1; x2 < map[y].length; x2++) {
                if (map[y][x2] != "#") {
                    continue;
                }

                const length = x2 - x;

                if (y + length >= map.length) {
                    continue;
                }

                if (map[y + length][x] == "#" && map[y + length][x + length] == "#") {
                    counter++;
                }
            }
        }
    }

    return counter;
}
