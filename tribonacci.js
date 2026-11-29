function tribonacci(signature, n) {

    let newSignature = []
    newSignature.push(signature[0])
    newSignature.push(signature[1])
    newSignature.push(signature[2])

    for(let i = 0; i < n; i++){
        let number = 0;
        if(i>2){
            newSignature.push(newSignature[i-1] + newSignature[i-2] + newSignature[i-3])
        }
    }
    return newSignature
}

module.exports = tribonacci;