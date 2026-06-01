const edges = [
    ['i', 'j'],
    ['k', 'i'],
    ['m', 'k'],
    ['k', 'l'],
    ['o', 'n']
];

const undirected_graph_has_path =(edges, nodeA,  nodeB)=>{
    const hashmap = convert_to_adjacency_list(edges);
        function has_path(map, src, dst, visited){
            if (src == dst) return true;
            if (visited.has(src)) return false;
            visited.add(src)
            for(let neighbour of map[src]){
                if (has_path(map, neighbour, dst, visited) == true){
                    return true;
                }
            }
            return false
        }
    return has_path(hashmap, nodeA, nodeB, new Set());
}

function convert_to_adjacency_list(edges){
    const hashmap ={};
    for(let row of edges){
        const [a,b] = row;
        if(!(a in hashmap)) hashmap[a] = [];
        if(!(b in hashmap)) hashmap[b] =[];
        hashmap[a].push(b);
        hashmap[b].push(a);
    } 
    return hashmap  
}

console.log(undirected_graph_has_path(edges, 'm', 'm'));

const count_connected_nodes= (graph)=>{
    const visited = new Set();
    let count =0;
    for (let node in graph){
        if(explore(graph, node, visited)){
            count +=1;
        }
    }
    return count
}

const explore =(graph, current_node, visited)=>{
    if(visited.has(String(current_node))) return false;
    visited.add(String(current_node));
    for (let neighbour of graph[current_node]){
        visited.add(String(neighbour));
        explore(graph, neighbour, visited)
    }
    return true
}

console.log(count_connected_nodes({
    0: [8, 1, 5],
    1: [0],
    5: [0, 8],
    8: [0, 5],
    2: [3, 4],
    3: [2, 4],
    4: [3, 2]
}))


const largest_component = (graph)=>{
    let largest = 0;
    let count;
    const visited = new Set();
    for(let node in graph){
        count = count_components(graph, node, visited);
        largest = count > largest ? count : largest;
    }
    return largest
}

const count_components =(graph, node, visited)=>{
    if(visited.has(String(node))) return 0;
    let number_of_components = 1;
    visited.add(String(node));
    for(let each_node of graph[node]){
        // visited.add(String(each_node))
        // number_of_components +=1
        number_of_components += count_components(graph,each_node, visited)
    }
    return number_of_components

}

console.log(largest_component({
    0: [8, 1, 5],
    1: [0],
    5: [0, 8],
    8: [0, 5],
    2: [3, 4],
    3: [2, 4],
    4: [3, 2]
}))