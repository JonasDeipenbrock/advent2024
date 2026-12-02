const DAY_PATH = './src/2026/02';

export const runProblem = () => {
    console.log(
        'Example 1: ' + runPartOne(readInput(`${DAY_PATH}/example.txt`)),
    );
    console.log('1: ' + runPartOne(readInput(`${DAY_PATH}/input.txt`)));
    console.log(
        'Example 2: ' + runPartTwo(readInput(`${DAY_PATH}/example.txt`)),
    );
    console.log('2: ' + runPartTwo(readInput(`${DAY_PATH}/input.txt`)));
};

const rawPath = 'roygbv';

/*
r = 0
o = 1
y = 2
...

pos: r => 0
next: o => 1
steps =  1 - 0 = 1

pos: 1
next: b => 4
steps = 4 - 1 = 3

pos: 4
next: b => 4
steps = 6 => check wenn pos=next

pos: 4
next: v => 5
steps = 1

pos: 5
next: b => 4
steps = 4 - 5 = -1 => check wenn negativ dann 6 - x = 6 - 1 = 5

sum = 16
*/

const runPartOne = (input: string) => {
    const program = input.split('\n').map((a) => a.trim());
    const instructions = program[0].split('');
    let currentPositon = 0;
    let nextPosition = 0;
    let sum = 0;
    for (const step of instructions) {
        nextPosition = rawPath.indexOf(step);
        if (currentPositon === nextPosition) {
            sum += 6;
            continue;
        }
        const steps = nextPosition - currentPositon;
        if (steps < 0) {
            sum += 6 + steps;
        } else {
            sum += steps;
        }
        currentPositon = nextPosition;
    }
    return sum;
};

const runPartTwo = (input: string) => {
    const program = input.split('\n').map((a) => a.trim());
    const instructions = program[0].split('');
    /*
    roygbv
    r => r = 6
    r => v = 5

    */
    const staticOrder = ['r', 'v', 'b', 'g', 'y', 'o'];
    instructions.sort((a, b) => {
        return staticOrder.indexOf(a) - staticOrder.indexOf(b);
    });
    let currentPositon = 0;
    let nextPosition = 0;
    let sum = 0;
    for (const step of instructions) {
        nextPosition = rawPath.indexOf(step);
        if (currentPositon === nextPosition) {
            sum += 6;
            continue;
        }
        const steps = nextPosition - currentPositon;
        if (steps < 0) {
            sum += 6 + steps;
        } else {
            sum += steps;
        }
        currentPositon = nextPosition;
    }
    return sum;
};

export const readInput = (path: string) => {
    return Deno.readTextFileSync(path);
};
