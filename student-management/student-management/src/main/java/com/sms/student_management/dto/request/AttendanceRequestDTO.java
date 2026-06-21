package com.sms.student_management.dto.request;

import com.sms.student_management.entity.enums.AttendanceStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * Request DTO used to mark attendance for a student (POST /api/attendance).
 *
 * Accepts only "studentId" (not the full Student object) - the Service layer
 * is responsible for resolving this id into a managed Student entity
 * (fetched via StudentRepository) before building the Attendance entity.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceRequestDTO {

    @NotNull(message = "Student id is required")
    private Long studentId;

    @NotNull(message = "Date is required")
    @PastOrPresent(message = "Date cannot be in the future")
    private LocalDate date;

    @NotNull(message = "Status is required")
    private AttendanceStatus status;

}