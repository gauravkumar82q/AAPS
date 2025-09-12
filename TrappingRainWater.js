/**
 * @param {number[]} height
 * @return {number}
 */
const trap = function(height) {
    let left = 0;
    let right = height.length - 1;
    let maxleft = 0;
    let maxright = 0;
    let water = 0;

    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= maxleft) {
                maxleft = height[left];
            } else {
                water += maxleft - height[left];
            }
            left++;
        } else {
            if (height[right] >= maxright) {
                maxright = height[right];
            } else {
                water += maxright - height[right];
            }
            right--;
        }
    }

    return water;
};