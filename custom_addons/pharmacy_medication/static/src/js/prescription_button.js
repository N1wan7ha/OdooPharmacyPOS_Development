/** @odoo-module */
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { TextInputPopup } from "@point_of_sale/app/utils/input_popups/text_input_popup";

patch(ProductScreen.prototype, {
    setup() {
        super.setup(...arguments);
        this.popup = useService("popup"); 
    },
    
    async onClickPrescription() {
        const { confirmed, payload: doctorName } = await this.popup.add(TextInputPopup, {
            title: "Enter Doctor's Name for Prescription",
            startingValue: "",
        });

        if (confirmed) {
            // Get the current active order from the POS and save the name!
            const currentOrder = this.env.services.pos.get_order();
            currentOrder.set_doctor_name(doctorName);
        }
    }
});
