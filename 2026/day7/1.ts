
const points: Record<string, number[]> = {};
const instructions: Record<string, string[]> = {};
export function main(input: string[]): any {


    for (const line of input) {
        const instruction = line.split(" ");

        if (instruction[2] == "at") {
            const cords = instruction[3].split(",");
            points[instruction[0]] = [Number(cords[0]), Number(cords[1])];

            continue;
        }

        instructions[instruction[0]] = instruction;
    }



    return getPoint("SHOVEL");
}

function center(instruction: string[]): number[] {
    const A = getPoint(instruction[3]);
    const B = getPoint(instruction[5]);

    const X = (A[0] + B[0]) / 2;
    const Y = (A[1] + B[1]) / 2;
    points[instruction[0]] = [X, Y];
    return points[instruction[0]];

}

function shift(instruction: string[]): number[] {

    const point = getPoint(instruction[4]);

    const offset = instruction[2].split(",");
    console.log(instruction[0]);
    points[instruction[0]] = [point[0] + Number(offset[0]), point[1] + Number(offset[1])];

    return points[instruction[0]];

}

function getPoint(pointID: string): number[] {
    console.log("getting ", pointID);
    const point = points[pointID];
    if (point != null) {
        return point;
    }

    const instruction = instructions[pointID];
    console.log(pointID, instruction)
    if (instruction[3] == "from") {
        return shift(instruction)
    }

    return center(instruction);

}