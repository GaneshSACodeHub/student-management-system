package com.sms.student_management.exception;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Standardized error payload returned by GlobalExceptionHandler for every
 * error case (validation failures, not-found errors, conflicts, and
 * unexpected server errors).
 *
 * Keeping a single consistent error shape across the entire API makes
 * frontend error-handling simple and predictable.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ErrorResponse {

    private LocalDateTime timestamp;

    private int status;

    private String error;

    private String message;

    private String path;

    /**
     * Populated only for validation errors (400) - one entry per invalid
     * field, e.g. "marks1 must be >= 0". Null/omitted for all other error
     * types.
     */
    private List<String> details;

}