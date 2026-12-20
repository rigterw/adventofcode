
export function main(input: string[]): any {

    const points: Record<string, number[]> = {}

    let instructions = [];
    for (const line of input) {
        const instruction = line.split(" ");

        if (instruction[2] == "at") {
            const cords = instruction[3].split(",");
            points[instruction[0]] = [Number(cords[0]), Number(cords[1])];

            continue;
        }

        instructions.push(instruction);
    }


    while (instructions.length > 0) {
        const newInstructions = []
        for (const instruction of instructions) {
            if (instruction[2] == "between") {
                if (!center(instruction, points)) {
                    newInstructions.push(instruction);
                }
            } else {

                if (instruction[3] != "from") {
                    return instruction;
                }
                if (!shift(instruction, points)) {
                    newInstructions.push(instruction);
                }

            }
        }

        instructions = newInstructions;
    }

    return points["SHOVEL"]
}

function center(instruction: string[], points: Record<string, number[]>): boolean {
    const A = points[instruction[3]];
    const B = points[instruction[5]];
    console.log(instruction[0], A, B)
    if (A == null || B == null) {
        return false;
    }

    const X = (A[0] + B[0]) / 2;
    const Y = (A[1] + B[1]) / 2;
    console.log(instruction[0]);
    points[instruction[0]] = [X, Y];
    return true;

}

function shift(instruction: string[], points: Record<string, number[]>): boolean {

    const point = points[instruction[5]];

    if (point == null) {
        return false;
    }

    const offset = instruction[2].split(",");
    console.log(instruction[0]);
    points[instruction[0]] = [point[0] + Number(offset[0]), point[1] + Number(offset[1])];

    return true;

}