const graph = {
    a:['b', 'c'],
    b:['d'],
    c:['e'],
    d:['f'],
    e:[],
    f:[]
}

const depthfirstprint =(entered_graph, first_node)=>{
    const stack = [first_node];
        while(stack.length >0){
            const current = stack.pop();
            console.log(current)
            for(let neighbour of entered_graph[current]){
                stack.push(neighbour)
            }
        }
} 

const recursive_depth_first = (entered_graph, first_node)=>{
    console.log(first_node);
    // No explicit base case but is implicit in the graph[node] being empty
    for(let neighbour of entered_graph[first_node]){
        recursive_depth_first(entered_graph, neighbour)
    }
}

const breadth_first_search=(entered_graph, first_node)=>{
    const queue = [first_node];
    while(queue.length > 0){
        const current = queue.shift()
        console.log(current)
        for(let neighbour of entered_graph[current]){
            queue.push(neighbour)
        }
    }
}

console.log("Depth First Search")

depthfirstprint(graph, 'a')
console.log("Nkechinyere m ohhh")
recursive_depth_first(graph, 'a')

console.log("Breadth First Search")
breadth_first_search(graph, 'a')


const has_path=(entered_graph, src, dest)=>{
    const stack = [src];
        while(stack.length > 0){
            const current = stack.pop();
            for(let neighbour of entered_graph[current]){
                if (neighbour == dest) return true;
                stack.push(neighbour)
            }
        }
    return false
}

const recursive_has_path =(entered_graph, src, dest)=>{
    if (src == dest) return true

    for (let neighbour of entered_graph[src]){
        if (recursive_has_path(entered_graph, neighbour, dest)) return true
    }
    return false
}

const graph2 ={
    f: ['g', 'i'],
    g: ['h'],
    h: [],
    i: ['g', 'k'],
    j: ['i'],
    k: [],
}

const graph3 = {
    v: ['x', 'w'],
    w: [],
    x: [],
    y: ['z'],
    z: [],  
};

console.log(has_path(graph2, 'i', 'h'))
console.log(has_path(graph3, 'v', 'z'))