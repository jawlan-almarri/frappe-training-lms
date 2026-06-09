import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import today


class StudentEnrollment(Document):
    def before_insert(self):
        self.enrollment_date = today()

    def validate(self):
        self.validate_course_capacity()
        self.validate_self_enrollment()

    def validate_course_capacity(self):
        if not self.course:
            return

        maximum_students = frappe.db.get_value(
            "Course",
            self.course,
            "maximum_students"
        )

        if not maximum_students:
            return

        current_enrollments = frappe.db.count(
            "Student Enrollment",
            {
                "course": self.course,
                "name": ["!=", self.name],
            }
        )

        if current_enrollments >= maximum_students:
            frappe.throw(
                _("This course has reached the maximum number of students.")
            )

    def validate_self_enrollment(self):
        allow_self_enrollment = frappe.db.get_single_value(
            "LMS Settings",
            "allow_self_enrollment"
        )

        if allow_self_enrollment:
            return

        if self.student == frappe.session.user:
            frappe.throw(
                _("Self enrollment is currently disabled. Please ask an administrator to enroll you.")
            )
