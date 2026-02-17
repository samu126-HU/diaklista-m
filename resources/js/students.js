const studentsList = document.getElementById("studentsList");
const addStudentForm = document.getElementById("addStudentForm");
const searchInput = document.getElementById("searchInput");

//Lekéri, frissíti az oldalt hogy a listában látszódjanak a diákok
async function renderStudents() {
    //ez csak akkor, ha feladat kér keresést
    let url = searchInput.value
        ? `api/students?name=${searchInput.value}` //ha van valami a searchInputban akkor szűkíti, különben sima get urlt használja
        : "api/students";
    let data = await fetch(url).then((response) => response.json());

    //lekell nullázni különben ugyanaz az adat belefog kerülni újra és újra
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

//keresés: input ha változik futtatja a frissítést, renderStudentsben ez az input folyamat nézve van hogy van e benne valami
searchInput.addEventListener("input", (event) => {
    renderStudents();
});

addStudentForm.addEventListener("submit", async (event) => {
    event.preventDefault(); //sima submit ne fusson le

    //hozzáad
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

    //adatok törlése formból
    addStudentForm.reset();

    // lista frissítése
    await renderStudents();

    alert("Sikeresen hozzáadva!");
});

//SZERKESZTÉSHEZ: egész lista html elementhez egy click event
studentsList.addEventListener("click", (event) => {
    if (event.target.dataset.action != "edit") return; //ha a gomb ami miatt az event történt nem tartalmaz data-action="edit" tulajdonságot akkor ne menjünk tovább

    //a szerkesztés gombhoz legközelebbi contents osztállyal rendelkező html tag (ami mindig a diák adatai amihez van a szerkesztés gomb)
    const student = event.target.closest(".contents");

    //<div class="contents" data-id="${student.id}" data-name="${student.name}" data-birthdate="${student.birthdate}"> ezeket a datakat lekérjük
    const id = student.dataset.id;
    const name = student.dataset.name;
    const birthdate = student.dataset.birthdate;

    //<div class="border-b border-gray-200" data-field="actions"> ezt lekérjük
    const actions = student.querySelector("[data-field=actions]");

    // szerkesztés gombot átalakítjuk mentés/mégsem gombra
    actions.innerHTML = `
        <button data-action="save" class="hover:bg-gray-200 hover:cursor-pointer w-full">💾</button>
        <button data-action="cancel" class="hover:bg-gray-200 hover:cursor-pointer w-full">✖</button>
    `;

    // lekérjük ez(eket) <div class="border-b border-r border-gray-200" data-field="name">${student.name}</div>
    const nameEl = student.querySelector("[data-field=name]");
    const birthdateEl = student.querySelector("[data-field=birthdate]");

    // átalakítjuk inputtá data-fieldbe rakunk egy új nevet amiként elérhetőek lesznek a szerkesztett adatok
    nameEl.innerHTML = `<input type="text" data-field="nameN" value="${name}" class="bg-white w-full"/>`;
    birthdateEl.innerHTML = `<input type="date" data-field="birthdateN" value="${birthdate}" class="bg-white w-full"/>`;

    //mégsem gomb visszalakítja a sort sima sorrá, úgy ahogy a renderstudents is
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

    //mentés
    student
        .querySelector("[data-action=save]")
        .addEventListener("click", async () => { //EZ ASYNC FUNCTION!! anélkül await nem működik
            // lekérjük az inputok tartalmait
            const nameN = nameEl.querySelector("[data-field=nameN]").value;
            const birthdateN = birthdateEl.querySelector(
                "[data-field=birthdateN]",
            ).value;

            //await fetch -> METHOD PUT!! különben ez nem szerkeszteni próbálja hanem az éppen adott metódus funkcióját próbálja lefuttatni ami hiba
            await fetch(`api/students/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: nameN, // új adatok
                    birthdate: birthdateN,
                }),
            });

            //visszaalakítjuk az új adatokkal a sort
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

//ha oldal betölt, listázza a diákokat
document.addEventListener("DOMContentLoaded", () => {
    renderStudents();
});