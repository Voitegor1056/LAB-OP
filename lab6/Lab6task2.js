'use strict';
const compose = (...fns) => {
    const handlers = [];
    const f = (x) => {
        try {
            let result = x;
            for (let i = fns.length - 1; i >= 0; i--){
                result = fns[i](result);
            }
            return result;
        } catch (e) {
            for (const handler of handlers){
                handler(e);
            }
            return undefined;
        }
    };
    f.on = (name, handler) => {
        if (name === 'error'){
            handlers.push(handler);
        }
    };
    return f;
};
const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;
const bad = () => {
    throw new Error('Something went wrong');
};
const f1 = compose(inc, twice, cube);
console.log(f1(5));
const f2 = compose(inc, bad, cube);
f2.on('error', e => {
    console.log('Error: ' + e.message);
});
console.log(f2(5));
