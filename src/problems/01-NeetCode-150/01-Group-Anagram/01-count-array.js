function groupAnagrams(strs) {
    let hashMap = {}

    for(let i = 0; i < strs.length; i++){
        let s = strs[i]

        let hashArr = new Array(26).fill(0)

        for(let j = 0; j < s.length; j++){
            let char = s[j]

            let idx = char.charCodeAt(0) - 'a'.charCodeAt(0)
            hashArr[idx] += 1
        }

        let key = hashArr.join('#')

        if(hashMap[key] == undefined){
            hashMap[key] = [s]
        }else{
            hashMap[key].push(s)
        }
    }

    return Object.values(hashMap)
}

const strs = ["eat", "tea", "tan", "ate", "nat", "bat"]

const result = groupAnagrams(strs)
console.log(result)
