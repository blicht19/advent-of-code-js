import { getFileContentsAsArrayOfStrings, getFileNameArgument } from 'library';

const fileName = getFileNameArgument();
const input = getFileContentsAsArrayOfStrings(fileName).map((line) => {
    const [light, connectionList] = line.split('-');
    const connections = connectionList.split(',');

    return { light, connections }
});

const partOne = (manual) => {
    const grid = new Map();

    const addConnection = (a, b) => {
        const aNode = grid.getOrInsert(a, new Set());
        const bNode = grid.getOrInsert(b, new Set());
        aNode.add(b);
        bNode.add(a);
    }

    manual.forEach(({ light, connections }) => {
        connections.forEach((connection) => {
            addConnection(light, connection);
        });
    });

    while (grid.size > 1) {
        const edges = Array.from(grid.entries()).filter(([_, connected]) => connected.size < 4);
        edges.forEach((edge) => {
            edge[1].forEach((connected) => {
                grid.get(connected)?.delete(edge[0]);
            });

            grid.delete(edge[0]);
        })
    }


    return Array.from(grid.keys())[0];
}

const partTwo = (manual) => {
    const gridMap = new Map();

    const addConnection = (a, b) => {
        const aNode = gridMap.getOrInsert(a, new Set());
        const bNode = gridMap.getOrInsert(b, new Set());
        aNode.add(b);
        bNode.add(a);
    }

    manual.forEach(({ light, connections }) => {
        connections.forEach((connection) => {
            addConnection(light, connection);
        });
    });

    const manhattanDistance = (a, b) => {
        const queue = [{ key: a, distance: 0 }];
        const visited = new Set();

        while (queue.length) {
            const { key, distance } = queue.shift();
            if (key === b) {
                return distance;
            }

            if (!visited.has(key)) {
                visited.add(key);

                gridMap.get(key).forEach((neighbor) => {
                    queue.push({ key: neighbor, distance: 1 + distance });
                })
            }
        }
    }

    const possibleCoordinates = (start, distance) => {
        const coordinates = [];
        const [x, y] = start;


        coordinates.push([x, y + distance]);
        coordinates.push([x, y - distance]);
        coordinates.push([x + distance, y]);
        coordinates.push([x - distance, y]);
        for (let i = 1; i < distance; i++) {
            const yDistance = distance - i;
            coordinates.push([x + i, y + yDistance]);
            coordinates.push([x + i, y - yDistance]);
            coordinates.push([x - i, y + yDistance]);
            coordinates.push([x - i, y - yDistance]);
        }

        return coordinates;
    }

    const idToFind = '2026';
    const coordinateOne = [47, 30];
    const coordinateTwo = [29, 59];
    const coordinateThree = [56, 35];

    const possibleCoordinatesOne = new Set(possibleCoordinates(coordinateOne, manhattanDistance('1', idToFind)).map((coordinate) => JSON.stringify(coordinate)));
    const possibleCoordinatesTwo = new Set(possibleCoordinates(coordinateTwo, manhattanDistance('2', idToFind)).map((coordinate) => JSON.stringify(coordinate)));
    const possibleCoordinatesThree = new Set(possibleCoordinates(coordinateThree, manhattanDistance('3', idToFind)).map((coordinate) => JSON.stringify(coordinate)));

    const intersection = possibleCoordinatesOne.intersection(possibleCoordinatesTwo).intersection(possibleCoordinatesThree);
    const possible = Array.from(intersection).map((coord) => {
        const [x, y] = JSON.parse(coord);
        return `${x},${y}`;
    });

    return possible.join(' ');
}

console.log(`Part One: ${partOne(input)}`);
console.log(`Part Two: ${partTwo(input)}`);