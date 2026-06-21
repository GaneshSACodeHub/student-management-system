package com.sms.student_management.dto.response;

import com.sms.student_management.entity.enums.AttendanceStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Response DTO returned to the client for Attendance data.
 *
 * Deliberately flattens the related Student into "studentId" and
 * "studentName" rather than nesting the full Student/StudentResponseDTO
 * object - keeps the payload lightweight, avoids redundant duplication of
 * marks/grade/averageMarks data on every attendance row, and avoids any
 * lazy-loading/serialization issues with the @ManyToOne relationship.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceResponseDTO {

    private Long id;

    private Long studentId;

    private String studentName;

    private LocalDate date;

    private AttendanceStatus status;

    private LocalDateTime createdAt;

}