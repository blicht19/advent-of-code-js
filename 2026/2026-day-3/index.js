import { getFileNameArgument, getFileContentsAs2DCharacterArray } from 'library'

const fileName = getFileNameArgument();
const input = getFileContentsAs2DCharacterArray(fileName);

const isTree = (grid, row, column) => grid[row][column] === '#'

const partOne = (grid) => {
    const isSquare = (leftColumn, rightColumn, topRow) => {
        const sideLength = rightColumn - leftColumn;
        const bottomRow = topRow + sideLength;
        return isTree(grid, bottomRow, leftColumn) && isTree(grid, bottomRow, rightColumn);
    }

    let squares = 0;
    for (let row = 0; row < grid.length - 1; row++) {
        for (let leftColumn = 0; leftColumn < grid[row].length - 1; leftColumn++) {
            if (!isTree(grid, row, leftColumn)) {
                continue;
            }

            for (let rightColumn = leftColumn + 1; rightColumn < grid[row].length && row + rightColumn - leftColumn < grid.length; rightColumn++) {
                if (!isTree(grid, row, rightColumn)) {
                    continue;
                }

                if (isSquare(leftColumn, rightColumn, row)) {
                    squares++;
                }
            }
        }
    }

    return squares;
}

const partTwo = (grid) => {
    const isSquare = (topLeftRow, topLeftColumn, topRightRow, topRightColumn) => {
        const rowDistance = topRightRow - topLeftRow;
        const columnDistance = topRightColumn - topLeftColumn;
        const bottomLeftRow = topLeftRow + columnDistance;
        const bottomLeftColumn = topLeftColumn - rowDistance;
        const bottomRightRow = topRightRow + columnDistance;
        const bottomRightColumn = topRightColumn - rowDistance;

        return isTree(grid, bottomLeftRow, bottomLeftColumn) && isTree(grid, bottomRightRow, bottomRightColumn);
    }

    let squares = 0;
    for (let topLeftRow = 0; topLeftRow < grid.length - 1; topLeftRow++) {
        for (let topLeftColumn = 0; topLeftColumn < grid[topLeftRow].length - 1; topLeftColumn++) {
            if (!isTree(grid, topLeftRow, topLeftColumn)) {
                continue;
            }

            for (let topRightRow = topLeftRow; topRightRow < grid.length; topRightRow++) {

                for (let topRightColumn = topLeftColumn + 1; topRightRow + topRightColumn - topLeftColumn < grid.length && topRightColumn < grid[topRightRow].length; topRightColumn++) {
                    if (!isTree(grid, topRightRow, topRightColumn)) {
                        continue;
                    }

                    if (isSquare(topLeftRow, topLeftColumn, topRightRow, topRightColumn)) {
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