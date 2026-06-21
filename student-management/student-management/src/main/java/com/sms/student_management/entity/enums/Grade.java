package com.sms.student_management.entity.enums;

/**
 * Represents the grade assigned to a student, derived automatically
 * from averageMarks in the Service layer.

 * Grading scale:
 *  A = averageMarks >= 90
 *  B = averageMarks 75 - 89.99
 *  C = averageMarks 60 - 74.99
 *  D = averageMarks < 60
 */
public enum Grade {
    A,
    B,
    C,
    D
}