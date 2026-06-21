package com.sms.student_management.exception;

/**
 * Thrown when attempting to create or update a resource using a value that
 * must be unique (e.g., Student.rollNumber, Student.email) but already
 * exists for another record.
 *
 * Caught globally by GlobalExceptionHandler and translated into a
 * 409 Conflict response.
 */
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }

}