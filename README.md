# Megoldás 
## Laravel projekt készítése

    laravel new diaklista
    cd diaklista
    php artisan install:api
    php artisan migrate
    composer run dev

## Migration

    php artisan make:model Student -mcr 
    ______________________________________________________
    NE rakd a modelt többes számba mert felrobban az egész
    (Students, StudentsTable stb nem játszik)
    ______________________________________________________
[create_students_table.php](https://github.com/samu126-HU/diaklista-m/blob/main/database/migrations/2026_02_17_084917_create_students_table.php)

    php artisan migrate

## Controller
[StudentController.php](https://github.com/samu126-HU/diaklista-m/blob/main/app/Http/Controllers/StudentController.php)

    public  function  index(Request $request) < REQUESTET MANUÁLISAN HOZZÁADNI
## Model
[Student.php](https://github.com/samu126-HU/diaklista-m/blob/main/app/Models/Student.php)

    public $fillable = ["name", "birthdate"];
    < összes olyan tulajdonságot beleírni amit te adtál hozzá
## JavaScript
[app.js](https://github.com/samu126-HU/diaklista-m/blob/main/resources/js/app.js)

    import  './students';
    < saját fájlt amit az app.js mellé készítesz beimportálni
[students.js](https://github.com/samu126-HU/diaklista-m/blob/main/resources/js/students.js)
fájlban található az összes funkció ami keresés/hozzáadás/szerkesztéshez kell, minden ami html pedig:
[welcome.blade.php](https://github.com/samu126-HU/diaklista-m/blob/main/resources/views/welcome.blade.php)
megfelelő id-kre, osztályok (ha használja a js) odafigyelni!!
