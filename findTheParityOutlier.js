function findOutlier(integers) {
    let evenNumbers=[]
    let oddNumbers=[]
    
    for(let i = 0; i<integers.length; i++){
        if(integers[i] % 2 == 0){
            evenNumbers.push(integers[i])
        }else{
            oddNumbers.push(integers[i])
        }
    }
    
        if(evenNumbers.length>oddNumbers.length){
            return oddNumbers[0]
        }else{
            return evenNumbers[0]
        }
    

}

module.exports = findOutlier;