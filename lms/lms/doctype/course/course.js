frappe.ui.form.on("Course", {
    refresh(frm) {
        if (frm.is_new()) {
            return;
        }

        frm.add_custom_button(__("Enroll Student"), () => {
            const dialog = new frappe.ui.Dialog({
                title: __("Enroll Student"),
                fields: [
                    {
                        label: __("Student"),
                        fieldname: "student",
                        fieldtype: "Link",
                        options: "User",
                        reqd: 1,
                    },
                ],
                primary_action_label: __("Enroll"),
                primary_action(values) {
                    frappe.call({
                        method: "lms.api.create_student_enrollment",
                        args: {
                            course: frm.doc.name,
                            student: values.student,
                        },
                        freeze: true,
                        freeze_message: __("Creating Student Enrollment..."),
                        callback(r) {
                            if (r.message) {
                                frappe.msgprint({
                                    title: __("Success"),
                                    message: r.message.message,
                                    indicator: "green",
                                });
                                dialog.hide();
                            }
                        },
                    });
                },
            });

            dialog.show();
        });
    },
});
