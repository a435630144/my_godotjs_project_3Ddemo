import { Node } from "godot";

export const getNode = <T extends Node = Node>(node: Node, path: string): T  => {
    const n = node.get_node(path);
    if (!n) {
        throw new Error(`Node not found at path: ${path}`);
    }
    
    return  n as T ;

}