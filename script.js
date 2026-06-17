if(
    localStorage.getItem("loggedIn")
    !== "true"
){
    window.location.href =
        "login.html";
}




function showPage(pageId){

    let pages =
        document.querySelectorAll(".page");

    pages.forEach(page=>{
        page.classList.add("hidden");
    });

    document
        .getElementById(pageId)
        .classList.remove("hidden");
}




function loadActivities(){

    fetch(
        "http://127.0.0.1:5000/activities"
    )
    .then(response=>response.json())
    .then(data=>{

        let table =
            document.getElementById(
                "activityTable"
            );

        table.innerHTML = "";

        data.forEach(activity=>{

            table.innerHTML += `
                <tr>

                    <td>
                        <input
                            type="checkbox"
                            ${activity.status ? "checked" : ""}
                            onchange="
                            toggleTask(
                                ${activity.activity_id},
                                this.checked
                            )">
                    </td>

                    <td style="
                        text-decoration:
                        ${activity.status
                            ? 'line-through'
                            : 'none'};
                    ">
                        ${activity.activity_name}
                    </td>

                    <td>

                        <button
                            class="delete-btn"
                            onclick="
                            deleteTask(
                                ${activity.activity_id}
                            )">

                            Delete

                        </button>

                    </td>

                </tr>
            `;

        });

    });

}




function addActivity(){

    let input =
        document.getElementById(
            "activityInput"
        );

    let activity =
        input.value.trim();

    if(activity === "")
        return;

    fetch(
        "http://127.0.0.1:5000/activities",
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                activity_name:activity
            })
        }
    )
    .then(response=>response.json())
    .then(data=>{

        console.log(data);

        loadActivities();

        input.value = "";
    });

}




function deleteTask(id){

    fetch(
        `http://127.0.0.1:5000/activities/${id}`,
        {
            method:"DELETE"
        }
    )
    .then(response=>response.json())
    .then(data=>{

        console.log(data);

        loadActivities();
    });

}




function toggleTask(id, status){

    fetch(
        `http://127.0.0.1:5000/activities/${id}`,
        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                status:status
            })
        }
    )
    .then(response=>response.json())
    .then(data=>{

        console.log(data);

        loadActivities();
    });

}



function logout(){

    localStorage.removeItem(
        "loggedIn"
    );

    window.location.href =
        "login.html";
}




window.onload = function(){

    loadActivities();

};