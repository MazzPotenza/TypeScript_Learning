// null & undefined
let n:null = null
let m:undefined=undefined

// n = true
// m = 23

function test(x?: number) {
  console.log(typeof x); // undefined if not passed
}

test()
test(25)


