const form = document.querySelector("#exceptionform");
const tableBody = document.querySelector("#tableBody");
const issuetype = document.querySelector("#issuetype").value;
let openCount = document.querySelector("#openCount");
let resolvedCount = document.querySelector("#resolvedCount");

const inputs = document.querySelectorAll("#exceptionform input, #exceptionform select, #exceptionform textarea");

inputs.forEach((input, index) => {
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault(); 

            const nextInput = inputs[index + 1];
            if (nextInput) {
                nextInput.focus(); 
            }
        }
    });
});

form.addEventListener("submit",function(event){

    event.preventDefault();

    const deliveryid = document.querySelector("#deliveryid").value;
    const customername = document.querySelector("#customername").value;
    const notes = document.querySelector("#notes").value;
    const issuetype = document.querySelector("#issuetype").value;
    const priority = document.querySelector("input[name='priority']:checked").value;

    const row = document.createElement("tr");

    row.innerHTML = `
    <td>${deliveryid}</td>
    <td>${customername}</td>
    <td>${issuetype}</td>
    <td>${notes}</td>
    <td style="text-align:center">${priority}</td>
    <td class="Status" style="text-align:center">Open</td>
    <td>
    <div class="actions-cell">
    <button class="resolveBtn">Resolve</button>
    <button class="deleteBtn">Delete</button>
    </div>
    </td>
    `;
    if(priority==="High"){
        row.classList.add("highpriority");
    }
    tableBody.appendChild(row);
    form.reset();
    updateCounts();
});

tableBody.addEventListener("click",function(event){
    const row = event.target.closest("tr");
   if(event.target.classList.contains("resolveBtn")){
        const cell = row.querySelector(".Status");
        cell.innerHTML = "Resolved";
        row.classList.add("resolved");
        event.target.disabled = true;
        updateCounts();
   }
   if(event.target.classList.contains("deleteBtn")){
        const userconfirm = confirm("Do you want to delete this data surely?");
        if(userconfirm){
            row.remove();
           updateCounts();
        }
        
   }
});

function updateCounts(){
   
   const rows = tableBody.querySelectorAll("tr");

   let open = 0;
   let resolve = 0;
    rows.forEach(function(row){
        const status = row.querySelector(".Status").textContent;
        if(status==="Open"){
            open++;
        }else{
            resolve++;
        }
    })
    openCount.textContent = `Open Count: ${open}`;
    resolvedCount.textContent = `Resolved Count: ${resolve}`;
}

const filterissuetype = document.querySelector("#filterissuetype");
const filterstatus = document.querySelector("#filterstatus");

filterissuetype.addEventListener("change",applyFilters);
filterstatus.addEventListener("change",applyFilters);

function applyFilters() {

    const selectedIssue = filterissuetype.value;
    const selectedStatus = filterstatus.value;
    const rows = tableBody.querySelectorAll("tr");

    rows.forEach(function (row) {

        const rowIssue = row.children[2].textContent;
        const rowStatus = row.querySelector(".Status").textContent;

        const issueMatches =
            selectedIssue === "" || rowIssue === selectedIssue;

        const statusMatches =
            selectedStatus === "" ||
            selectedStatus === "All" ||
            rowStatus === selectedStatus;

        if (issueMatches && statusMatches) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });
}




