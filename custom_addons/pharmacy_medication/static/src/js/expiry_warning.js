/** @odoo-module */
import { Order } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";
import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";

patch(Order.prototype, {
    async add_product(product, options) {
        // X-RAY VISION: Print exactly what Odoo sees when you click!
        // console.log("🎯 PRODUCT CLICKED:", product.display_name);
        // console.log("🎯 TRACKING STATUS:", product.tracking);

        const result = await super.add_product(...arguments);
        
        if (product.tracking === 'lot' || product.tracking === 'serial') {
            try {
                this.env.services.popup.add(ErrorPopup, {
                    title: "Expiry Warning!",
                    body: "This medicine is tracked by batches! Please check the physical bottle.",
                });
            } catch (error) {
                alert("Expiry Warning! Please check the expiration date.");
            }
        }
        
        return result;
    }
});
