class Node{
    constructor(val, left=null, right=null){
        this.left = left
        this.val = val;
        this.right = right
        this.cur_node = null;
    }
}
/*Build a Tree class/factory which accepts an array when initialized. The Tree class should have a root attribute, which uses the return value of buildTree which you’ll write next.*/
class Tree{
    constructor(arr){
        this.arr = [...new Set(arr)].sort((a, b) => a - b);
        this.root = this.buildTree(this.arr)
    }
    /*Write a buildTree(array) function that takes an array of data (e.g., [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]) and turns it into a balanced binary tree full of Node objects appropriately placed (don’t forget to sort and remove duplicates!). The buildTree function should return the level-0 root node.*/
    buildTree(array){
        console.log(array.map(item=>item.val))
        if (array.length<=1){
            if (array.length==1){
                return new Node(array[0])
            }
            else{
                return null
             } 
        }
        
        let mid = Math.floor((array.length)/2)
        let root = new Node(array[mid])
        root.left = this.buildTree(array.slice(0,mid));
        root.right = this.buildTree(array.slice(mid+1));
        return root
    }

    insert(root,key){

        if(root ==null){
            return new Node(key)
        }

        if (key<root.val){
            root.left = this.insert(root.left,key)
        }
        else{
            root.right = this.insert(root.right,key)
        }
        return root

    }
    deleteItem(root,value){
        if (root == null){
            return null
        }
        if (value<root.val){
            root.left = this.deleteItem(root.left, value)
            return root
        }
        else if(value>root.val){
            root.right = this.deleteItem(root.right, value)
            return root
        }
        if(root.left === null && root.right === null){
            return null;
        }
        if(root.right == null){
            return root.left;
        }
        if(root.left == null){
            return root.right
        }
        
        let successor = root.right;
        while(successor.left !=null){
            successor = successor.left ;
        }
        root.val = successor.val
        root.right = this.deleteItem(root.right, successor.val)

        return root
    }

    find(value){
        
        let node = this.root
        while (node != null){
            console.log(node.val)
            if (value<node.val){
                node = node.left
            }
            else if(value>node.val){
                node = node.right
            }
            else{
                console.log('in while', node.val)
                break
            }
            
        }
        if(node.val == value){
            return node
        }
        else{
            return null
        }
    }

    levelOrderForEach(callback){
        let q = []
        q.push(this.root)
        while (q.length>0){
            let node = q.pop()
            callback(node)
            if(node.right){
                q.push(node.right)
            }
            if (node.left){
                q.push(node.left)
            }
                       
        }
    }

    levelOrderForEach(callback){
        const processLevel = (nodes)=>{
            if(nodes.length ===0) return;

            let nextlevel = []
            for(let node of nodes){
                callback(node);
                if(node.left) nextlevel.push(node.left);
                if (node.right) nextlevel.push(node.right)

            }
            processLevel(nextlevel)
        }
        processLevel([this.root])
    }

    postOrderForEach(callback){
        function processinorder(node){
            if (node==null){
                return
            }
            
            if(node.left) processinorder(node.left)
                
            if(node.right) processinorder(node.right)
                callback(node)
        }
        processinorder(this.root)
    }

    inOrderForEach(callback){
        function processinorder(node){
            if (node==null){
                return
            }
            
            if(node.left) processinorder(node.left)
                callback(node)  
            if(node.right) processinorder(node.right)
                
            
        }
        processinorder(this.root)
    }
    
    height(value){
        let node= this.find(value)
        let edges = 0
        let q = [node]
        while(q.length > 0){
            node = q.pop()
            
            console.log('in height', node.val, edges, q)
            if (node.left != null){
                q.push(node.left)
            }
            if (node.right != null){
                q.push(node.right)
            }
            edges++;
            
        }
        if (edges == 0){
            return null
        }
        else{
           return edges
        }
    }

    depth(value){
        let edges = 0
        let q = []
        let node = null
        q.push(this.root)
        node = q.pop()
        while (node.val != value){
            
            if(node.left!=null){
                q.push(node.left)
            }
            if(node.right!=null){
                q.push(node.right)
            }
            
            edges++
            node = q.pop()
            
        }
        if (edges == 0){
            return null
        }
        else{
           return edges
        }
    }

    isBalanced(){
        // base case 
        function findheight(node){
            if (node!= null){
                return 0 
            }
            
            // left 
            let leftHeight = this.findheight(node.left)
            if (leftHeight === -1) {
                return -1; // Left subtree is not balanced
            }
            // right
            let rightHeight = this.findheight(node.right)
            if (rightHeight === -1) {
                return -1; // Right subtree is not balanced
            }
            if(Math.abs(leftHeight -rightHeight)>1){
                return -1
            }
            return Math.max(leftHeight, rightHeight) + 1
        }
        return findheight(this.root) !== -1;
    }
    

}

function log(node){
    console.log(node.val)
}


let local_tree = new Tree([3,1,2,4,5,6,7,8,9,18, 0, 32])
local_tree.root = local_tree.buildTree(local_tree.arr)
console.log(local_tree.arr, local_tree.root)
const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.val}`);
    if (node.left !== null) {
      prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  };

  prettyPrint(local_tree.root)
/*
  local_tree.insert(local_tree.root, 5);
  local_tree.deleteItem(local_tree.root, 4)

  prettyPrint(local_tree.root)

  console.log(local_tree.find(1))
*/

  local_tree.levelOrderForEach(log)

  console.log('---------')

  local_tree.inOrderForEach(log)

  console.log('---------')

  local_tree.postOrderForEach(log)

  console.log(local_tree.height(2))

  console.log(local_tree.depth(2))
  console.log(local_tree.isBalanced())

  const unbalancedTree = new Node(1,
    new Node(2,
      new Node(3)
    ));
    prettyPrint(unbalancedTree)

    
    function balance(tree){
        let arr = []
        function process(node){
            if(node==null){
                return 
            }
           
            process(node.left)
            process(node.right)
            arr.push(node.val)
            
        }
        process(tree)

        function makeTree(array){
            console.log(array)
            if (array.length<=1){
                if (array.length==1){
                    return new Node(array[0])
                }
                else{
                    return null
                } 
            }
            
            let mid = Math.floor((array.length)/2)
            let root = new Node(array[mid])
            root.left = makeTree(array.slice(0,mid));
            root.right = makeTree(array.slice(mid+1));
            return root
        }
        return makeTree(arr.sort())
    }
prettyPrint(balance(unbalancedTree))
