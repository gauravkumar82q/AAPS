/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
const findKthMissing = function(arr, k) {
    const n = arr.length;
    
    const missing = (i) => {
        return arr[i] - (i + 1);
    };

    if (k > missing(n - 1)) {
        return arr[n - 1] + (k - missing(n - 1));
    }
    
    let left = 0, right = n - 1;
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (missing(mid) < k) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return k + left;
};