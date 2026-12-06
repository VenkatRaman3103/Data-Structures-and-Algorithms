let heap = []

const arr = [1, 1, 1, 2, 2, 3]
const k = 2

let freq = {}

for(let i = 0; i < arr.length; i++){
    let key = arr[i]

    if(freq[key] == undefined){
        freq[key] = 1
    }else{
        freq[key] += 1
    }
}

function _getParentIndex(i){
    return Math.floor((i - 1) / 2)
}

function _getLeftChildIndex(i){
    return (i * 2) + 1
}

function _getRightChildIndex(i){
    return (i * 2) + 2
}

function _swap(a, b){
    [heap[a], heap[b]] = [heap[b], heap[a]]
}

function push(val){
    heap.push(val)

    let l = heap.length - 1
    heapifyUp(l)
}

function pop(){
    if(isEmpty()){
        return null
    }

    let val = heap[0]
    let l = heap.length - 1

    heap[0] = heap[l]
    heap.pop()

    heapifyDown(0)

    return val
}

function heapifyUp(i){
    while(i > 0){
        let p = _getParentIndex(i)

        if(freq[heap[i]] > freq[heap[p]]){
            _swap(i, p)
            i = p
        }else{
            break
        }
    }
}

function heapifyDown(i){
    let n = heap.length

    while(true){
        let largest = i
        let l = _getLeftChildIndex(i)
        let r = _getRightChildIndex(i)

        if(l < n && freq[heap[l]] > freq[heap[largest]]){
            largest = l
        }

        if(r < n && freq[heap[r]] > freq[heap[largest]]){
            largest = r
        }

        if(largest == i){
            break
        }

        _swap(largest, i)

        i = largest
    }
}

function isEmpty(){
    return heap.length == 0
}

for(let key in freq){
    push(Number(key))
}

let result = []

for(let i = 0; i < k; i++){
    let val = pop()
    result.push(val)
}

console.log(result)