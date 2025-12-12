const DAY_PATH = './src/2025/08';

export const runProblem = () => {
    // console.log(
    //     'Example 1: ' + runPartOne(readInput(`${DAY_PATH}/example.txt`))
    // );
    // console.log('1: ' + runPartOne(readInput(`${DAY_PATH}/input.txt`)));
    // console.log(
    //     'Example 2: ' + runPartTwo(readInput(`${DAY_PATH}/example.txt`))
    // );
    console.log('2: ' + runPartTwo(readInput(`${DAY_PATH}/input.txt`)));
};

const runPartOne = (input: string) => {
    const steps = 1000;
    const lines = input.split('\n').map((a) => a.trim());
    const unconnectedBoxes = lines.map((line) =>
        line.split(',').map((x) => Number(x))
    );
    const distances: { distance: number; boxA: number[]; boxB: number[] }[] =
        [];

    const boxAmount = unconnectedBoxes.length;
    for (let idA = 0; idA < boxAmount; idA++) {
        for (let idB = idA + 1; idB < boxAmount; idB++) {
            const boxA = unconnectedBoxes[idA];
            const boxB = unconnectedBoxes[idB];
            const distanceSquared =
                (boxA[0] - boxB[0]) ** 2 +
                (boxA[1] - boxB[1]) ** 2 +
                (boxA[2] - boxB[2]) ** 2;
            distances.push({ distance: distanceSquared, boxA, boxB });
        }
    }
    distances.sort((a, b) => (a.distance < b.distance ? -1 : 1));
    let circuits: [number[], number][] = [];
    unconnectedBoxes.map((box, idx) => circuits.push([box, idx]));

    for (let step = 0; step < steps; step++) {
        const { boxA, boxB } = distances.splice(0, 1)[0];
        const circuitA = circuits.find((box) => box[0] === boxA)!;
        const circuitB = circuits.find((box) => box[0] === boxB)!;
        if (circuitA[1] === circuitB[1]) continue;
        //change all on B circuit to A
        circuits = circuits.map((boxCombi) => {
            if (boxCombi[1] === circuitB[1]) {
                return [boxCombi[0], circuitA[1]];
            } else return boxCombi;
        });
    }

    const c = new Map<number, number>();
    for (const [, idx] of circuits) {
        c.set(idx, c.get(idx) ? c.get(idx)! + 1 : 1);
    }

    const sortedMaximumCircuits = c
        .entries()
        .toArray()
        .sort(([, aSize], [, bSize]) => (aSize < bSize ? 1 : -1));
    const result =
        sortedMaximumCircuits[0][1] *
        sortedMaximumCircuits[1][1] *
        sortedMaximumCircuits[2][1];
    return result;
};

const runPartTwo = (input: string) => {
    const lines = input.split('\n').map((a) => a.trim());
    const unconnectedBoxes = lines.map((line) =>
        line.split(',').map((x) => Number(x))
    );
    const distances: { distance: number; boxA: number[]; boxB: number[] }[] =
        [];

    const boxAmount = unconnectedBoxes.length;
    for (let idA = 0; idA < boxAmount; idA++) {
        for (let idB = idA + 1; idB < boxAmount; idB++) {
            const boxA = unconnectedBoxes[idA];
            const boxB = unconnectedBoxes[idB];
            const distanceSquared =
                (boxA[0] - boxB[0]) ** 2 +
                (boxA[1] - boxB[1]) ** 2 +
                (boxA[2] - boxB[2]) ** 2;
            distances.push({ distance: distanceSquared, boxA, boxB });
        }
    }
    distances.sort((a, b) => (a.distance < b.distance ? -1 : 1));
    let circuits: [number[], number][] = [];
    const circuitMap = new Map<number, number[][]>();
    unconnectedBoxes.map((box, idx) => {
        circuits.push([box, idx]);
        circuitMap.set(idx, [box]);
    });
    //TODO: save last two boxes
    let cA: [number[], number] = [[0], 0];
    let cB: [number[], number] = [[0], 0];
    while (circuitMap.size > 1) {
        const { boxA, boxB } = distances.splice(0, 1)[0];
        cA = circuits.find((box) => box[0] === boxA)!;
        cB = circuits.find((box) => box[0] === boxB)!;
        if (cA[1] === cB[1]) continue;
        //change all on B circuit to A
        const bCircuits = circuitMap.get(cB[1])!;
        circuitMap.delete(cB[1]);
        circuitMap.set(cA[1], [...circuitMap.get(cA[1])!, ...bCircuits]);
        circuits = circuits.map((boxCombi) => {
            if (boxCombi[1] === cB[1]) {
                return [boxCombi[0], cA[1]];
            } else return boxCombi;
        });
    }
    return cA[0][0] * cB[0][0];
};

export const readInput = (path: string) => {
    return Deno.readTextFileSync(path);
};
