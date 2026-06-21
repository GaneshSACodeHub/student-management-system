package com.sms.student_management.service;

import com.sms.student_management.dto.request.AttendanceRequestDTO;
import com.sms.student_management.dto.response.AttendanceResponseDTO;
import com.sms.student_management.entity.Attendance;
import com.sms.student_management.entity.Student;
import com.sms.student_management.entity.enums.AttendanceStatus;
import com.sms.student_management.exception.ResourceNotFoundException;
import com.sms.student_management.repository.AttendanceRepository;
import com.sms.student_management.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service layer for Attendance business logic.
 *
 * Responsible for:
 *  - Resolving studentId (from AttendanceRequestDTO) into a managed Student
 *    entity before building an Attendance record, since Attendance.student
 *    is a @ManyToOne relationship, not a plain id field
 *  - Fetching attendance history for a student, ordered by date
 *  - Calculating attendance percentage (present days / total days)
 *  - Mapping between Attendance entity and AttendanceResponseDTO
 */
@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private StudentRepository studentRepository;

    /**
     * Marks attendance for a student.
     * - Resolves studentId into a managed Student entity (404 if not found)
     * - Builds and saves the Attendance record
     */
    public AttendanceResponseDTO markAttendance(AttendanceRequestDTO requestDTO) {

        Student student = studentRepository.findById(requestDTO.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with id: " + requestDTO.getStudentId()));

        Attendance attendance = Attendance.builder()
                .student(student)
                .date(requestDTO.getDate())
                .status(requestDTO.getStatus())
                .build();

        Attendance savedAttendance = attendanceRepository.save(attendance);

        return mapToResponseDTO(savedAttendance);
    }

    /**
     * Returns the full attendance history for a student, most recent first.
     * Validates the student exists before querying attendance records.
     */
    public List<AttendanceResponseDTO> getAttendanceByStudent(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student not found with id: " + studentId);
        }

        return attendanceRepository.findByStudent_IdOrderByDateDesc(studentId)
                .stream()
                .map(this::mapToResponseDTO)
                .toList();
    }

    /**
     * Calculates the attendance percentage for a student:
     *   (number of PRESENT records / total records) * 100
     * Returns 0.0 if the student has no attendance records yet, to avoid
     * division by zero.
     */
    public Double getAttendancePercentage(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student not found with id: " + studentId);
        }

        long totalDays = attendanceRepository.countByStudent_Id(studentId);

        if (totalDays == 0) {
            return 0.0;
        }

        long presentDays = attendanceRepository.countByStudent_IdAndStatus(
                studentId, AttendanceStatus.PRESENT);

        return (presentDays * 100.0) / totalDays;
    }

    /**
     * Deletes an attendance record by id, or throws ResourceNotFoundException
     * if not found.
     */
    public void deleteAttendance(Long id) {
        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Attendance record not found with id: " + id));

        attendanceRepository.delete(attendance);
    }

    /**
     * Maps an Attendance entity to its outbound AttendanceResponseDTO
     * representation, flattening the related Student into studentId/studentName.
     */
    private AttendanceResponseDTO mapToResponseDTO(Attendance attendance) {
        return AttendanceResponseDTO.builder()
                .id(attendance.getId())
                .studentId(attendance.getStudent().getId())
                .studentName(attendance.getStudent().getFullName())
                .date(attendance.getDate())
                .status(attendance.getStatus())
                .createdAt(attendance.getCreatedAt())
                .build();
    }

}