from odoo import models, fields

class PharmacyMedication(models.Model):
    # This is the secret ID Odoo uses to find this table in the database
    _name = 'pharmacy.medication' 
    _description = 'Pharmacy Medication'

    # These are the columns in our database table!
    name = fields.Char(string='Medicine Name', required=True)
    price = fields.Float(string='Price')
    is_prescription_required = fields.Boolean(string='Requires Prescription', default=False)
    expiry_date = fields.Date(string='Expiry Date')
