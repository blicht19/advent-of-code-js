import { getFileContentsAsArrayOfStrings, getFileNameArgument } from "library";

const fileName = getFileNameArgument();
const input = getFileContentsAsArrayOfStrings(fileName);

const histogram = new Map();
input.forEach((id) => {
    let count = histogram.get(id);
    if (count) {
        count++;
    } else {
        count = 1;
    }
    histogram.set(id, count);
});

const sortedIds = Array.from(histogram).sort((a, b) => b[1] - a[1]).map((entry) => Number.parseInt(entry[0], 10));


console.log(`Part One: ${sortedIds[0] * sortedIds[1] * sortedIds[2]}`);
console.log(`Part Two: ${sortedIds.at(-1) * sortedIds.at(-2) * sortedIds.at(-3)}`);