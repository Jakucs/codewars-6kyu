function isPrime(num) {
    if(num>1){
        if(num%num == 0 && num%1==0){
            for(let i = 2; i < num; i++){
                if(num%i==0){
                    return false
                }
            }
            return true
        }else{
            return false
        }
    }else{
        return false
    }
}

module.exports = isPrime;