<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>{{ config('app.name', 'Laravel') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        <!-- Styles / Scripts -->
        @vite(['resources/css/app.css', 'resources/js/app.js'])

    </head>

    <body>

        <div class="m-1 md:max-w-[75vw] md:bg-gray-100 md:p-5 md:rounded md:mx-auto">
            <div class="grid grid-cols-2 text-center font-semibold bg-gray-100 rounded-md">
                <div class="col-span-2">Új diák hozzáadása</div>
            </div>

            <form method="post" id="addStudentForm">
                <div class="grid grid-cols-2 text-center bg-gray-100 rounded-md gap-1">
                    <div>
                        <input type="text" id="name" name="name"
                            class="w-full p-1 border border-gray-300 rounded-md" placeholder="Név">
                    </div>
                    <div>
                        <input type="date" id="birthdate" name="birthdate"
                            class="w-full p-1 border border-gray-300 rounded-md">
                    </div>
                    <div class="col-span-2">
                        <button type="submit" id="addStudentButton"
                            class="w-full p-1 bg-blue-500 text-white rounded-md">Hozzáadás</button>
                    </div>
                </div>
            </form>

            <div class="grid grid-cols-2 text-center font-semibold bg-gray-100 rounded-md mt-1">
                <input type="text" id="searchInput" class="w-full p-1 border border-gray-300 rounded-md col-span-2"
                    placeholder="Keresés...">
            </div>
            <div class="grid grid-cols-[1fr_1fr_30px] text-center font-bold bg-gray-100 rounded-md border-b border-gray-200">
                <div class="border-r border-gray-200">Név</div>
                <div class="border-r border-gray-200">Szül. dátum</div>
                <div></div>
            </div>

            <div class="grid grid-cols-[1fr_1fr_30px] text-center bg-gray-100 rounded-md" id="studentsList">
            </div>
        </div>

    </body>

</html>
