/**
 * @param {number[]} heights
 * @return {number}
 */
const maxArea = function(heights) {
    let leftIndex = 0;
    let rightIndex = heights.length - 1;
    let maximumArea = 0;

    while (leftIndex < rightIndex) {
        const width = rightIndex - leftIndex;
        const minHeight = Math.min(heights[leftIndex], heights[rightIndex]);
        const currentArea = width * minHeight;
        maximumArea = Math.max(maximumArea, currentArea);

        if (heights[leftIndex] < heights[rightIndex]) {
            leftIndex++;
        } else {
            rightIndex--;
        }
    }

    return maximumArea;
};