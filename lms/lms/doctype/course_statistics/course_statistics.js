frappe.ui.form.on("Course Statistics", {
    refresh(frm) {
        frm.disable_save();

        if (frm.doc.course) {
            load_course_statistics(frm);
        }
    },

    course(frm) {
        load_course_statistics(frm);
    },
});


function load_course_statistics(frm) {
    if (!frm.doc.course) {
        clear_course_statistics(frm);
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
            frm.set_value("number_of_lessons", r.message.number_of_lessons);
            frm.set_value("duration", r.message.duration);

            frm.disable_save();
        },
    });
}


function clear_course_statistics(frm) {
    frm.set_value("maximum_students", 0);
    frm.set_value("enrolled_students", 0);
    frm.set_value("remaining_seats", 0);
    frm.set_value("number_of_lessons", 0);
    frm.set_value("duration", 0);

    frm.disable_save();
}
