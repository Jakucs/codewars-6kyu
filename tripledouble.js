function tripledouble(num1, num2) {
    let num1AsString = String(num1)
    let num2AsString = String(num2)
    let leftSide=[]
    let rightSide=[]
    for(let i = 0; i<num1AsString.length; i++){
        if(num1AsString[i] == num1AsString[i+1] && num1AsString[i+1] == num1AsString[i+2]){
            leftSide.push(num1AsString[i])
            leftSide.push(num1AsString[i+1])
            leftSide.push(num1AsString[i+2])
        }
    }
    
    for(let i = 0; i<num2AsString.length; i++){
        if(num2AsString[i] == num2AsString[i+1] && leftSide.includes(num2AsString[i])){
            return 1
        }else{
            
        }
    }
    return 0

}

module.exports = tripledouble;