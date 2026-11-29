function toCamelCase(str) {
    let final = "";
    for(let i = 0; i<str.length; i++){
        if(str[i] == "-"){
            final += str[i+1].toUpperCase()
            i++
        }else if(str[i] == "_"){
            final += str[i+1].toUpperCase()
            i++
        }
        
        else{
            final+=str[i]
        }
    }
    return final
}

module.exports = toCamelCase;