// Testing in JS 

// Automated Testing

import {formatCurrency} from '../../scripts/utils/money.js';


// describe(description,specDefinitions)
// create a group of specs (often called a suite).
// calls to describe can be nested within other calls to impose your suite as a tree


describe('test suite: formatCurrency',()=>{

    // it(description,testFunction,timeout)
    // to create a test in jasmine
    it('converts cents into dollars',()=>{

        // instead of creating if(){} jasmine provides expect(actual)->{matchers};
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('works with 0',()=>{
        expect(formatCurrency(0)).toEqual('0.00');
    });

    it('rounds up to the nearest cent',()=>{
        expect(formatCurrency(2000.5)).toEqual('20.01');
    })
}
);