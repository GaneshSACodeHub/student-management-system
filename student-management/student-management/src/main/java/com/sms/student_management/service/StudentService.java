package com.sms.student_management.service;

import com.sms.student_management.dto.request.StudentRequestDTO;
import com.sms.student_management.dto.response.StudentResponseDTO;
import com.sms.student_management.entity.Student;
import com.sms.student_management.entity.enums.Grade;
import com.sms.student_management.exception.DuplicateResourceException;
import com.sms.student_management.exception.ResourceNotFoundException;
import com.sms.student_management.repository.StudentRepository;
import com.sms.student_management.util.GradeCalculator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service layer for Student business logic.
 *
 * Responsible for:
 *  - Mapping between StudentRequestDTO / Student entity / StudentResponseDTO
 *  - Enforcing rollNumber/email uniqueness before save
 *  - Calculating averageMarks and grade via GradeCalculator on every
 *    Create and Update (clients can never set these directly, since
 *    StudentRequestDTO has no such fields)
 *  - Throwing ResourceNotFoundException / DuplicateResourceException as
 *    appropriate, leaving HTTP-status translation to GlobalExceptionHandler
 */
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    /**
     * Creates a new student.
     * - Validates rollNumber/email are not already in use
     * - Calculates averageMarks and grade fresh from the submitted marks
     */
    public StudentResponseDTO createStudent(StudentRequestDTO requestDTO) {

        if (studentRepository.existsByRollNumber(requestDTO.getRollNumber())) {
            throw new DuplicateResourceException(
                    "Student already exists with roll number: " + requestDTO.getRollNumber());
        }

        if (studentRepository.existsByEmail(requestDTO.getEmail())) {
            throw new DuplicateResourceException(
                    "Student already exists with email: " + requestDTO.getEmail());
        }

        Double averageMarks = GradeCalculator.calculateAverage(
                requestDTO.getMarks1(), requestDTO.getMarks2(), requestDTO.getMarks3(),
                requestDTO.getMarks4(), requestDTO.getMarks5());
        Grade grade = GradeCalculator.calculateGrade(averageMarks);

        Student student = Student.builder()
                .fullName(requestDTO.getFullName())
                .rollNumber(requestDTO.getRollNumber())
                .email(requestDTO.getEmail())
                .phoneNumber(requestDTO.getPhoneNumber())
                .dateOfBirth(requestDTO.getDateOfBirth())
                .department(requestDTO.getDepartment())
                .marks1(requestDTO.getMarks1())
                .marks2(requestDTO.getMarks2())
                .marks3(requestDTO.getMarks3())
                .marks4(requestDTO.getMarks4())
                .marks5(requestDTO.getMarks5())
                .averageMarks(averageMarks)
                .grade(grade)
                .build();

        Student savedStudent = studentRepository.save(student);

        return mapToResponseDTO(savedStudent);
    }

    /**
     * Returns all students.
     */
    public List<StudentResponseDTO> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map(this::mapToResponseDTO)
                .toList();
    }

    /**
     * Returns a single student by id, or throws ResourceNotFoundException.
     */
    public StudentResponseDTO getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        return mapToResponseDTO(student);
    }

    /**
     * Updates an existing student.
     * - Validates rollNumber/email are not already in use by a DIFFERENT student
     * - Recalculates averageMarks and grade fresh from the updated marks
     *   (never trusts previously stored values)
     */
    public StudentResponseDTO updateStudent(Long id, StudentRequestDTO requestDTO) {

        Student existingStudent = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        if (studentRepository.existsByRollNumberAndIdNot(requestDTO.getRollNumber(), id)) {
            throw new DuplicateResourceException(
                    "Another student already exists with roll number: " + requestDTO.getRollNumber());
        }

        if (studentRepository.existsByEmailAndIdNot(requestDTO.getEmail(), id)) {
            throw new DuplicateResourceException(
                    "Another student already exists with email: " + requestDTO.getEmail());
        }

        Double averageMarks = GradeCalculator.calculateAverage(
                requestDTO.getMarks1(), requestDTO.getMarks2(), requestDTO.getMarks3(),
                requestDTO.getMarks4(), requestDTO.getMarks5());
        Grade grade = GradeCalculator.calculateGrade(averageMarks);

        existingStudent.setFullName(requestDTO.getFullName());
        existingStudent.setRollNumber(requestDTO.getRollNumber());
        existingStudent.setEmail(requestDTO.getEmail());
        existingStudent.setPhoneNumber(requestDTO.getPhoneNumber());
        existingStudent.setDateOfBirth(requestDTO.getDateOfBirth());
        existingStudent.setDepartment(requestDTO.getDepartment());
        existingStudent.setMarks1(requestDTO.getMarks1());
        existingStudent.setMarks2(requestDTO.getMarks2());
        existingStudent.setMarks3(requestDTO.getMarks3());
        existingStudent.setMarks4(requestDTO.getMarks4());
        existingStudent.setMarks5(requestDTO.getMarks5());
        existingStudent.setAverageMarks(averageMarks);
        existingStudent.setGrade(grade);

        Student updatedStudent = studentRepository.save(existingStudent);

        return mapToResponseDTO(updatedStudent);
    }

    /**
     * Deletes a student by id, or throws ResourceNotFoundException if not found.
     */
    public void deleteStudent(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        studentRepository.delete(student);
    }

    /**
     * Searches students by full name or roll number (case-insensitive, partial match).
     */
    public List<StudentResponseDTO> searchStudents(String keyword) {
        return studentRepository.searchByNameOrRollNumber(keyword)
                .stream()
                .map(this::mapToResponseDTO)
                .toList();
    }

    /**
     * Maps a Student entity to its outbound StudentResponseDTO representation.
     */
    private StudentResponseDTO mapToResponseDTO(Student student) {
        return StudentResponseDTO.builder()
                .id(student.getId())
                .fullName(student.getFullName())
                .rollNumber(student.getRollNumber())
                .email(student.getEmail())
                .phoneNumber(student.getPhoneNumber())
                .dateOfBirth(student.getDateOfBirth())
                .department(student.getDepartment())
                .marks1(student.getMarks1())
                .marks2(student.getMarks2())
                .marks3(student.getMarks3())
                .marks4(student.getMarks4())
                .marks5(student.getMarks5())
                .averageMarks(student.getAverageMarks())
                .grade(student.getGrade())
                .createdAt(student.getCreatedAt())
                .updatedAt(student.getUpdatedAt())
                .build();
    }

}