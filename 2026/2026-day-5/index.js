import { getFileNameArgument, getFileContentsAsString } from 'library';

const input = getFileContentsAsString(getFileNameArgument()).split(' ').map((button) => button.substring(1, button.length - 1));

const pressButton = (button, currentVal) => {
    switch (button.charAt(0)) {
        case '*':
            return currentVal * Number(button.substring(1));
        case '/':
            return Math.floor(currentVal / Number(button.substring(1)));
        case 'o':
            return Number.parseInt(currentVal.toString(8), 10);
        case 'b':
            return Math.floor(currentVal / 10);
        default: {
            if (button.includes('->')) {
                const [original, replacement] = button.split('->');
                return Number.parseInt(currentVal.toString(10).replaceAll(original, replacement));
            }

            return currentVal * 10 + Number.parseInt(button, 10);
        }
    }
}

const setSum = (set) => Array.from(set.values()).reduce((prev, current) => prev + current, 0);

const partOne = (buttons) => {
    const pressButtonSequence = (buttons) => {
        let value = 0;
        buttons.forEach((button) => {
            value = pressButton(button, value);
        });

        return value;
    }

    const visited = new Set([0]);

    buttons.forEach((firstButton) => {
        visited.add(pressButtonSequence([firstButton]));
        buttons.forEach((secondButton) => {
            visited.add(pressButtonSequence([firstButton, secondButton]));

            buttons.forEach((thirdButton) => {
                visited.add(pressButtonSequence([firstButton, secondButton, thirdButton]));
            });
        });
    });

    return setSum(visited);
}

const partTwo = (buttons) => {
    const visited = new Set();

    const visit = (button, value) => {
        const nextValue = pressButton(button, value);
        if (visited.has(nextValue) || nextValue > 9999) {
            return;
        }

        visited.add(nextValue);

        buttons.forEach((nexButton) => {
            visit(nexButton, nextValue);
        });
    }

    buttons.forEach((button) => {
        visit(button, 0);
    });

    return setSum(visited);
}

console.log(`Part One: ${partOne(input)}`);
console.log(`Part Two: ${partTwo(input)}`);