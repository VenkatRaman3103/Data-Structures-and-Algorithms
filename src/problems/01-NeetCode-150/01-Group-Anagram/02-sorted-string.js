function groupAnagrams(strs) {
    let hashMap = {}

    for(let i = 0; i < strs.length; i++){
        let s = strs[i]

        let key = s.split('').sort().join('')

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
