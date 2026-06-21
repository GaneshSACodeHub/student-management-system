package com.sms.student_management.util;

import com.sms.student_management.entity.enums.Grade;

/**
 * Utility class containing the core business rules for computing a
 * student's averageMarks and grade.
 *
 * Used exclusively by StudentService on Create and Update - these
 * calculations are never performed in the Controller layer, and the
 * results (averageMarks, grade) are never accepted as client input.
 *
 * Grading scale:
 *  A = averageMarks >= 90
 *  B = averageMarks 75 - 89.99
 *  C = averageMarks 60 - 74.99
 *  D = averageMarks < 60
 */
public final class GradeCalculator {

    private static final double GRADE_A_THRESHOLD = 90.0;
    private static final double GRADE_B_THRESHOLD = 75.0;
    private static final double GRADE_C_THRESHOLD = 60.0;

    // Private constructor - this is a static utility class, never instantiated.
    private GradeCalculator() {
    }

    /**
     * Calculates the average of the five subject marks.
     * Division uses 5.0 (not 5) to guarantee floating-point division,
     * even though each input mark is an Integer.
     */
    public static Double calculateAverage(Integer marks1, Integer marks2, Integer marks3,
                                          Integer marks4, Integer marks5) {
        int total = marks1 + marks2 + marks3 + marks4 + marks5;
        return total / 5.0;
    }

    /**
     * Derives the letter Grade from a calculated averageMarks value.
     */
    public static Grade calculateGrade(Double averageMarks) {
        if (averageMarks >= GRADE_A_THRESHOLD) {
            return Grade.A;
        } else if (averageMarks >= GRADE_B_THRESHOLD) {
            return Grade.B;
        } else if (averageMarks >= GRADE_C_THRESHOLD) {
            return Grade.C;
        } else {
            return Grade.D;
        }
    }

}