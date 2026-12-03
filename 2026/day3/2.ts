import { Util } from '../util';

export function main(input: string[]): any {

    const map: String[][] = Util.splitInput(input);

    let counter: number = 0;

    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            if (map[y][x] != "#") {
                continue;
            }
            for (let y2 = y; y2 < map.length; y2++) {

                for (let x2 = x + 1; x2 < map[y].length; x2++) {
                    if (y2 == y && x2 == x) {
                        continue;
                    }
                    if (map[y2][x2] != "#") {
                        continue;
                    }

                    const lengthX = x2 - x;
                    const lengthY = y2 - y;

                    if (y2 + lengthX >= map.length || x - lengthY < 0) {
                        continue;
                    }

                    if (map[y + lengthX][x - lengthY] == "#" && map[y2 + lengthX][x2 - lengthY] == "#") {
                        counter++;
                    }
                }
            }
        }
    }

    return counter;
}
