
let graph: Record<string, Node> = {}

let normalMul = 1;
let flipMul = 0;

let bottomY = Infinity;

let coordinates = [[47, 30], [29, 59], [56, 35]];
let offsetX = 0;
let offsetY = 0;

export function main(input: string[]): any {
    const example: boolean = input.length < 11;

    if (example) {
        coordinates = [[11, 20], [10, 22], [12, 20]];
    }
    for (let j = 0; j < 2; j++) {

        for (let i = 0; i < 4; i++) {
            graph = buildGrid(input)
            if (check(i)) {
                const nodeId = example ? 7 : 2026;
                const node = graph[nodeId];
                return `${node.x + offsetX},${node.y + offsetY}`;
            }
        }
        normalMul = 0;
        flipMul = 1;
    }

    return null;
}


function check(iteration: number): boolean {

    let skipCntr = 0;
    for (const node of Object.values(graph)) {
        if (node.neighbours.length == 2) {

            if (skipCntr < iteration) {
                skipCntr++;
                continue;
            }
            node.lock(0, 0);
            break;
        }
    }
    const node1 = graph["1"];
    offsetX = coordinates[0][0] - node1.x;
    offsetY = coordinates[0][1] - node1.y;
    for (let cordId = 0; cordId < coordinates.length; cordId++) {
        const cord = coordinates[cordId];
        const node = graph["" + (cordId + 1)];
        console.log(node.id, node.x + offsetX, node.y + offsetY);
        if ((node.x + offsetX != cord[0]) || node.y + offsetY != cord[1]) {
            return false;
        }
    }

    return true;

}


function buildGrid(input: string[]): Record<string, Node> {
    bottomY = Infinity;
    const graph: Record<string, Node> = {}
    for (const nodeData of input) {
        const data = nodeData.split("-");
        let node = graph[data[0]];
        if (node == null) {
            node = new Node(Number(data[0]));
            graph[data[0]] = node;
        }

        node.init(data[1].split(','), graph);
    }

    return graph;

}



class Node {
    id = -1;
    depth = Infinity;
    edgeDepth = -1;

    x = 0;
    y = 0;
    locked = false;
    neighbours: Node[] = [];

    constructor(id: number) {
        this.id = id;
    }

    lock(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.locked = true;

        if (this.neighbours.length == 2 && this.y != 0) {
            bottomY = this.y;
        }

        if (this.neighbours.length == 3 && this.y != 0 && this.y != bottomY) {
            if (this.x == 0) {
                let edge: Node | undefined = undefined;
                for (const neighbour of this.neighbours) {
                    if (neighbour.locked) {
                        continue;
                    }
                    if (neighbour.neighbours.length < 4) {
                        edge = neighbour;
                    } else {
                        neighbour.lock(x + normalMul, y + flipMul);
                    }
                }
                if (edge != undefined) {
                    edge.lock(x + flipMul, y + normalMul);
                }
            }
            return;
        }
        if (this.neighbours.length == 4 || (this.neighbours.length == 2 && x == 0) || this.neighbours.length == 3 && (y == 0 || y == bottomY)) {
            for (const neighbour of this.neighbours) {
                if (neighbour.locked) {
                    continue;
                }

                if (neighbour.canLock()) {
                    neighbour.lock(x + normalMul, y + flipMul);
                    break;
                }
            }
        }

        if (this.neighbours.length == 2 && x == 0 && y == 0) {
            for (const neighbour of this.neighbours) {
                if (neighbour.locked) {
                    continue;
                }

                if (neighbour.canLock()) {
                    neighbour.lock(x + flipMul, y + normalMul);
                    break;
                }
            }
        }


    }

    init(neighbourIds: string[], graph: Record<string, Node>) {
        for (const id of neighbourIds) {
            let neighbour = graph[id]
            if (neighbour == null) {
                neighbour = new Node(Number(id));
                graph[id] = neighbour;
            }

            neighbour.neighbours.push(this);
            this.neighbours.push(neighbour);
        }
    }



    updateDepth(newDepth: number) {
        if (this.depth <= newDepth) {
            return [];
        }

        this.depth = newDepth;
        return this.neighbours;
    }

    canLock(): boolean {
        let openCounter = 0;
        for (const neighbour of this.neighbours) {
            if (neighbour.locked == false) {
                openCounter++;
            }
        }
        return openCounter <= 2;
    }
}
