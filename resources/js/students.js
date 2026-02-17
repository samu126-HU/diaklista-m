const studentsList = document.getElementById("studentsList");
const addStudentForm = document.getElementById("addStudentForm");
const searchInput = document.getElementById("searchInput");

async function renderStudents() {
    let url = searchInput.value
        ? `api/students?name=${searchInput.value}`
        : "api/students";
    let data = await fetch(url).then((response) => response.json());
    studentsList.innerHTML = "";
    data.forEach((student) => {
        studentsList.innerHTML += `
            <div class="contents" data-id="${student.id}" data-name="${student.name}" data-birthdate="${student.birthdate}">
                <div class="border-b border-r border-gray-200" data-field="name">${student.name}</div>
                <div class="border-b border-r border-gray-200" data-field="birthdate">${student.birthdate}</div>
                <div class="border-b border-gray-200" data-field="actions">
                    <button data-action="edit" class="hover:bg-gray-200 hover:cursor-pointer w-full">✎</button>
                </div>
            </div>
        `;
    });
}

studentsList.addEventListener("click", (event) => {
    if (event.target.dataset.action != "edit") return;

    const student = event.target.closest(".contents");

    const id = student.dataset.id;
    const name = student.dataset.name;
    const birthdate = student.dataset.birthdate;

    const actions = student.querySelector("[data-field=actions]");

    actions.innerHTML = `
        <button data-action="save" class="hover:bg-gray-200 hover:cursor-pointer w-full">💾</button>
        <button data-action="cancel" class="hover:bg-gray-200 hover:cursor-pointer w-full">✖</button>
    `;

    const nameEl = student.querySelector("[data-field=name]");
    const birthdateEl = student.querySelector("[data-field=birthdate]");

    nameEl.innerHTML = `<input type="text" data-field="nameN" value="${name}" class="bg-white w-full"/>`;
    birthdateEl.innerHTML = `<input type="date" data-field="birthdateN" value="${birthdate}" class="bg-white w-full"/>`;

    student
        .querySelector("[data-action=cancel]")
        .addEventListener("click", () => {
            student.innerHTML = `
                <div class="border-b border-r border-gray-200" data-field="name">${name}</div>
                <div class="border-b border-r border-gray-200" data-field="birthdate">${birthdate}</div>
                <div class="border-b border-gray-200" data-field="actions">
                    <button data-action="edit" class="hover:bg-gray-200 hover:cursor-pointer w-full">✎</button>
                </div>`;
        });

    student
        .querySelector("[data-action=save]")
        .addEventListener("click", async () => {
            const nameN = nameEl.querySelector("[data-field=nameN]").value;
            const birthdateN = birthdateEl.querySelector(
                "[data-field=birthdateN]",
            ).value;

            await fetch(`api/students/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: nameN,
                    birthdate: birthdateN,
                }),
            });

            student.innerHTML = `
                <div class="border-b border-r border-gray-200" data-field="name">${nameN}</div>
                <div class="border-b border-r border-gray-200" data-field="birthdate">${birthdateN}</div>
                <div class="border-b border-gray-200" data-field="actions">
                    <button data-action="edit" class="hover:bg-gray-200 hover:cursor-pointer w-full">✎</button>
                </div>
            `;

            alert("Sikeres szerkesztés!");
        });
});

document.addEventListener("DOMContentLoaded", () => {
    renderStudents();
});

searchInput.addEventListener("input", (event) => {
    renderStudents();
});

addStudentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    await fetch("api/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name: addStudentForm.name.value,
            birthdate: addStudentForm.birthdate.value,
        }),
    });

    addStudentForm.reset();
    await renderStudents();

    alert("Sikeresen hozzáadva!");
});
