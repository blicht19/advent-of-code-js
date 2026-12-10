import { getFileNameArgument, getFileContentsAs2DCharacterArray } from 'library';

const fileName = getFileNameArgument();
const grid = getFileContentsAs2DCharacterArray(fileName);

const Tile = {
    OBSTRUCTION: '#',
    UNKNOWN: '.',
    VERTICAL_TRACE: '|',
    HORIZONTAL_TRACE: '-',
    TOP_LEFT_CORNER: 'F',
    TOP_RIGHT_CORNER: '7',
    BOTTOM_LEFT_CORNER: 'L',
    BOTTOM_RIGHT_CORNER: 'J'
};

const connectsToRight = (tile) => {
    return tile === Tile.HORIZONTAL_TRACE
        || tile === Tile.TOP_LEFT_CORNER
        || tile === Tile.BOTTOM_LEFT_CORNER;
}

const connectsToLeft = (tile) => {
    return tile === Tile.HORIZONTAL_TRACE
        || tile === Tile.TOP_RIGHT_CORNER
        || tile === Tile.BOTTOM_RIGHT_CORNER;
}

const connectsToTop = (tile) => {
    return tile === Tile.VERTICAL_TRACE
        || tile === Tile.BOTTOM_LEFT_CORNER
        || tile === Tile.BOTTOM_RIGHT_CORNER;
}

const connectsToBottom = (tile) => {
    return tile === Tile.VERTICAL_TRACE
        || tile === Tile.TOP_LEFT_CORNER
        || tile === Tile.TOP_RIGHT_CORNER;
}

const hasSpaceAbove = (board, row, column) => {
    const aboveRow = row - 1;
    if (aboveRow < 0) {
        return false;
    }

    const aboveTile = board[aboveRow][column];
    return aboveTile === Tile.UNKNOWN || connectsToBottom(aboveTile);
}

const hasSpaceBelow = (board, row, column) => {
    const belowRow = row + 1;
    if (belowRow >= board.length) {
        return false;
    }

    const belowTile = board[belowRow][column];
    return belowTile === Tile.UNKNOWN || connectsToTop(belowTile);
}

const hasSpaceLeft = (board, row, column) => {
    const leftColumn = column - 1;
    if (leftColumn < 0) {
        return false;
    }

    const leftTile = board[row][leftColumn];
    return leftTile === Tile.UNKNOWN || connectsToRight(leftTile);
}

const hasSpaceRight = (board, row, column) => {
    const rightColumn = column + 1;
    if (rightColumn >= board[row].length) {
        return false;
    }

    const rightTile = board[row][rightColumn];
    return rightTile === Tile.UNKNOWN || connectsToLeft(rightTile);
}

const deduceTile = (board, row, column) => {
    const spaceAbove = hasSpaceAbove(board, row, column);
    const spaceBelow = hasSpaceBelow(board, row, column);
    const spaceLeft = hasSpaceLeft(board, row, column);
    const spaceRight = hasSpaceRight(board, row, column);

    if (spaceAbove && spaceBelow && !spaceLeft && !spaceRight) {
        return Tile.VERTICAL_TRACE;
    }

    if (spaceLeft && spaceRight && !spaceAbove && !spaceBelow) {
        return Tile.HORIZONTAL_TRACE;
    }

    if (spaceBelow && spaceRight && !spaceAbove && !spaceLeft) {
        return Tile.TOP_LEFT_CORNER;
    }

    if (spaceBelow && spaceLeft && !spaceAbove && !spaceRight) {
        return Tile.TOP_RIGHT_CORNER;
    }

    if (spaceAbove && spaceRight && !spaceBelow && !spaceLeft) {
        return Tile.BOTTOM_LEFT_CORNER;
    }

    if (spaceAbove && spaceLeft && !spaceBelow && !spaceRight) {
        return Tile.BOTTOM_RIGHT_CORNER;
    }

    const leftTile = board.at(row).at(column - 1);
    const rightTile = board.at(row).at(column + 1);
    const aboveTile = board.at(row - 1)?.at(column);
    const belowTile = board.at(row + 1)?.at(column);

    if (connectsToBottom(aboveTile) && connectsToTop(belowTile)) {
        return Tile.VERTICAL_TRACE;
    }

    if (connectsToRight(leftTile) && connectsToLeft(rightTile)) {
        return Tile.HORIZONTAL_TRACE;
    }

    if (connectsToLeft(rightTile) && connectsToTop(belowTile)) {
        return Tile.TOP_LEFT_CORNER;
    }

    if (connectsToRight(leftTile) && connectsToTop(belowTile)) {
        return Tile.TOP_RIGHT_CORNER;
    }

    if (connectsToBottom(aboveTile) && connectsToLeft(rightTile)) {
        return Tile.BOTTOM_LEFT_CORNER;
    }

    if (connectsToBottom(aboveTile) && connectsToRight(leftTile)) {
        return Tile.BOTTOM_RIGHT_CORNER;
    }

    return Tile.UNKNOWN;
}

const deduceTiles = (board) => {
    let deducedTile = true;
    while (deducedTile) {
        deducedTile = false;
        for (let row = 0; row < board.length; row++) {
            for (let column = 0; column < board[row].length; column++) {
                if (board[row][column] === Tile.UNKNOWN) {
                    const tile = deduceTile(board, row, column);
                    if (tile !== Tile.UNKNOWN) {
                        board[row][column] = tile;
                        deducedTile = true;
                    }
                }
            }
        }
    }
}

const printTimeForTile = (board, row, column) => {
    const tile = board[row][column];
    let basePrintTime;
    switch (tile) {
        case Tile.VERTICAL_TRACE:
            basePrintTime = 2;
            break;
        case Tile.HORIZONTAL_TRACE:
            basePrintTime = 3;
            break;
        case Tile.TOP_LEFT_CORNER:
            basePrintTime = 5;
            break;
        case Tile.TOP_RIGHT_CORNER:
            basePrintTime = 7;
            break;
        case Tile.BOTTOM_LEFT_CORNER:
            basePrintTime = 11;
            break;
        case Tile.BOTTOM_RIGHT_CORNER:
            basePrintTime = 13;
            break;
        default:
            basePrintTime = 0;
            break;
    }

    const positionFactor = 1 + row + (1000 * column);
    return positionFactor * basePrintTime;
}

const calculatePrintTime = (board) => {
    let time = 0;
    for (let row = 0; row < board.length; row++) {
        for (let column = 0; column < board[row].length; column++) {
            time += printTimeForTile(board, row, column);
        }
    }

    return time;
}

const partOne = () => {
    deduceTiles(grid);
    return calculatePrintTime(grid);
}

console.log(`Part One: ${partOne()}`);