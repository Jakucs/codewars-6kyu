function high(x) {
    let parts = x.split(" ")
    let bestWord = ""
    let bestScore = 0
    for(let i = 0; i < parts.length; i++){
        let score=0
        for(let j = 0; j < parts[i].length; j++){
            score+=parts[i][j].charCodeAt(0)-96
        }
        if(bestScore<score){
            bestScore=score
            bestWord=parts[i]
        }
    }
    return bestWord
}

module.exports = high;