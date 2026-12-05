import { getFileNameArgument, getFileContentsAsString } from 'library';

const fileName = getFileNameArgument();
const input = getFileContentsAsString(fileName);

const allMatch = (barCode, patternLength) => {
    for (let i = 0; i < patternLength; i++) {
        let foundChar = null;
        for (let j = i; j < barCode.length; j += patternLength) {
            const currentChar = barCode.charAt(j);
            if (currentChar === '?') {
                continue;
            } else if (foundChar === null) {
                foundChar = currentChar;
            } else if (currentChar !== foundChar) {
                return false;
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

const partOne = (text) => {
    const barcodes = text.split('\n');
    let count = 0;
    barcodes.forEach((barCode) => {
        count += minInstructionLength(barCode);
    });

    return count;
}

const partTwo = (text) => {
    const barcode = text.replace(/(\n)/gm, "");
    return minInstructionLength(barcode);
}

console.log(`Part One: ${partOne(input)}`);
console.log(`Part Two: ${partTwo(input)}`);