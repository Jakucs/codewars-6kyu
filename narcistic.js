function narcissistic(value) {

    let numberAsString = String(value)
    let length1 = numberAsString.length
    let array = []
    let sum = 0;
    for(let i = 0; i < numberAsString.length; i++){
        array.push(numberAsString[i]**length1)
    }
    for(let j = 0; j < array.length; j++){
        sum+=array[j]
    }

    if(sum==value){
        return true
    }else{
        return false
    }

}

module.exports = narcissistic;


































/*     let valueAsString = String(value)
    let power = []
    let sum = 0;
    for(let i = 0; i < valueAsString.length; i++){
        power.push(valueAsString[i] ** valueAsString.length)
    }
    for(let j = 0; j < power.length; j++){
        sum+=power[j]
    }

    if(value == sum){
        return true
    }else{
        return false
    } */