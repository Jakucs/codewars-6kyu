function solution(str) {
    if(str==""){
        return []
    }
    let result = []
    for(let i = 0; i < str.length; i=i+2){
        if(str[i+1]==undefined){
            result.push(str[i]+"_")
            break
        }
        result.push(str[i]+str[i+1])
    }
    return result
}

module.exports = solution;