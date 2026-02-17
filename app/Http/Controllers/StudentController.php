<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $students = Student::query();

        if ($request->has("name")) {
            $students = $students->where("name", "like", "%" . $request->query("name") . "%");
        }

        return response()->json($students->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $student = Student::create($request->all());

        return ["message" => "Student created", "student" => $student];
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Student $student)
    {
        //
        $student->update($request->all());

        return ["message" => "Student updated", "student" => $student];
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Student $student)
    {
        //
        $student->delete();

        return ["message" => "Student deleted"];
    }
}
