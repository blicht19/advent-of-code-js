import { getFileContentsAsString, getFileNameArgument } from "library";

const fileName = getFileNameArgument();
const input = getFileContentsAsString(fileName);

const colors = 'roygbv';

const distance = (a, b) => {
    const aIndex = colors.indexOf(a);
    const bIndex = colors.indexOf(b);
    if (bIndex > aIndex) {
        return bIndex - aIndex;
    } else {
        return colors.length - aIndex + bIndex;
    }
}

const partOne = (program) => {
    let totalDistance = 0;
    let prevColor = colors[0];

    Array.from(program).forEach((color) => {
        totalDistance += distance(prevColor, color);
        prevColor = color;
    });

    return totalDistance;
}

const partTwo = (program) => {
    const histogram = new Map();
    Array.from(program).forEach((color) => {
        let count = histogram.get(color);
        if (count) {
            count++;
        } else {
            count = 1;
        }
        histogram.set(color, count);
    });

    const furthestAvailableColor = (previousColor) => {
        const previousIndex = colors.indexOf(previousColor);
        for (let i = 0; i < 6; i++) {
            const nextColor = colors.at(previousIndex - i);
            if (histogram.get(nextColor)) {
                return nextColor;
            }
        }
    }

    let totalDistance = 0;
    let prevColor = colors[0];
    for (let i = 0; i < program.length; i++) {
        const nextColor = furthestAvailableColor(prevColor);
        histogram.set(nextColor, histogram.get(nextColor) - 1);
        totalDistance += distance(prevColor, nextColor);
        prevColor = nextColor;
    }

    return totalDistance;
}

console.log(`Part One: ${partOne(input)}`);
console.log(`Part Two: ${partTwo(input)}`);