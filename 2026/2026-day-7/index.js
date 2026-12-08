import { getFileNameArgument, getFileContentsAsArrayOfStrings } from 'library';

const fileName = getFileNameArgument();
const lines = getFileContentsAsArrayOfStrings(fileName);

const InstructionType = {
    AT: 'at',
    FROM: 'from',
    BETWEEN: 'between'
}

const parseCoordinate = (coordinateString) => {
    const [x, y] = coordinateString.split(',');
    return [Number.parseInt(x, 10), Number.parseInt(y, 10)];
}

const instructions = new Map();
lines.forEach((line) => {
    const words = line.split(' ');
    const key = words[0];
    const instruction = {};

    if (line.includes(InstructionType.AT)) {
        instruction.type = InstructionType.AT;
        instruction.location = parseCoordinate(words[3]);
    } else if (line.includes(InstructionType.FROM)) {
        instruction.type = InstructionType.FROM;
        instruction.distances = parseCoordinate(words[2]);
        instruction.from = words[4];
    } else {
        instruction.type = InstructionType.BETWEEN;
        instruction.firstLocation = words[3];
        instruction.secondLocation = words[5];
    }

    instructions.set(key, instruction);
});

const partOne = (instructions) => {
    const midpoint = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const knownLocations = new Map();

    const findLocation = (key) => {
        if (knownLocations.has(key)) {
            return knownLocations.get(key);
        }

        let location;
        const instruction = instructions.get(key);
        switch (instruction.type) {
            case InstructionType.AT:
                location = instruction.location;
                break;
            case InstructionType.FROM:
                const { from, distances } = instruction;
                const otherLocation = findLocation(from);
                location = [otherLocation[0] + distances[0], otherLocation[1] + distances[1]];
                break;
            case InstructionType.BETWEEN:
                const first = findLocation(instruction.firstLocation);
                const second = findLocation(instruction.secondLocation);
                location = midpoint(first, second);
                break;
            default:
                throw new Error(`Invalid instruction type: ${instruction.type}`);
        }

        knownLocations.set(key, location);
        return location;
    }

    const shovelLocation = findLocation('SHOVEL');
    return `${shovelLocation[0]},${shovelLocation[1]}`;
}

console.log(`Part One: ${partOne(instructions)}`);