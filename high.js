function high(x) {
    let words = x.split(" ")
    let highest = ""
    let highestScore=0;
    for(let i = 0; i < words.length; i++){
        let sum=0
        for(let j = 0; j < words[i].length; j++){
            sum+=words[i][j].charCodeAt()-96
        }
        if(highestScore<sum){
            highestScore=sum
            highest=words[i]
        }
    }
    return highest
}

module.exports = high;