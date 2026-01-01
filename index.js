// Linked list implementation in javascript
class Node {
    constructor(value) {
        this.value = value
        this.next = null
    }
}

class LinkedList {
    constructor() {
        this.head = null
        this.size = 0
    }

    append(value) {
        const node = new Node(value)
        if (!this.head) this.head = node
        else {
            let curr = this.head
            while (curr.next) {
                curr = curr.next
            }
            curr.next = node
        }
        this.size++
    }

    print() {
        let opt = ""
        let curr = this.head
        while (curr) {
            opt += curr.value + " → "
            curr = curr.next
        }
        console.log("opt: ", opt, "null")
    }

    search(value) {
        let curr = this.head
        while (curr.next) {
            if (curr.value === value) console.log("Element found")
            curr = curr.next
        }
    }

    prepend(value) {
        const newNode = new Node(value)
        newNode.next = this.head
        this.head = newNode
        this.size++
    }

    delete(value) {
        let curr = this.head
        if (!this.head) console.log("List not found")
        if (this.head.value === value) {
            this.head = this.head.next
            this.size--
            console.log("Element deleted")
        }

        while (curr.next && curr.next.value !== value) {
            curr = curr.next
        }

        if (curr.next) {
            curr.next = curr.next.next
            this.size--
        }
    }

    length() {
        let curr = this.head
        let c = 0
        while (curr) {
            c++
            curr = curr.next
        }
        console.log("Number of items: ", c);
    }
}

const list = new LinkedList()
list.append(10)
list.append(20)
list.append(30)
list.append(40)
list.print()
list.length()
list.prepend(5)
list.print()
list.length()
list.delete(5)
list.print()
list.length()
list.search(10)
list.length()