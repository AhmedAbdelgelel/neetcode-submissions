class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length !== t.length) return false
        const count = new Map<string,number>()
        for(let char of s){
            count.set(char,(count.get(char)??0)+1)
        }
        for(let char of t){
            const currentCounter = count.get(char)
           if(!currentCounter){
            return false
           }
           count.set(char, currentCounter-1)
           
        }
        return true

    }
}
