export interface TreeNode {
    key: string;
    data: {
      nodeType: string;
      [key: string]: any;
    };
    children?: TreeNode[];
  }