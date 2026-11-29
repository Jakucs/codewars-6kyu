function toPascalCase(string) {
    if(string==""){
        return ""
    }
    let result = string[0].toUpperCase()

    for(let i = 1; i < string.length; i++){
        if(string[i] == " "){
            if(string[i+1] != " "){
                    result+=string[i+1].toUpperCase()
                    i++
            
            }
        }else{
            result+=string[i].toLowerCase()
        }
    }
    return result
}

module.exports = toPascalCase;