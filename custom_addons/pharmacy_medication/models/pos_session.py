from odoo import models

class PosSession(models.Model):
    _inherit = 'pos.session'

    def _loader_params_product_product(self):
        result = super()._loader_params_product_product()
        result['search_params']['fields'].append('use_expiration_date')
        result['search_params']['fields'].append('is_restricted') # NEW LINE!
        return result
