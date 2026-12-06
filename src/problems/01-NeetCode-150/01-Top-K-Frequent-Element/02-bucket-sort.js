function topKFrequent(nums, k){
    let freq = {}

    for(let i = 0; i < nums.length; i++){
        let key = nums[i]

        if(freq[key] == undefined){
            freq[key] = 1
        }else{
            freq[key] += 1
        }
    }

    let buckets = []

    for(let i = 0; i <= nums.length; i++){
        buckets.push([])
    }

    let keys = Object.keys(freq)

    for(let i = 0; i < keys.length; i++){
        let key = keys[i]
        buckets[freq[key]].push(Number(key))
    }

    let result = []
    let count = 0

    for(let i = buckets.length - 1; i >= 0; i--){
        let bucket = buckets[i]

        for(let j = 0; j < bucket.length && count < k; j++){
            let num = bucket[j]
            result.push(num)
            count += 1
        }

        if(count == k){
            break
        }
    }

    return result
}

const nums = [1,1,1,2,2,2,3]
const k = 2

let result = topKFrequent(nums, k)
console.log(result)