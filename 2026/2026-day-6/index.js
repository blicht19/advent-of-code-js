import { getFileContentsAsArrayOfStrings, getFileNameArgument } from 'library';

const fileName = getFileNameArgument();

const gridMap = new Map();
getFileContentsAsArrayOfStrings(fileName).forEach((line) => {
    const [light, connections] = line.split('-');
    const connectionList = connections.split(',');

    connectionList.forEach((connection) => {
        const aNode = gridMap.getOrInsert(light, new Set());
        const bNode = gridMap.getOrInsert(connection, new Set());
        aNode.add(connection);
        bNode.add(light);
    });
});

const placedKeys = new Set();
const sideLength = Math.sqrt(gridMap.size);
const lightGrid = Array.from({ length: sideLength }, () => new Array(sideLength));

const corner = gridMap.keys().find(key => gridMap.get(key).size === 2);
placedKeys.add(corner);
lightGrid[0][0] = corner;

const edge = Array.from(gridMap.get(corner)).at(0);
placedKeys.add(edge);
lightGrid[0][1] = edge;

for (let x = 2; x < sideLength; x++) {
    const previous = lightGrid[0][x - 1];
    const neighbors = Array.from(gridMap.get(previous));
    const next = neighbors.find(key => gridMap.get(key).size !== 4 && !placedKeys.has(key));
    placedKeys.add(next);
    lightGrid[0][x] = next;
}

for (let y = 1; y < sideLength; y++) {
    for (let x = 0; x < sideLength; x++) {
        const neighbor = lightGrid[y - 1][x];
        const neighbors = Array.from(gridMap.get(neighbor));
        const next = neighbors.find((key) => !placedKeys.has(key));
        placedKeys.add(next);
        lightGrid[y][x] = next;
    }
}

const partOne = (grid) => {
    const midpoint = Math.floor(sideLength / 2);

    return grid[midpoint][midpoint];
}

const partTwo = (grid) => {
    const find = (key) => {
        for (let x = 0; x < sideLength; x++) {
            for (let y = 0; y < sideLength; y++) {
                if (grid[x][y] === key) {
                    return [x, y];
                }
            }
        }

        return null;
    }

    const transformations = [
        ([x, y]) => [x, y],
        ([x, y]) => [-y, x],
        ([x, y]) => [-x, -y],
        ([x, y]) => [y, -x],
        ([x, y]) => [y, x],
        ([x, y]) => [-x, y],
        ([x, y]) => [-y, -x],
        ([x, y]) => [x, -y],
    ];

    const calcOffsets = (expected, actual) => {
        return [expected[0] - actual[0], expected[1] - actual[1]];
    }

    const oneExpectedCoordinates = [47, 30];
    const twoExpectedCoordinates = [29, 59];
    const keyToFind = '2026';

    const oneCoordinates = find('1');
    const twoCoordinates = find('2');
    const keyCoordinates = find(keyToFind);

    for (const transform of transformations) {
        const oneTransformed = transform(oneCoordinates);
        const twoTransformed = transform(twoCoordinates);

        const oneOffsets = calcOffsets(oneExpectedCoordinates, oneTransformed);
        const twoOffsets = calcOffsets(twoExpectedCoordinates, twoTransformed);
        if (oneOffsets[0] !== twoOffsets[0] || oneOffsets[1] !== twoOffsets[1]) {
            continue;
        }

        const keyTranformed = transform(keyCoordinates);
        return `${keyTranformed[0] + oneOffsets[0]},${keyTranformed[1] + oneOffsets[1]}`;
    }
}

console.log(`Part One: ${partOne(lightGrid)}`);
console.log(`Part Two: ${partTwo(lightGrid)}`);