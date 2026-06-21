package com.sms.student_management.controller;

import com.sms.student_management.dto.request.AttendanceRequestDTO;
import com.sms.student_management.dto.response.AttendanceResponseDTO;
import com.sms.student_management.service.AttendanceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller exposing all Attendance endpoints under /api/attendance.
 *
 * Responsibilities are limited to: receiving HTTP requests, validating
 * input (@Valid), delegating to AttendanceService, and wrapping results in
 * ResponseEntity with the correct HTTP status. No business logic lives here.
 */
@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    /**
     * POST /api/attendance
     * Marks attendance for a student.
     */
    @PostMapping
    public ResponseEntity<AttendanceResponseDTO> markAttendance(
            @Valid @RequestBody AttendanceRequestDTO requestDTO) {

        AttendanceResponseDTO createdAttendance = attendanceService.markAttendance(requestDTO);
        return new ResponseEntity<>(createdAttendance, HttpStatus.CREATED);
    }

    /**
     * GET /api/attendance/student/{studentId}
     * Returns the full attendance history for a student, most recent first.
     */
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<AttendanceResponseDTO>> getAttendanceByStudent(
            @PathVariable Long studentId) {

        List<AttendanceResponseDTO> history = attendanceService.getAttendanceByStudent(studentId);
        return new ResponseEntity<>(history, HttpStatus.OK);
    }

    /**
     * GET /api/attendance/student/{studentId}/percentage
     * Returns the attendance percentage for a student.
     */
    @GetMapping("/student/{studentId}/percentage")
    public ResponseEntity<Double> getAttendancePercentage(@PathVariable Long studentId) {

        Double percentage = attendanceService.getAttendancePercentage(studentId);
        return new ResponseEntity<>(percentage, HttpStatus.OK);
    }

    /**
     * DELETE /api/attendance/{id}
     * Deletes an attendance record by id.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAttendance(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

}