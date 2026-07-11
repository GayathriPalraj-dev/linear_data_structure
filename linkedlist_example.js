class Node {
    constructor(data){
        this.data = data;
        this.next = null;
    }
}

class SingleLinkedList {

    constructor(){
        this.head = null;
        this.size = 0;
    }

    append(data){

        const newNode = new Node(data);

        if(this.head === null){

            this.head = newNode;

        }else{

            let current = this.head;

            while(current.next !== null){

                current = current.next;

            }

            current.next = newNode;
        }

        this.size++;
    }

    display(){

        let current = this.head;

        while(current !== null){

            console.log(current.data);

            current = current.next;
        }
    }
}

let list = new SingleLinkedList();

list.append(100);
list.append(200);
list.append(300);
list.append(400);
list.append(500);

list.display();

