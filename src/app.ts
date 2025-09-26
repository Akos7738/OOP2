export class NumHandler {
    private _x: number;
    private _y: number;

    constructor(a: number, b: number) {
        this._x = a;
        this._y = b;
    }
    
    get x() {
        return this._x;
    }
    set x(v: number) {
        if (v > 0) this._x = v;
    }
    get y() {
            return this._y;
        }
    set y(v: number) {
        if (v > 0) this._y = v;
    }
    
    sum(): number {
        return this._x + this._y;
    }

    sub(): number {
        return this._x - this._y;
    }

    
    mul(): number {
        return this._x * this._y;
    }
    
    div(): number {
        return this._x / (this._y !== 0 ? this._y : 1);
    }
}

const numberObj = new NumHandler (5, 9);
numberObj.x = 100;
console.log(numberObj.sum(), numberObj.sub(), numberObj.mul(), numberObj.div());