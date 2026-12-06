function topKFrequent(nums, k){
    let hashMap = {}

    for(let i = 0; i < nums.length; i++){
        let key = nums[i]

        if(hashMap[key] == undefined){
            hashMap[key] = 1
        }else{
            hashMap[key] += 1
        }
    }

    let pairs = Object.entries(hashMap).map(([key, count]) => [parseInt(key), count])

    pairs.sort((a, b) => b[1] - a[1])

    let result = []

    for(let i = 0; i < k; i++){
        let pair = pairs[i]
        result.push(pair[0])
    }

    return result
}

const nums = [1,1,1,2,2,3]
const k = 2

let result = topKFrequent(nums, k)
console.log(result)