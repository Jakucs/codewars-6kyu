function dup(s) {
    let result = []
    for(let i = 0; i < s.length; i++){
        let word = ""
        for(let j = 0; j < s[i].length; j++){
            if(j==0 || s[i][j] != s[i][j-1]){
                word+=s[i][j]
            } else{
                
            }
        }
        result.push(word)
    }
    return result
}

module.exports = dup;