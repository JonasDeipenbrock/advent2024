const DAY_PATH = './src/2026/01';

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

const runPartOne = (input: string) => {
    const lines = input.split('\n').map((a) => Number(a.trim()));
    const mp = new Map();
    lines.forEach((num) => {
        if (mp.has(num)) {
            mp.set(num, mp.get(num) + 1);
        } else {
            mp.set(num, 1);
        }
    });
    const sorted = Array.from(mp.entries()).sort((a, b) => b[1] - a[1]);
    const topThreeMult = sorted[0][0] * sorted[1][0] * sorted[2][0];
    return topThreeMult;
};

const runPartTwo = (input: string) => {
    const lines = input.split('\n').map((a) => Number(a.trim()));
    const mp = new Map();
    lines.forEach((num) => {
        if (mp.has(num)) {
            mp.set(num, mp.get(num) + 1);
        } else {
            mp.set(num, 1);
        }
    });
    const sorted = Array.from(mp.entries()).sort((a, b) => a[1] - b[1]);
    const topThreeMult = sorted[0][0] * sorted[1][0] * sorted[2][0];
    return topThreeMult;
};

export const readInput = (path: string) => {
    return Deno.readTextFileSync(path);
};
