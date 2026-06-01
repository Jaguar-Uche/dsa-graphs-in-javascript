function count_islands(grid){

    let visited = new Set();
    let islands =0
    for(let r = 0; r< grid.length; r+=1){
        for(let c = 0; c < grid[0].length; c+=1){
            if(depth_of_island(grid, r, c, visited)){
                islands +=1
            }
        }
    }
    return islands
}

function depth_of_island(grid, row, column, visited){
    // When you add an array, it does it as a reference type and you need to check for the reference itself
    // So we use a String type

    // Instead of checking if the row-1 is within range or column -1 is within range before calling this, 
    // We check in the function so even if it is bigger, or less, we can terminate here,
    // That's what inbound does 
    const rowInbounds = 0 <= row && row < grid.length;
    const columnInbounds = 0 <= column && column < grid[0].length;
    if (!rowInbounds || !columnInbounds) return false;

    
    if (grid[row][column] == 'W') return false;

    const pos = row + ',' + column;
    // Comma separated caus of '1,24' != '12,4' and no comma, both have '124'

    if(visited.has(pos)) return false;
    visited.add(pos);  

    depth_of_island(grid, row -1, column, visited);
    depth_of_island(grid, row+1, column, visited);
    depth_of_island(grid, row, column-1, visited);
    depth_of_island(grid, row, column+1, visited);

    return true
}

console.log(count_islands([
    ['L', 'L', 'L'],
    ['L', 'L', 'L'],
    ['L', 'L', 'L'],
]));

function minimum_island(grid){
    let minimum = (grid.length) * (grid[0].length);
    let visited = new Set();
    let island_seen = false;
    for(let row =0; row < grid.length; row +=1){
        for(let column = 0; column < grid.length; column +=1){
            let depth = find_island_depth(grid, row, column, visited);
            if (depth > 0) island_seen = true;
            if(depth != 0 && depth < minimum) minimum = depth;
        }
    }
    if(!island_seen) return 0
    return minimum
}

function find_island_depth(grid, row, column, visited){
    if(row < 0 || row >= grid.length || column < 0 || column >= grid[0].length) return 0
    if(grid[row][column] == 'W') return 0;

    let pos = row + ',' + column;
    if(visited.has(pos)) return 0;

    visited.add(pos);
    let count =1;

    count += find_island_depth(grid, row -1 , column, visited) + 
                find_island_depth(grid, row +1 , column, visited) + 
                find_island_depth(grid, row , column -1, visited) + 
                find_island_depth(grid, row , column +1, visited)
    return count
}

console.log(minimum_island([
    ['L', 'L', 'L'],
    ['L', 'L', 'L'],
    ['L', 'L', 'L'],
]))