/** @odoo-module */
import { Order } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";
import { NumberPopup } from "@point_of_sale/app/utils/input_popups/number_popup";

patch(Order.prototype, {
    async add_product(product, options) {
        
        // Check if the item is restricted FIRST
        if (product.is_restricted) {
            // Ask for the Manager PIN
            const { confirmed, payload: pin } = await this.env.services.popup.add(NumberPopup, {
                title: "Manager Approval Required",
                startingValue: "",
                isPassword: true,
            });

            // If they cancel or type the wrong PIN (let's use 1234), block the sale!
            if (!confirmed || pin !== "1234") {
                alert("Access Denied! Incorrect PIN.");
                return; // This stops the product from being added
            }
        }
        
        // If it is NOT restricted, or they got the PIN right, continue normally!
        return super.add_product(...arguments);
    }
});
