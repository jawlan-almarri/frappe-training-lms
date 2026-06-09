import frappe
from frappe import _
from frappe.model.document import Document


class Course(Document):
    def validate(self):
        self.validate_maximum_students()
        self.apply_default_lesson_duration()

    def validate_maximum_students(self):
        if not self.maximum_students or self.maximum_students <= 0:
            frappe.throw(_("Maximum Students must be greater than zero."))

    def apply_default_lesson_duration(self):
        default_duration = frappe.db.get_single_value(
            "LMS Settings",
            "default_course_duration"
        )

        if not default_duration:
            return

        for lesson in self.get("course_lessons") or []:
            if not lesson.duration:
                lesson.duration = default_duration
