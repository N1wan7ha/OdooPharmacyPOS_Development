/** @odoo-module */
import { Order } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";

patch(Order.prototype, {
    setup() {
        super.setup(...arguments);
        this.doctorName = this.doctorName || "";
    },
    set_doctor_name(name) {
        this.doctorName = name;
    },
    get_doctor_name() {
        return this.doctorName;
    },
    export_for_printing() {
        const result = super.export_for_printing(...arguments);
        result.doctor_name = this.get_doctor_name();
        return result;
    },
    // NEW: Package the data to send to the Python server!
    export_as_JSON() {
        const json = super.export_as_JSON(...arguments);
        json.doctor_name = this.get_doctor_name();
        return json;
    }
});
