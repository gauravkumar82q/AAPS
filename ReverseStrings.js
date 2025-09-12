/**
 * @param {string} s
 * @return {string}
 */
const reverseWords = function(s) {
    const n = s.length;
    let i = n - 1;
    const result = [];

    while (i >= 0) {
        // Skip trailing spaces
        while (i >= 0 && s[i] === ' ') {
            i--;
        }
        if (i < 0) {
            break;
        }

        // Find the end of the current word
        let j = i;
        while (j >= 0 && s[j] !== ' ') {
            j--;
        }

        // Add the word to the result array
        result.push(s.substring(j + 1, i + 1));

        // Move to the next word
        i = j - 1;
    }

    return result.join(' ');
};