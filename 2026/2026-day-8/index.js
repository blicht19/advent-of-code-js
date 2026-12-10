import { getFileNameArgument, getFileContentsAsArrayOfStrings } from 'library';

const fileName = getFileNameArgument();
const input = getFileContentsAsArrayOfStrings(fileName);

const seed = input.at(0).split(': ').at(1);
const start = Number.parseInt(input.at(1).split(': ').at(1), 10);
const length = Number.parseInt(input.at(2).split(': ').at(1), 10);

const lengthAtStep = (step) => seed.length + (((step + 1) * ((step + 1) - 1)) / 2);

const stepsRequiredForLength = (length) => {
    let numSteps = Math.floor(Math.sqrt(2 * length));
    let currentLength = lengthAtStep(numSteps);
    if (currentLength == length) {
        return numSteps;
    }

    if (currentLength > length) {
        while (currentLength > length) {
            numSteps--;
            currentLength = lengthAtStep(numSteps);
        }

        if (currentLength < length) {
            return numSteps + 1;
        }

        return numSteps;
    }

    while (currentLength < length) {
        numSteps++;
        currentLength = lengthAtStep(numSteps);
    }

    return numSteps;
}

const charAt = (index) => {
    if (index - 1 < seed.length) {
        return seed.charAt(index - 1);
    }


    const numStepsRequired = stepsRequiredForLength(index);
    const stringLength = lengthAtStep(numStepsRequired);

    return charAt(numStepsRequired + stringLength - index);
}

const getPassword = (startIndex) => {
    let password = '';
    for (let i = 0; i < length; i++) {
        password += charAt(startIndex + i);
    }

    return password;
}

console.log(`Part 1: ${getPassword(start)}`);
console.log(`Part 2: ${getPassword(start + 100000000000000)}`);