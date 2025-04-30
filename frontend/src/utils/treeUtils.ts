export const filterTreeNodes = (
    nodes: any[],
    query: string,
    expanded: Record<string, boolean> = {},
    parentMatched: boolean = false
  ): any[] => {
    const result: any[] = [];
  
    nodes.forEach((node) => {
      const { data, children = [] } = node;
  
      const currentMatch = Object.values(data).some((val) =>
        typeof val === "string" &&
        val.toLowerCase().includes(query.toLowerCase())
      );
  
      const filteredChildren = filterTreeNodes(children, query, expanded, currentMatch);
  
      if (currentMatch || filteredChildren.length > 0) {
        if (filteredChildren.length > 0) {
          expanded[node.key] = true;
        }
        result.push({
          ...node,
          children: filteredChildren,
        });
      }
    });
  
    return result;
  };
  
  export const expandAllNodes = (nodes: any[]): Record<string, boolean> => {
    const expanded: Record<string, boolean> = {};
  
    const traverse = (nodes: any[]) => {
      nodes.forEach((node) => {
        expanded[node.key] = true;
        if (node.children) {
          traverse(node.children);
        }
      });
    };
  
    traverse(nodes);
    return expanded;
  };
  
  export const collapseAllNodes = (): Record<string, boolean> => {
    return {};
  };