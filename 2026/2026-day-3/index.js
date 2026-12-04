import { getFileNameArgument, getFileContentsAs2DCharacterArray } from 'library'

const fileName = getFileNameArgument();
const input = getFileContentsAs2DCharacterArray(fileName);

const partOne = (grid) => {
    const isTree = char => char === '#';
    const isSquare = (topLeft, topRight) => {
        const sideLength = topRight.column - topLeft.column;
        const bottomRow = topLeft.row + sideLength;
        if (bottomRow >= grid.length) {
            return false;
        }

        return isTree(grid[bottomRow][topLeft.column]) && isTree(grid[bottomRow][topRight.column]);
    }

    let squares = 0;

    for (let row = 0; row < grid.length - 1; row++) {
        for (let leftColumn = 0; leftColumn < grid[row].length - 1; leftColumn++) {
            if (!isTree(grid[row][leftColumn])) {
                continue;
            }

            for (let rightColumn = leftColumn + 1; rightColumn < grid[row].length && row + rightColumn - leftColumn < grid.length; rightColumn++) {
                if (!isTree(grid[row][rightColumn])) {
                    continue;
                }

                if (isSquare({ row, column: leftColumn }, { row, column: rightColumn })) {
                    squares++;
                }
            }
        }
    }

    return squares;
}

const partTwo = (grid) => {
    const isTree = char => char === '#';
    const isSquare = (topLeft, topRight) => {
        const rowDistance = topRight.row - topLeft.row;
        const columnDistance = topRight.column - topLeft.column;

        const bottomLeftRow = topLeft.row + columnDistance;
        if (bottomLeftRow >= grid.length) {
            return false;
        }

        const bottomLeftColumn = topLeft.column - rowDistance;
        if (bottomLeftColumn < 0) {
            return false;
        }

        if (!isTree(grid[bottomLeftRow][bottomLeftColumn])) {
            return false;
        }

        const bottomRightRow = topRight.row + columnDistance;
        if (bottomRightRow >= grid.length) {
            return false;
        }

        const bottomRightColumn = topRight.column - rowDistance;
        if (bottomRightColumn < 0) {
            return false;
        }

        return isTree(grid[bottomRightRow][bottomRightColumn]);
    }

    let squares = 0;

    for (let topLeftRow = 0; topLeftRow < grid.length - 1; topLeftRow++) {
        for (let topLeftColumn = 0; topLeftColumn < grid[topLeftRow].length - 1; topLeftColumn++) {
            if (!isTree(grid[topLeftRow][topLeftColumn])) {
                continue;
            }

            for (let topRightRow = topLeftRow; topRightRow < grid.length; topRightRow++) {
                const rowDistance = topRightRow - topLeftRow;
                for (let topRightColumn = topLeftColumn + 1; topRightColumn < grid[topRightRow].length; topRightColumn++) {
                    if (!isTree(grid[topRightRow][topRightColumn])) {
                        continue;
                    }

                    if (isSquare({ row: topLeftRow, column: topLeftColumn }, { row: topRightRow, column: topRightColumn })) {
                        squares++;
                    }
                }
            }
        }
    }


    return squares;
}

console.log(`Part One: ${partOne(input)}`);
console.log(`Part Two: ${partTwo(input)}`);