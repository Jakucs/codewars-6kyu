function parse(data) {
//i==+1
//d==-1
//s==square
//o== result + actual number
let startValue=0
let result = []
if(data==""){
    return []
}

    for(let i = 0; i <data.length; i++){
        if(data[i]=="i"){
            startValue+=1
        }else if (data[i] == "d"){
            startValue-=1
        }else if(data[i] == "s"){
            startValue = startValue * startValue
        }else if (data[i] == "o"){
            result.push(startValue)
        }
    }
    return result
}

module.exports = { parse };