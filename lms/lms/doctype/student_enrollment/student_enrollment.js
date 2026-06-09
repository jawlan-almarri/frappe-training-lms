frappe.ui.form.on("Student Enrollment", {
    refresh(frm) {
        update_course_capacity(frm);
    },

    course(frm) {
        update_course_capacity(frm);
    },

    validate(frm) {
        if (frm.doc.course && frm.doc.remaining_seats <= 0 && frm.is_new()) {
            frappe.validated = false;
            frappe.throw(__("This course is full. No remaining seats are available."));
        }
    },
});


function update_course_capacity(frm) {
    if (!frm.doc.course) {
        frm.set_value("maximum_students", 0);
        frm.set_value("enrolled_students", 0);
        frm.set_value("remaining_seats", 0);
        return;
    }

    frappe.call({
        method: "lms.api.get_course_stats",
        args: {
            course: frm.doc.course,
        },
        callback(r) {
            if (!r.message) {
                return;
            }

            frm.set_value("maximum_students", r.message.maximum_students);
            frm.set_value("enrolled_students", r.message.enrolled_students);
            frm.set_value("remaining_seats", r.message.remaining_seats);

            frm.dashboard.clear_comment();

            if (r.message.remaining_seats <= 0 && frm.is_new()) {
                frm.dashboard.add_comment(
                    __("This course is full. No remaining seats are available."),
                    "red"
                );
            } else {
                frm.dashboard.add_comment(
                    __("Remaining seats: {0}", [r.message.remaining_seats]),
                    "green"
                );
            }
        },
    });
}
