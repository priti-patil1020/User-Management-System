const apiUrl = "http://localhost:8080/api/users";

// Get all users from backend
function loadUsers() {

    fetch(apiUrl)
        .then(response => response.json())
        .then(users => {

            const table = document.getElementById("userTable");
            table.innerHTML = "";

            users.forEach(user => {

				const row = `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.phone}</td>
						<td>
						    <button onclick="editUser(${user.id})">Update</button>
						    <button onclick="deleteUser(${user.id})">Delete</button>
						</td>                    
					</tr>
                `;

                table.innerHTML += row;
            });
        })
        .catch(error => {
            console.error("Error loading users:", error);
        });
}

// Load users when page opens
loadUsers();

let editingUserId = null; 

// Edit User
window.editUser = editUser;
function editUser(id) {
    fetch(apiUrl + "/" + id)
        .then(response => response.json())
        .then(user => {
			editingUserId = id;
            document.getElementById("name").value = user.name;
            document.getElementById("email").value = user.email;
            document.getElementById("phone").value = user.phone;
        });
}  

// Update User
function updateUser(id) {

    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    fetch(apiUrl + "/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Update failed");
        }
        return response.json();
    })
    .then(data => {
        alert("User updated successfully!");
        document.querySelector("form").reset();
        loadUsers();
    })
    .catch(error => {
        alert("Error updating user!");
        console.error(error);
    });
}

// Delete User
window.deleteUser = deleteUser;
function deleteUser(id) {

    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    fetch(apiUrl + "/" + id, {
        method: "DELETE"
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("User deleted successfully!");
        loadUsers();
    })
    .catch(error => {
        alert("Error deleting user!");
        console.error(error);
    });
}

// Add New User
document.getElementById("userForm").addEventListener("submit", function(event) {
	
    event.preventDefault();
	if (!this.checkValidity()) {
	    this.reportValidity();
	    return;
	}

	if (editingUserId !== null) {
	    updateUser(editingUserId);
	    editingUserId = null;
	    return;
	}
	
    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    fetch(apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
	.then(response => {
	    if (!response.ok) {
	        return response.text().then(error => {
	            console.log("Backend Error:", response.status, error);
	            throw new Error("Failed to add user");
	        });
	    }
	    return response.json();
	})
    .then(data => {
        alert("User added successfully!");
        document.querySelector("form").reset();
        loadUsers();
    })
    .catch(error => {
        alert("Error adding user!");
        console.error(error);
    });

});
