export function main(input: string[]): any {

    const results = new Set<number>();
    const microwave = new Microwave();
    for (let i = 0; i < 1000; i++) {
        results.add(microwave.runProgram(i));
    }

    let total = 0;

    for (const result of results) {
        total += result;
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