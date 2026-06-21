package com.sms.student_management.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Generic, standardized wrapper for API responses.
 *
 * Used for endpoints where a simple success/failure confirmation is needed
 * (e.g., Delete operations, CSV export confirmation) or to wrap any payload
 * with consistent metadata (success flag, message, timestamp).
 *
 * Generic type T allows this to wrap any payload type:
 *   ApiResponse<StudentResponseDTO>, ApiResponse<List<StudentResponseDTO>>,
 *   ApiResponse<Void> (for responses with no data, e.g., after a delete), etc.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApiResponse<T> {

    private boolean success;

    private String message;

    private T data;

    @Builder.Default
    private LocalDateTime timestamp = LocalDateTime.now();

}