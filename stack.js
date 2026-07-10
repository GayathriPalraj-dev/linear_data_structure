class stack{
    constructor(){
        this.stack = [];
    }
    push(data){
        if(this.stack.length <= 5){
           this.stack.push(data); 
        }
        else{
            console.log("stack is empty or overflow");
        }

    }
    pop(){
        if(this.isEmpty()){
            console.log("stack is empty or underflow");
        }
        else{
            return  this.stack.pop();
        }
    }
    isEmpty() {return this.stack.length == 0 ;

    }
    peek(){
        if(this.isEmpty()){
            return "stack is empty or underflow"
        }
        else{
            return this.stack[this.stack.length-1] //display top or last element
        }
    }
}
let ss = new stack();

ss.push(10);
ss.push(20);
ss.push(40);
ss.push(50);
ss.push(60);
ss.push(70);

console.log(ss.stack);
console.log("pop : "+ss.pop()) // it remove 70
console.log("pop : "+ss.pop() )
console.log(ss.peek());





