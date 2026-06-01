function shortest_path_between_nodes(edges, src, dst){
    const visited = new Set([src]);
    const graph = build_graph(edges);
    const queue = [[src, 0]];

    while(queue.length >0){
        const [current_node, distance] = queue.shift()

        if( current_node == dst) return distance
        for (let neighbour of graph[current_node]){
            if (!visited.has(neighbour)){
                queue.push([neighbour, distance+1])
                visited.add(neighbour);
            }
            
        }
    }
    return -1
}

function explore_path(edges, node, dst){
    const graph = build_graph(edges);

    const queue =[ ];

}

function build_graph(edges){
    const graph ={}

    for(let edge of edges){
        const [a,b] = edge
        if (!(a in graph)) graph[a] = [];
        if (!(b in graph)) graph[b] = [];
        graph[a].push(b);
        graph[b].push(a);
    }

    return graph

}