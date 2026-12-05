const results: number[] = [];

export function main(input: string[]): any {

    const microwave = new Microwave();


    let currentNrs: number[] = [0];
    let total = 0;

    while (currentNrs.length > 0) {
        const newNrs: number[] = [];
        for (const nr of currentNrs) {
            for (let i = 1; i < 10; i++) {
                const result = microwave.operate(nr, i);

                if (result > 9999 || results.indexOf(result) != -1) {
                    continue;
                }

                results.push(result);
                newNrs.push(result);

                total += result;
            }
        }

        currentNrs = newNrs;
    }

    return total;
}


class Microwave {

    runProgram(program: number): number {
        let value = 0;

        let action = program % 10;
        value = this.operate(value, action);
        program -= action;
        program /= 10;
        action = program % 10;
        value = this.operate(value, action);
        program -= action;
        program /= 10;
        value = this.operate(value, program);

        if (value % 1 != 0) {
            console.log(program);
        }

        return value;
    }

    operate(value: number, operationId: number): number {
        switch (operationId) {
            case 1:
                return this.zeroToNine(value);
            case 2:
                return this.add(value, 5);
            case 3:
                return this.oneToNine(value);
            case 4:
                return this.oct(value);
            case 5:
                return this.multi(value, 7);
            case 6:
                return this.bksp(value);
            case 7:
                return this.add(value, 7);
            case 8:
                return this.multi(value, 9);
            case 9:
                return this.div(value, 3);
            default:
                return value;
        }
    }

    zeroToNine(value: number): number {
        let valueStr: string = value + "";

        valueStr = valueStr.replace(/0/g, "9");

        return Number(valueStr)
    }

    oneToNine(value: number): number {
        let valueStr: string = value + "";

        valueStr = valueStr.replace(/1/g, "9");

        return Number(valueStr)
    }



    add(value: number, amount: number): number {
        value *= 10;
        value += amount;
        return value;
    }

    multi(value: number, amount: number): number {
        return value * amount;
    }

    div(value: number, amount: number): number {
        return Math.floor(value / amount);
    }

    bksp(value: number) {
        const rest = value % 10;
        value -= rest;
        value /= 10;
        return value;
    }

    oct(value: number): number {
        const ValueString = value.toString(8);
        return Number(ValueString);
    }


}