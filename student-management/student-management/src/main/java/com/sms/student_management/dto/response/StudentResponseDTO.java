package com.sms.student_management.dto.response;

import com.sms.student_management.entity.enums.Grade;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Response DTO returned to the client for Student data.
 *
 * Includes everything from the request DTO plus server-generated/derived
 * fields: id, averageMarks, grade, createdAt, updatedAt - so the frontend
 * can display the calculated grade and average immediately after Create/Update.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentResponseDTO {

    private Long id;

    private String fullName;

    private String rollNumber;

    private String email;

    private String phoneNumber;

    private LocalDate dateOfBirth;

    private String department;

    private Integer marks1;

    private Integer marks2;

    private Integer marks3;

    private Integer marks4;

    private Integer marks5;

    private Double averageMarks;

    private Grade grade;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}