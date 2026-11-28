'use strict';
function store(value){
    return () => value;
}
const read = store(5);
const value = read();
console.log(value);
