from odoo import models, fields

class PosOrder(models.Model):
    _inherit = 'pos.order'

    doctor_name = fields.Char(string="Prescribing Doctor")
