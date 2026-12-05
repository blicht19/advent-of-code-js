import { getFileNameArgument, getFileContentsAsArrayOfStrings, getFileContentsAsString } from 'library';

const fileName = getFileNameArgument();
const input = getFileContentsAsArrayOfStrings(fileName);

const allMatch = (barCode, patternLength) => {
    for (let i = 0; i < patternLength; i++) {
        const usedSet = new Set();
        for (let j = i; j < barCode.length; j += patternLength) {
            if (barCode.charAt(j) !== '?') {
                usedSet.add(barCode.charAt(j));
                if (usedSet.size > 1) {
                    return false;
                }
            }
        }
    }

    return true;
}

const minInstructionLength = (barcode) => {
    for (let i = 1; i < barcode.length; i++) {
        if (allMatch(barcode, i)) {
            return i;
        }
    }

    return barcode.length;
}

const partOne = (barcodes) => {
    let count = 0;
    barcodes.forEach((barCode) => {
        count += minInstructionLength(barCode);
    });

    return count;
}

const partTwo = (text) => {
    const barcode = text.replace(/(\r\n|\n|\r)/gm, "");
    return minInstructionLength(barcode);
}

console.log(`Part One: ${partOne(input)}`);
let partTwoInput = getFileContentsAsString(fileName);
console.log(`Part Two: ${partTwo(partTwoInput)}`);