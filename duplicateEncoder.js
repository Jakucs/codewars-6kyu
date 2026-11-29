function duplicateEncode(word) {
    let finalString = ""
    let count=0
    for(let i = 0; i < word.length; i++){
        count=word.toLowerCase().split(word[i].toLowerCase()).length-1
        if(count==1){
            finalString+="("
        }else{
            finalString+=")"
        }
    }
    return finalString
}

module.exports = duplicateEncode;