function Node(value, next) {
    return {
        value: value,
        next: next
    };
};  

function LinkedList(head) {
    return {
        head: head,
        append(val, newNode = Node(val), node = this.head, ) {
            if (node.next) {
                return this.append(0, newNode, node.next);
            }

            node.next = newNode;
        },
        prepend(node) {
            node.next = this.head;
            this.head = node;
        },
        size(node = this.head, n = 0) {
            if (node.next) {
                return this.size(node.next, ++n);
            }
            return ++n;
        },
        tail(node = this.head) {
            if (node.next) {
                return this.tail(node.next);
            }
            return node;
        },
        at(index, node = this.head,) {
            console.log(index)
            if (index == 0) return node;
            if (node.next) {
                return this.at(--index, node.next)
            }
            return undefined;
        },
        pop() {
            let val = this.head.value;
            this.head = this.head.next;
            return val;
        },
        contains(val, node = this.head) {
            if (node.value == val) return true
            if (node.next) return this.contains(val, node.next)
            return false
        },
        findIndex(val, index = 0, node = this.head) {
            if(node.value == val) return index;
            if(node.next) return this.findIndex(val, ++index, node.next)
            return -1;
        },
        toString(string = "", node = this.head) {
            string += `( ${node.value} ) -> `
            if(node.next) return this.toString(string, node.next);
            return console.log(string + "null");
        },
    };
};

const list = LinkedList(Node("A"));

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString())