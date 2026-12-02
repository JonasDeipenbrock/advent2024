const DAY_PATH = './src/2025/09';

export const runProblem = () => {
    // console.log(
    //     'Example 1: ' + runPartOne(readInput(`${DAY_PATH}/example.txt`))
    // );
    // console.log('1: ' + runPartOne(readInput(`${DAY_PATH}/input.txt`)));
    console.log(
        'Example 2: ' + runPartTwo(readInput(`${DAY_PATH}/example.txt`))
    );
    // console.log('2: ' + runPartTwo(readInput(`${DAY_PATH}/input.txt`)));
};

const runPartOne = (input: string) => {
    const coords = input.split('\n').map((a) =>
        a
            .trim()
            .split(',')
            .map((x) => Number(x))
    );

    let maxSize = 0;
    for (let id = 0; id < coords.length; id++) {
        const coordA = coords[id];

        for (let idx = id + 1; idx < coords.length; idx++) {
            const coordB = coords[idx];
            const size =
                (Math.abs(coordA[0] - coordB[0]) + 1) *
                (Math.abs(coordA[1] - coordB[1]) + 1);
            // console.log('A: ', coordA, ' B: ', coordB, ' Size: ', size);
            maxSize = Math.max(maxSize, size);
        }
    }

    return maxSize;
};

const runPartTwo = (input: string) => {
    const coords = input.split('\n').map((a) =>
        a
            .trim()
            .split(',')
            .map((x) => Number(x))
    );

    const pairs: { size: number; a: number[]; b: number[] }[] = [];
    for (let id = 0; id < coords.length; id++) {
        const coordA = coords[id];

        for (let idx = id + 1; idx < coords.length; idx++) {
            const coordB = coords[idx];
            const size =
                (Math.abs(coordA[0] - coordB[0]) + 1) *
                (Math.abs(coordA[1] - coordB[1]) + 1);
            // console.log('A: ', coordA, ' B: ', coordB, ' Size: ', size);
            pairs.push({ size, a: coordA, b: coordB });
        }
    }
    pairs.sort((a, b) => (a.size < b.size ? 1 : -1));

    const sides: { length: number; a: number[]; b: number[] }[] = [];
    for (let id = 1; id < coords.length; id++) {
        const pointA = coords[id - 1];
        const pointB = coords[id];
        const length = Math.max(
            Math.abs(pointA[0] - pointB[0]),
            Math.abs(pointA[1] - pointB[1])
        );
        sides.push({ length, a: pointA, b: pointB });
    }
    sides.sort((a, b) => (a.length < b.length ? 1 : -1));

    for (const {
        a: [ax, ay],
        b: [bx, by],
    } of pairs) {
        let intersect = false;
        for (const {
            a: [sideAx, sideAy],
            b: [sideBx, sideBy],
        } of sides) {
            if (sideAx < bx && sideAy < by && sideBx > ax && sideBy > ay) {
                intersect = true;
                break;
            }
        }
        if (!intersect) {
            const size = (Math.abs(ax - bx) + 1) * (Math.abs(ay - by) + 1);
            console.log(size);
            break;
        }
    }
    // console.log(pairs, sides);

    return 0;
};

export const readInput = (path: string) => {
    return Deno.readTextFileSync(path);
};
