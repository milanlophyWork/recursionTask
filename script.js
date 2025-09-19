/* function isSorted(arr){
    for(let i=0; i< arr.length; i++){
       
        if(arr[i] < arr[i-1]){
            return false
        }
    }
    return true
}
console.log(isSorted([1,2,3,4]))
*/

// Create a function that accept an array and checks if it is sorted or not using recursion.

const testCase = [
    {
        arr : [1,2,3,4,5],
        output : true
    },
    {
        arr : [1,2,3,70,5],
        output : false
    },
    {
        arr : [1,2,3,3,5],
        output : true
    }
]
// console.log(testCase.map(item=> console.log(item)))

function check(arr){
    
    return arr.map((item)=> { // map loop over testCase. item => Each object 
        const currentArr = item.arr 

        function isSorted(currentArr, i= currentArr.length-1){
           if(i == 0) return true // 1 element only or on reaching first element after sorting others

           if(currentArr[i] < currentArr[i-1]) return false // Not sorted => current element smaller than previous [Backwards] 

           return isSorted(currentArr, i-1) // Recursive call => First check last element then second last ,... Calls backwards
        }
        console.log(currentArr)
        const result = isSorted(currentArr)
        
        console.log(`Sorted : ${isSorted(currentArr)}`)

        if(item.output === result){ // Checking result with tescase expected output
            console.log('Attempt Success')
        }else{
            console.log('Attempt failed')
        }
    })

    
} 
check(testCase)
