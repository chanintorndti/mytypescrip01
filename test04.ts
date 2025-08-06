//Function มี 4 ประเภท
//1. no parameter no return
function funA(){
    console.log('Hi.....')
}

//2. have parameters no return
function funB(param1: number , param2: string ){
    console.log(param1)
    console.log(param2)
}

funA()
funA()
funB(100, `Wow wow wow`) //argument
funA()
// funB(100, 200) Error