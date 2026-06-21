package com.sms.student_management.exception;

/**
 * Thrown when a requested resource (Student, Attendance, etc.) cannot be
 * found by its identifier.
 *
 * Caught globally by GlobalExceptionHandler and translated into a
 * 404 Not Found response.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }

}