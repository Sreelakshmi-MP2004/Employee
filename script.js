    function addTask() {
        let todo = document.getElementById('empName').value
        let phone = document.getElementById('empPhone').value;

        console.log(todo); // user data

        if (todo.trim() === "") {
            alert("please fill empty space")
        } else {
            let li = document.createElement('li'); // create a new list item
            if (phone.trim() === "") {
                alert("please enter phone number");
                return;
            }
            li.innerHTML = `
        <div class = "flex items-center justify-around mt-5">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT66ZOFz1SWLJK9B7u41f0rqxyEC6LIQ08VHcFffvgDG6SBdaFVQbYfZ5ZAg5C5BQOSD6g&usqp=CAU" width="20px">
        <span class="task-text">${todo} : ${phone}</span>
        <i onclick="editTask(this)" class="fa-solid fa-pen"></i>
        <i onclick="deleteTask(this)" class="fa-solid fa-trash"></i>
        </div> `
            // assign todo to the li tag
            document.getElementById('todoList').appendChild(li) // append each values to the list
            // clear input after adding
            document.getElementById('empName').value = "";
            document.getElementById('empPhone').value = "";
        }
    }

    // edit

    function editTask(emt) {
        let textSpan = emt.parentNode.querySelector(".task-text");
        let oldText = textSpan.textContent.trim();
        let newTxt = prompt("Enter new Text", oldText);

        if (newTxt !== null && newTxt.trim() !== "") {
            textSpan.textContent = newTxt;
        }
    }


    // delete

    function deleteTask(emt) {
        emt.parentNode.remove(); // delete the task
    }

