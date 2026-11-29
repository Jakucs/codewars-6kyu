function createPhoneNumber(numbers) {
    let string = '(';
    for(let i = 0; i < numbers.length; i++){
        if(i<=2){
            string += `${numbers[i]}`
            if(i==2){
                string += `) `
            }
        }
        else if(i>2 && i<6){
            string += `${numbers[i]}`
            if(i==5){
                string += "-"
            }
        }else{
            string+= numbers[i]
        }
    }
    return string
}

module.exports = { createPhoneNumber };