function binaryTreePaths(root) {
  const result = [];

  function dfs(node, path) {
    if (!node) {
      return;
    }

    path += node.val;

    if (!node.left && !node.right) {
      result.push(path);
      return;
    }

    if (node.left) {
      dfs(node.left, path + "->");
    }

    if (node.right) {
      dfs(node.right, path + "->");
    }
  }

  dfs(root, "");

  return result;
}
