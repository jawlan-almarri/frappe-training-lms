import frappe
from frappe import _
from frappe.utils import cint


@frappe.whitelist()
def get_course_stats(course):
    if not course:
        frappe.throw(_("Course is required."))

    maximum_students = cint(
        frappe.db.get_value("Course", course, "maximum_students") or 0
    )

    enrolled_students = frappe.db.count(
        "Student Enrollment",
        {
            "course": course,
        }
    )

    remaining_seats = max(maximum_students - enrolled_students, 0)

    course_doc = frappe.get_doc("Course", course)
    lessons = course_doc.get("course_lessons") or []

    number_of_lessons = len(lessons)
    duration = sum(cint(lesson.duration or 0) for lesson in lessons)

    return {
        "maximum_students": maximum_students,
        "enrolled_students": enrolled_students,
        "remaining_seats": remaining_seats,
        "number_of_lessons": number_of_lessons,
        "duration": duration,
    }


@frappe.whitelist()
def create_student_enrollment(course, student):
    if not course:
        frappe.throw(_("Course is required."))

    if not student:
        frappe.throw(_("Student is required."))

    enrollment = frappe.get_doc({
        "doctype": "Student Enrollment",
        "course": course,
        "student": student,
    })

    enrollment.insert()

    return {
        "name": enrollment.name,
        "message": _("Student Enrollment created successfully.")
    }
