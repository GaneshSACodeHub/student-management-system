package com.sms.student_management.dto.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * Request DTO used for both Create (POST) and Update (PUT) Student operations.
 *
 * Deliberately excludes "averageMarks" and "grade" - these are derived values
 * calculated exclusively by StudentService and must never be set by the client.
 * Since these fields don't exist in this DTO, there is no possible way for a
 * client to pass them in, even maliciously.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentRequestDTO {

    @NotBlank(message = "Full name is required")
    @Size(max = 100, message = "Full name must not exceed 100 characters")
    private String fullName;

    @NotBlank(message = "Roll number is required")
    @Size(max = 50, message = "Roll number must not exceed 50 characters")
    private String rollNumber;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be a valid email address")
    private String email;

    @Pattern(regexp = "^$|^[0-9+\\-\\s]{7,15}$", message = "Phone number must be a valid format")
    private String phoneNumber;

    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    @NotBlank(message = "Department is required")
    private String department;

    @NotNull(message = "marks1 is required")
    @Min(value = 0, message = "marks1 must be >= 0")
    @Max(value = 100, message = "marks1 must be <= 100")
    private Integer marks1;

    @NotNull(message = "marks2 is required")
    @Min(value = 0, message = "marks2 must be >= 0")
    @Max(value = 100, message = "marks2 must be <= 100")
    private Integer marks2;

    @NotNull(message = "marks3 is required")
    @Min(value = 0, message = "marks3 must be >= 0")
    @Max(value = 100, message = "marks3 must be <= 100")
    private Integer marks3;

    @NotNull(message = "marks4 is required")
    @Min(value = 0, message = "marks4 must be >= 0")
    @Max(value = 100, message = "marks4 must be <= 100")
    private Integer marks4;

    @NotNull(message = "marks5 is required")
    @Min(value = 0, message = "marks5 must be >= 0")
    @Max(value = 100, message = "marks5 must be <= 100")
    private Integer marks5;

}