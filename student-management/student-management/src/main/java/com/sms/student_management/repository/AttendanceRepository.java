package com.sms.student_management.repository;

import com.sms.student_management.entity.Attendance;
import com.sms.student_management.entity.enums.AttendanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Spring Data JPA repository for Attendance.
 *
 * Extending JpaRepository<Attendance, Long> automatically provides save(),
 * findById(), findAll(), deleteById(), and more - no implementation code
 * needed.
 *
 * Query methods below traverse the @ManyToOne "student" relationship using
 * Spring Data JPA's nested property naming convention (student.id is
 * referenced as "Student_Id" / "StudentId" in method names).
 */
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    /**
     * Fetches the full attendance history for a given student, ordered by
     * date descending (most recent first).
     * Backs GET /api/attendance/student/{studentId}
     */
    List<Attendance> findByStudent_IdOrderByDateDesc(Long studentId);

    /**
     * Total number of attendance records logged for a student - used as the
     * denominator when calculating attendance percentage.
     */
    long countByStudent_Id(Long studentId);

    /**
     * Number of attendance records for a student matching a specific status
     * (e.g., PRESENT) - used as the numerator when calculating attendance
     * percentage.
     */
    long countByStudent_IdAndStatus(Long studentId, AttendanceStatus status);

}