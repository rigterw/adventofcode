
const graph: Record<string, Node> = {}

export function main(input: string[]): any {
    for (const nodeData of input) {
        const data = nodeData.split("-");
        let node = graph[data[0]];
        if (node == null) {
            node = new Node(Number(data[0]));
            graph[data[0]] = node;
        }

        node.init(data[1].split(','));
    }

    const edgeDepthSearch: Node[] = [];
    let cornerDepthSearch: Node[] = [];
    for (const node of Object.values(graph)) {
        if (node.neighbours.length == 2) {
            cornerDepthSearch.push(node);
        }
    }

    let depth = 0;
    while (cornerDepthSearch.length > 0) {
        const newNodes: Node[] = []
        for (const node of cornerDepthSearch) {
            newNodes.push(...node.updateDepth(depth));
        }

        cornerDepthSearch = newNodes;
        depth++;
    }

    const foundNodes: Node[] = [];

    for (const node of Object.values(graph)) {

        if (node.depth == depth - 2) {
            foundNodes.push(node)
        }
    }
    return foundNodes[0]
}


class Node {
    id = -1;
    depth = Infinity;
    edgeDepth = -1;

    neighbours: Node[] = [];

    constructor(id: number) {
        this.id = id;
    }

    init(neighbourIds: string[]) {
        for (const id of neighbourIds) {
            let neighbour = graph[id]
            if (neighbour == null) {
                neighbour = new Node(Number(id));
                graph[id] = neighbour;
            }

            if (neighbour.neighbours.indexOf(this) == -1) {
                neighbour.neighbours.push(this);
            } else {
                console.log("?");
            }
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

    updateEdgeDepth(newDepth: number) {
        if (this.edgeDepth <= newDepth) {
            return []
        }

        this.edgeDepth = newDepth;
        return this.neighbours;
    }
}
