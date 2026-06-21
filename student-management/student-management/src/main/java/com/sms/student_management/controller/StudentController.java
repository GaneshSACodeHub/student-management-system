package com.sms.student_management.controller;

import com.sms.student_management.dto.request.StudentRequestDTO;
import com.sms.student_management.dto.response.StudentResponseDTO;
import com.sms.student_management.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller exposing all Student endpoints under /api/students.
 *
 * Responsibilities are limited to: receiving HTTP requests, validating
 * input (@Valid), delegating to StudentService, and wrapping results in
 * ResponseEntity with the correct HTTP status. No business logic lives here.
 */
@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    /**
     * POST /api/students
     * Adds a new student.
     */
    @PostMapping
    public ResponseEntity<StudentResponseDTO> createStudent(
            @Valid @RequestBody StudentRequestDTO requestDTO) {

        StudentResponseDTO createdStudent = studentService.createStudent(requestDTO);
        return new ResponseEntity<>(createdStudent, HttpStatus.CREATED);
    }

    /**
     * GET /api/students
     * Returns all students.
     */
    @GetMapping
    public ResponseEntity<List<StudentResponseDTO>> getAllStudents() {
        List<StudentResponseDTO> students = studentService.getAllStudents();
        return new ResponseEntity<>(students, HttpStatus.OK);
    }

    /**
     * GET /api/students/{id}
     * Returns a single student by id.
     */
    @GetMapping("/{id}")
    public ResponseEntity<StudentResponseDTO> getStudentById(@PathVariable Long id) {
        StudentResponseDTO student = studentService.getStudentById(id);
        return new ResponseEntity<>(student, HttpStatus.OK);
    }

    /**
     * PUT /api/students/{id}
     * Updates an existing student.
     */
    @PutMapping("/{id}")
    public ResponseEntity<StudentResponseDTO> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody StudentRequestDTO requestDTO) {

        StudentResponseDTO updatedStudent = studentService.updateStudent(id, requestDTO);
        return new ResponseEntity<>(updatedStudent, HttpStatus.OK);
    }

    /**
     * DELETE /api/students/{id}
     * Deletes a student by id.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    /**
     * GET /api/students/search?keyword=
     * Searches students by full name or roll number (case-insensitive, partial match).
     */
    @GetMapping("/search")
    public ResponseEntity<List<StudentResponseDTO>> searchStudents(
            @RequestParam String keyword) {

        List<StudentResponseDTO> results = studentService.searchStudents(keyword);
        return new ResponseEntity<>(results, HttpStatus.OK);
    }

}