import { Node } from "godot";
/***用于获取场景内部的节点，原方法不支持泛型，封装支持泛型便于节点后续属性或方法调用
 * @param node 场景节点
 * @param path 节点路径 如Main场景下的Player节点，路径为Player，如果是Player下的子节点，路径为Player/子节点
 * @returns 节点实例
 * @throws 节点不存在时抛出错误
 */
export const getNode = <T extends Node = Node>(node: Node, path: string): T  => {
    const n = node.get_node(path);
    if (!n) {
        throw new Error(`Node not found at path: ${path}`);
    }
    
    return  n as T ;

}