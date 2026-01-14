const listingParent = document.querySelector("#listingParent");
const addTodo = async () => {
    try {
        const input = document.querySelector("#input");
        if (!input.value) {
            alert("Please Enter the Task Must")
            return
        }
        const body = {
            todo: input.value
        }
        const response = await fetch("http://localhost:5000/createTodo",
            {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify(body)
            }).then(res => res.json())
    }
    catch (error) {
        console.log(error);
        alert(error.message)
    }
    getTodos()
}

const getTodos = async () => {
    try {
        const todoData = await fetch("http://localhost:5000/getTodos").then((res) => res.json())
        listingParent.innerHTML = ``;
        todoData.data.map((obj) => {
            listingParent.innerHTML += `<li>${obj.todo} <div><button id=${obj._id} onclick="editTodo(this)">Edit</button><button id=${obj._id}  onclick ="deleteTodo(this)">Delete</button></div></li>`
        })
    } catch (error) {
        console.log(error)
        alert(error)
    }

}

const editTodo = async (ele) => {
    console.log(ele.id)
    try {
        var editValue = prompt("Enter Edit Value");
        if (!editValue) {
            alert("Enter Edit Value Must")
            return
        }; // Optional: skip if no input

        const obj = {
            todo: editValue
        };

        const response = await fetch(`http://localhost:5000/updateTodo/${ele.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(obj)
        }).then(res => res.json())
        console.log("Updated todo:", response);
        // Optionally update the DOM here
        getTodos()
    } catch (error) {
        console.error("Error updating todo:", error);
        alert("Failed to update todo");
    }
};

const deleteTodo = async (ele) => {
    console.log(ele.id)
    try {
        const response = await fetch(`http://localhost:5000/deleteTodo/${ele.id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        })
        getTodos()
    } catch (error) {
        console.log(error)
    }
}

getTodos()
window.editTodo = editTodo;
window.deleteTodo = deleteTodo;
window.getTodos = getTodos;
window.addTodo = addTodo;