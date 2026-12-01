function validPhoneNumber(phoneNumber) {

        if(phoneNumber.length!=14){
            return false
        }

        if(phoneNumber[0] != "("){
            return false
        }

        if(isNaN(Number(phoneNumber[1]))){
            return false
        }
        if(isNaN(Number(phoneNumber[2]))){
            return false
        }
        if(isNaN(Number(phoneNumber[3]))){
            return false
        }
        if(phoneNumber[4]!=")"){
            return false
        }
        if(phoneNumber[5]!=" "){
            return false
        }
        if(isNaN(Number(phoneNumber[6]))){
            return false
        }
        if(isNaN(Number(phoneNumber[7]))){
            return false
        }
        if(isNaN(Number(phoneNumber[8]))){
            return false
        }
        if(phoneNumber[9]!="-"){
            return false
        }
        if(isNaN(Number(phoneNumber[10]))){
            return false
        }
        if(isNaN(Number(phoneNumber[11]))){
            return false
        }
        if(isNaN(Number(phoneNumber[12]))){
            return false
        }
        if(isNaN(Number(phoneNumber[13]))){
            return false
        }


        return true

    
}

module.exports = validPhoneNumber;