{
    'name': 'Pharmacy Medication',
    'version': '1.0',
    'summary': 'Track medicines in our pharmacy',
    'category': 'Inventory',
    'author': 'Niwantha',
    'depends': ['base','point_of_sale'],
    'data': [
        'security/ir.model.access.csv',
        'views/medication_view.xml',
	'views/pos_order_view.xml',
	'views/product_view.xml', 
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            'pharmacy_medication/static/src/xml/prescription_button.xml',
            'pharmacy_medication/static/src/js/prescription_button.js',
	    'pharmacy_medication/static/src/js/models.js',
            'pharmacy_medication/static/src/xml/receipt.xml',
	    'pharmacy_medication/static/src/js/expiry_warning.js',
	    'pharmacy_medication/static/src/js/restricted_item.js',
        ],
    },
    'installable': True,
    'application': True,
}
