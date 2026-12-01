function search(x, target){
    for (let i = 0; i < x.length; i++) {
        if (x[i].id === target) {
            return 'Book Found';
        }
    }
    return 'Book Not Found';
};

function borrow(x){
    if(!x.borrowed){
        x.borrowed = True
    } else{
        console.log("Book already burrowed")
    }
}

export default [search, borrow]