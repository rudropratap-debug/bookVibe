const getStoredBook = () =>{
    const storedBooksStr = localStorage.getItem("readList");

    if(storedBooksStr){
        const storedBookData = JSON.parse(storedBooksStr);
        return storedBookData;

    }

    else{
        return [];
    }
}

const addToStoredDb = (id) => {
    const storedBookData = getStoredBook();

    if(storedBookData.includes(id)){
        alert("Already added");
    }

    else{
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem("readList",data);
        
    }
}

export{addToStoredDb}