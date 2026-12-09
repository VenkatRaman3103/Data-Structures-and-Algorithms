var productExceptSelf = function(nums){
    let product = 1
    let countZero = 0

    for(let i = 0; i < nums.length; i++){
        let key = nums[i]

        if(key != 0){
            product *= key
        }else{
            countZero += 1
        }
    }

    let result = new Array(nums.length).fill(0)

    if(countZero > 1){
        return result
    }

    for(let i = 0; i < nums.length; i++){
        let key = nums[i]

        if(countZero == 1){
            if(key == 0){
                result[i] = product
            }
        }else{
            result[i] = product / key
        }
    }

    return result
};

const nums = [-1, 1, 0, -3, 3]

const result = productExceptSelf(nums)
console.log(result)
