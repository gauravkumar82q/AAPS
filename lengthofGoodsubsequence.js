const longestGoodSubsequence = function(arr) {
    if (!arr || arr.length === 0) {
        return 0;
    }

    let count = 1;
    let lastParity = arr[0] % 2;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] % 2 !== lastParity) {
            count++;
            lastParity = arr[i] % 2;
        }
    }

    return count;
};