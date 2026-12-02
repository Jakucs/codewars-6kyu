function tribonacci(signature, n) {
    let newArray = []
    newArray.push(signature[0])
    newArray.push(signature[1])
    newArray.push(signature[2])
    if(n<2){
        return signature.slice(0, n)
    }

    for(let i = 0; i < n; i++){
        if(i>2){
            newArray.push((newArray[i-3] + newArray[i-2] + newArray[i-1]))

        }

    }
    return newArray
    
}

module.exports = tribonacci;