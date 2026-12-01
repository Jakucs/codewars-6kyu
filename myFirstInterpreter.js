function myFirstInterpreter(code) {
    let counter=0
    let result = ""
    for(let i = 0; i < code.length; i++){
        if(counter==256){
            counter=0
        }
        if(code[i] == "+"){
            counter+=1
        }else if (code[i] == "."){
                result += String.fromCharCode(counter)
        }
    }
    return result
}

module.exports = myFirstInterpreter;