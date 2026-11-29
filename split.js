function solution(str) {
    let array = []
    for(let i = 0; i< str.length; i++){
        if(str[i+1] == undefined){
            array.push(str[i] + "_")
        }else{
            array.push(str[i] + str[i+1])
            i++
        }
    }
    return array
}

module.exports = solution;