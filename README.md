# OdooPharmacyPOS_Development
A specialized Point of Sale (POS) module built on Odoo 17 (Community Edition) designed to handle the unique requirements of a pharmacy environment. This project demonstrates advanced Odoo development techniques, including Backend ORM modeling, XML inheritance, and Frontend JavaScript (OWL) customization.

# Key Features
* Prescription Management: Custom POS interface logic to record prescribing doctor information directly on orders and printed receipts.
* Automated Expiry Warnings: Real-time JavaScript alerts triggered during the sale process for lot-tracked medications to ensure patient safety.
* Manager Security Protocols: Implementation of restricted item categories requiring a Manager PIN for "Behind-the-Counter" medications.
* Full-Stack Integration: Seamless data synchronization between the OWL-based frontend and the PostgreSQL backend for long-term clinical record keeping.

# Tech Stack
* Backend: Python 3.12, Odoo 17 ORM, PostgreSQL
* Frontend: JavaScript (OWL Framework), XML (QWeb)
* DevOps: Docker, Git
