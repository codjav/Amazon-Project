import { formatcurrency } from "../../scripts/utils/money.js";

console.log('test suite : formatcurrency');

console.log('convert cent into dollar');
if (formatcurrency(2095) === '20.95') {
    console.log('passed')
}else{
    console.log('failed')
}

console.log('convert 0 into cent')
if (formatcurrency(0) === '0.00') {
    console.log('passed')
}else{
    console.log('failed')
}

console.log('works for rounding')
if (formatcurrency(2000.5) === '20.01') {
    console.log('passed')
}else{
    console.log('failed')
}
