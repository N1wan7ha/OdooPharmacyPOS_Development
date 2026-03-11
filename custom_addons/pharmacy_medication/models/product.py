from odoo import models, fields

class ProductTemplate(models.Model):
    _inherit = 'product.template'
    
    is_restricted = fields.Boolean(string="Restricted (Needs Manager PIN)", default=False)
