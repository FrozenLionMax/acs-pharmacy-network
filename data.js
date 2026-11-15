/**
 * ACS (Akhil Consultancy Services) - Core Pharmacy & Medicine Dataset
 * Uttar Pradesh Pharmacy Network Registry
 */

const INITIAL_STORES_DATA = [
  {
    "id": "store-up-001",
    "subdomain": "deoria-drug",
    "slug": "deoria-drug-house",
    "slugAliases": [
      "deoria-drug-house",
      "deoria-drug",
      "akhil-deoria"
    ],
    "name": "Deoria Drug House",
    "district": "Deoria",
    "city": "Deoria",
    "address": "Subhash Chowk, Station Road, Deoria, Uttar Pradesh - 274001",
    "mapsUrl": "https://maps.app.goo.gl/CKJeaQEBoWBaTEPX7",
    "phone": "+91 94152 83910",
    "whatsapp": "+919415283910",
    "email": "akhil@acs.com",
    "ownerName": "Akhileshwar Tripathi",
    "license20": "UP/DEO/2022/20/1908",
    "license21": "UP/DEO/2022/21/1909",
    "gstin": "09AABFD3912K1Z9",
    "establishedYear": "1998",
    "operatingHours": "08:00 AM - 10:30 PM (Emergency 24x7)",
    "is24x7": true,
    "status": "Verified",
    "photoUrl": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
    "galleryPhotos": [
      {
        "id": "gal-ddh-01",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
        "title": "Main Storefront & Dispensing Counter",
        "category": "Exterior & Front"
      },
      {
        "id": "gal-ddh-02",
        "url": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
        "title": "Ethical & Prescription Medicine Bays",
        "category": "Medicine Racks"
      },
      {
        "id": "gal-ddh-03",
        "url": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=1200&q=80",
        "title": "Cold Chain 2-8°C Biologicals & Insulin Vault",
        "category": "Cold Storage"
      },
      {
        "id": "gal-ddh-04",
        "url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80",
        "title": "Surgical Instruments & Orthopedic Care Counter",
        "category": "Surgical & Diagnostic"
      },
      {
        "id": "gal-ddh-05",
        "url": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
        "title": "Pharmacist Consultation & Digital Billing Desk",
        "category": "Consultation & Billing"
      }
    ],
    "rating": 4.9,
    "staff": [
      {
        "id": "st-deo-101",
        "name": "Akhileshwar Tripathi",
        "role": "Chief Pharmacist & Store Owner",
        "uppcRegNo": "UPPC-PH-29841",
        "qualification": "B.Pharm (KGMU / UP Tech Univ)",
        "regDate": "2015-05-18",
        "validUpto": "2030-05-17",
        "phone": "+91 94152 83910",
        "shift": "Morning & General (09:00 AM - 05:00 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      },
      {
        "id": "st-deo-102",
        "name": "Rajeshwar Pandey",
        "role": "Duty Pharmacist",
        "uppcRegNo": "UPPC-PH-48912",
        "qualification": "D.Pharm (Board of Technical Education UP)",
        "regDate": "2020-08-14",
        "validUpto": "2028-08-13",
        "phone": "+91 98394 55102",
        "shift": "Evening (04:00 PM - 10:30 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      },
      {
        "id": "st-deo-103",
        "name": "Vikas Kumar Shukla",
        "role": "Inventory & Billing Associate",
        "uppcRegNo": "N/A (Non-Technical)",
        "qualification": "B.Com",
        "regDate": "N/A",
        "validUpto": "N/A",
        "phone": "+91 87650 91823",
        "shift": "Full Day (09:00 AM - 08:00 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": false,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-ddh-001",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-9120",
        "expiryDate": "2027-08-15",
        "quantity": 120,
        "unit": "Strips (10 tabs)",
        "mrp": 223.5,
        "purchaseRate": 168,
        "freeScheme": "+1",
        "schedule": "Schedule H",
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 25
      },
      {
        "id": "med-ddh-002",
        "name": "Dolo 650 Tablet",
        "saltName": "Paracetamol 650mg",
        "manufacturer": "Micro Labs Ltd",
        "batchNo": "BAT-DOL-4811",
        "expiryDate": "2028-02-10",
        "quantity": 350,
        "unit": "Strips (15 tabs)",
        "mrp": 34,
        "purchaseRate": 23.5,
        "freeScheme": "",
        "schedule": "OTC",
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 50
      },
      {
        "id": "med-ddh-003",
        "name": "Pan-D Capsule",
        "saltName": "Pantoprazole 40mg + Domperidone 30mg",
        "manufacturer": "Alkem Laboratories",
        "batchNo": "BAT-PAN-7712",
        "expiryDate": "2027-11-20",
        "quantity": 180,
        "unit": "Strips (15 caps)",
        "mrp": 215,
        "purchaseRate": 155,
        "freeScheme": "",
        "schedule": "Schedule H",
        "rackLocation": "Rack C-02",
        "minAlertThreshold": 40
      },
      {
        "id": "med-ddh-004",
        "name": "Hifen 200 DT Tablet",
        "saltName": "Cefixime 200mg Dispersible Tablet",
        "manufacturer": "Aristo Pharmaceuticals",
        "batchNo": "BAT-HIF-1092",
        "expiryDate": "2027-10-15",
        "quantity": 100,
        "unit": "Strips (10 tabs)",
        "mrp": 110,
        "purchaseRate": 78.5,
        "freeScheme": "+1",
        "schedule": "Schedule H1",
        "rackLocation": "Rack A-02",
        "minAlertThreshold": 20
      },
      {
        "id": "med-ddh-005",
        "name": "Telma 40 Tablet",
        "saltName": "Telmisartan 40mg",
        "manufacturer": "Glenmark Pharmaceuticals",
        "batchNo": "BAT-TEL-5102",
        "expiryDate": "2027-09-15",
        "quantity": 160,
        "unit": "Strips (15 tabs)",
        "mrp": 198,
        "purchaseRate": 142,
        "freeScheme": "",
        "schedule": "Schedule H",
        "rackLocation": "Rack D-01",
        "minAlertThreshold": 30
      },
      {
        "id": "med-ddh-006",
        "name": "Azithral 500 Tablet",
        "saltName": "Azithromycin 500mg",
        "manufacturer": "Alembic Pharmaceuticals",
        "batchNo": "BAT-AZI-8821",
        "expiryDate": "2027-05-10",
        "quantity": 45,
        "unit": "Strips (5 tabs)",
        "mrp": 132,
        "purchaseRate": 98,
        "freeScheme": "",
        "schedule": "Schedule H1",
        "rackLocation": "Rack A-04",
        "minAlertThreshold": 20
      },
      {
        "id": "med-ddh-007",
        "name": "Liv.52 DS Syrup",
        "saltName": "Ayurvedic Herbal Liver Formulation",
        "manufacturer": "Himalaya Wellness",
        "batchNo": "BAT-LIV-9821",
        "expiryDate": "2027-12-01",
        "quantity": 75,
        "unit": "Bottles (200ml)",
        "mrp": 175,
        "purchaseRate": 125,
        "freeScheme": "+1",
        "schedule": "Ayush / OTC",
        "rackLocation": "Rack E-02",
        "minAlertThreshold": 15
      }
    ],
    "prescriptions": [
      {
        "id": "RX-DEO-2026-001",
        "patientName": "Ramakant Upadhyay",
        "phone": "+91 94151 77319",
        "notes": "Prescribed 15-day course of Augmentin 625 Duo and Pan-D by District Hospital Deoria.",
        "fileName": "Dr_Sharma_District_Hospital_Deoria.pdf",
        "fileData": "",
        "createdAt": "08 Oct 2026, 05:30 PM",
        "timestamp": 1791479400000,
        "status": "Pending",
        "storeId": "store-up-001"
      },
      {
        "id": "RX-DEO-2026-002",
        "patientName": "Savita Srivastava",
        "phone": "+91 98390 41189",
        "notes": "Montair-LC and Azithral 500 prescribed for acute bronchial congestion.",
        "fileName": "Rx_Deoria_Sadar.jpg",
        "fileData": "",
        "createdAt": "07 Oct 2026, 03:15 PM",
        "timestamp": 1791384900000,
        "status": "Dispensed",
        "storeId": "store-up-001"
      }
    ],
    "scheduleH1Register": [
      {
        "id": "H1-DEO-2026-001",
        "date": "08 Oct 2026, 04:30 PM",
        "patientName": "Manoj Kumar Mishra",
        "patientAge": "45",
        "docName": "Dr. K.N. Pandey, MD (Medicine)",
        "docReg": "UPMC-M-29180",
        "rxId": "RX-DEO-H1-8812",
        "medId": "med-ddh-006",
        "medName": "Azithral 500 Tablet",
        "saltName": "Azithromycin 500mg",
        "batchNo": "BAT-AZI-8821",
        "expiryDate": "2027-05-10",
        "schedule": "Schedule H1",
        "quantity": 2,
        "unit": "Strips (5 tabs)",
        "mrp": 132,
        "subtotal": 235.71,
        "tax": 28.29,
        "totalBill": 264.00,
        "pharmacistName": "Akhileshwar Tripathi",
        "pharmacistReg": "UPPC-PH-29841"
      }
    ],
    "staffDutyLog": [
      {
        "id": "DUTY-DEO-901",
        "timestamp": "08 Oct 2026, 09:00 AM",
        "staffId": "st-deo-101",
        "staffName": "Akhileshwar Tripathi",
        "uppcRegNo": "UPPC-PH-29841",
        "qualification": "B.Pharm (KGMU / UP Tech Univ)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Present On Duty (Chief Incharge)"
      },
      {
        "id": "DUTY-DEO-902",
        "timestamp": "07 Oct 2026, 04:00 PM",
        "staffId": "st-deo-102",
        "staffName": "Rajeshwar Pandey",
        "uppcRegNo": "UPPC-PH-48912",
        "qualification": "D.Pharm (Board of Technical Education UP)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Evening Shift Duty Verified"
      }
    ],
    "purchaseExpenses": [
      {
        "id": "PO-DEO-2026-101",
        "date": "06 Oct 2026, 11:30 AM",
        "vendor": "Eastern UP Pharma C&F Syndicate, Gorakhpur Depot",
        "itemsCount": 5,
        "unitsAdded": 320,
        "totalAmount": 42800,
        "status": "Stock Received in Rack"
      },
      {
        "id": "PO-DEO-2026-102",
        "date": "28 Sep 2026, 02:45 PM",
        "vendor": "Varanasi Central Drug Logistics Warehouse",
        "itemsCount": 7,
        "unitsAdded": 450,
        "totalAmount": 58200,
        "status": "Stock Received in Rack"
      }
    ],
    "revenueData": {
      "todaySales": 34800,
      "monthlyGross": 985000,
      "lastMonthGross": 940000,
      "avgGrossMarginPercent": 22.5,
      "totalOrdersThisMonth": 1420,
      "digitalSplitPercent": 65,
      "cashSplitPercent": 35,
      "gstCollectedMonthly": 118200,
      "transactions": [
        {
          "id": "BILL-DEO-8801",
          "date": "08 Oct 2026, 04:30 PM",
          "patientName": "Manoj Kumar Mishra",
          "patientAge": "45",
          "docName": "Dr. K.N. Pandey, MD",
          "docReg": "UPMC-M-29180",
          "rxId": "RX-DEO-H1-8812",
          "medId": "med-ddh-005",
          "medName": "Azithral 500 Tablet",
          "saltName": "Azithromycin 500mg",
          "batchNo": "BAT-AZI-8821",
          "expiryDate": "2027-05-10",
          "schedule": "Schedule H1",
          "quantity": 2,
          "unit": "Strips (5 tabs)",
          "mrp": 132,
          "subtotal": 264,
          "tax": 31.68,
          "totalBill": 295.68,
          "pharmacistName": "Akhileshwar Tripathi",
          "pharmacistReg": "UPPC-PH-29841"
        },
        {
          "id": "BILL-DEO-8802",
          "date": "08 Oct 2026, 02:15 PM",
          "patientName": "Anand Verma",
          "patientAge": "32",
          "docName": "Walk-In Patient",
          "docReg": "N/A",
          "rxId": "OTC-WALK-IN",
          "medId": "med-ddh-002",
          "medName": "Dolo 650 Tablet",
          "saltName": "Paracetamol 650mg",
          "batchNo": "BAT-DOL-4811",
          "expiryDate": "2028-02-10",
          "schedule": "OTC",
          "quantity": 2,
          "unit": "Strips (15 tabs)",
          "mrp": 34,
          "subtotal": 68,
          "tax": 8.16,
          "totalBill": 76.16,
          "pharmacistName": "Akhileshwar Tripathi",
          "pharmacistReg": "UPPC-PH-29841"
        }
      ],
      "monthlyHistory": [
        {
          "month": "May",
          "revenue": 840000,
          "digital": 540000,
          "cash": 300000
        },
        {
          "month": "Jun",
          "revenue": 890000,
          "digital": 580000,
          "cash": 310000
        },
        {
          "month": "Jul",
          "revenue": 920000,
          "digital": 600000,
          "cash": 320000
        },
        {
          "month": "Aug",
          "revenue": 960000,
          "digital": 630000,
          "cash": 330000
        },
        {
          "month": "Sep",
          "revenue": 940000,
          "digital": 610000,
          "cash": 330000
        },
        {
          "month": "Oct (Current)",
          "revenue": 985000,
          "digital": 640250,
          "cash": 344750
        }
      ],
      "paymentChannels": {
        "upi": 52,
        "cards": 13,
        "cash": 35
      }
    }
  },
  {
    "id": "store-up-002",
    "subdomain": "maa-vindhyavasini-medicos",
    "slug": "maa-vindhyavasini-medicos-deoria",
    "name": "Maa Vindhyavasini Medicos & Healthcare",
    "district": "Deoria",
    "city": "Deoria",
    "address": "Shop No. 4, CC Road, Raghav Nagar, Deoria, Uttar Pradesh - 274001",
    "mapsUrl": "https://maps.google.com/?q=Raghav+Nagar+Deoria+Uttar+Pradesh",
    "phone": "+91 94502 18940",
    "whatsapp": "+919450218940",
    "email": "vindhyavasini.medicos@gmail.com",
    "ownerName": "Pandit Satish Chandra Shukla",
    "license20": "UP/DEO/2021/20/2410",
    "license21": "UP/DEO/2021/21/2411",
    "gstin": "09AALPS4419M1ZZ",
    "establishedYear": "2014",
    "operatingHours": "08:30 AM - 10:30 PM",
    "is24x7": false,
    "isViewOnly": true,
    "status": "Verified",
    "photoUrl": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
    "galleryPhotos": [
      {
        "id": "gal-mvm-01",
        "url": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
        "title": "Storefront & Patient Reception Area",
        "category": "Exterior & Front"
      },
      {
        "id": "gal-mvm-02",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
        "title": "Organized Prescription Racks & Drawers",
        "category": "Medicine Racks"
      },
      {
        "id": "gal-mvm-03",
        "url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80",
        "title": "Health Supplements & Diagnostics Section",
        "category": "Healthcare & OTC"
      }
    ],
    "rating": 4.8,
    "staff": [
      {
        "id": "st-mvm-201",
        "name": "Satish Chandra Shukla",
        "role": "Chief Pharmacist & Store Owner",
        "uppcRegNo": "UPPC-PH-33108",
        "qualification": "B.Pharm (Gorakhpur Univ)",
        "regDate": "2016-07-22",
        "validUpto": "2026-07-21",
        "phone": "+91 94502 18940",
        "shift": "Day Shift (09:00 AM - 06:00 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      },
      {
        "id": "st-mvm-202",
        "name": "Abhishek Dwivedi",
        "role": "Pharmacist",
        "uppcRegNo": "UPPC-PH-51902",
        "qualification": "D.Pharm",
        "regDate": "2021-03-10",
        "validUpto": "2026-03-09",
        "phone": "+91 98380 19283",
        "shift": "Evening (02:00 PM - 10:30 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-mvm-01",
        "name": "Telma 40 Tablet",
        "saltName": "Telmisartan 40mg",
        "manufacturer": "Glenmark Pharmaceuticals",
        "batchNo": "BAT-TEL-5102",
        "expiryDate": "2027-09-15",
        "quantity": 110,
        "unit": "Strips (15 tabs)",
        "mrp": 198,
        "purchaseRate": 142,
        "schedule": "Schedule H",
        "rackLocation": "Rack A-02",
        "minAlertThreshold": 20
      },
      {
        "id": "med-mvm-02",
        "name": "Montek-LC Tablet",
        "saltName": "Montelukast 10mg + Levocetirizine 5mg",
        "manufacturer": "Sun Pharma",
        "batchNo": "BAT-MON-4412",
        "expiryDate": "2027-04-10",
        "quantity": 85,
        "unit": "Strips (10 tabs)",
        "mrp": 188,
        "purchaseRate": 134,
        "schedule": "Schedule H",
        "rackLocation": "Rack B-04",
        "minAlertThreshold": 25
      },
      {
        "id": "med-mvm-03",
        "name": "Liv.52 DS Syrup",
        "saltName": "Ayurvedic Herbal Liver Formulation",
        "manufacturer": "Himalaya Wellness",
        "batchNo": "BAT-LIV-9821",
        "expiryDate": "2027-12-01",
        "quantity": 90,
        "unit": "Bottles (200ml)",
        "mrp": 175,
        "purchaseRate": 125,
        "schedule": "Ayush / OTC",
        "rackLocation": "Rack C-01",
        "minAlertThreshold": 15
      },
      {
        "id": "med-mvm-04",
        "name": "Dolo 650 Tablet",
        "saltName": "Paracetamol 650mg",
        "manufacturer": "Micro Labs Ltd",
        "batchNo": "BAT-DOL-3312",
        "expiryDate": "2028-03-20",
        "quantity": 280,
        "unit": "Strips (15 tabs)",
        "mrp": 34,
        "purchaseRate": 23.5,
        "schedule": "OTC",
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 40
      },
      {
        "id": "med-mvm-05",
        "name": "Azithral 500 Tablet",
        "saltName": "Azithromycin 500mg",
        "manufacturer": "Alembic Pharmaceuticals",
        "batchNo": "BAT-AZI-9901",
        "expiryDate": "2027-06-30",
        "quantity": 50,
        "unit": "Strips (5 tabs)",
        "mrp": 132,
        "purchaseRate": 98,
        "schedule": "Schedule H1",
        "rackLocation": "Rack A-03",
        "minAlertThreshold": 15
      }
    ],
    "slugAliases": [
      "maa-vindhyavasini-medicos",
      "vindhyavasini-deoria"
    ],
    "prescriptions": [
      {
        "id": "RX-MVM-2026-001",
        "patientName": "Anand Prakash Pandey",
        "phone": "+91 94152 77810",
        "notes": "Prescribed Azithral 500 and Pantocid 40 for throat infection by Sadar Hospital Deoria.",
        "fileName": "Rx_Sadar_Hospital_Deoria.pdf",
        "fileData": "",
        "createdAt": "07 Oct 2026, 05:15 PM",
        "timestamp": 1791392100000,
        "status": "Dispensed",
        "storeId": "store-up-002"
      },
      {
        "id": "RX-MVM-2026-002",
        "patientName": "Sunita Devi",
        "phone": "+91 94508 12344",
        "notes": "Dolo 650 and Liv.52 DS Syrup prescribed for viral fever.",
        "fileName": "Rx_Dr_Mishra.jpg",
        "fileData": "",
        "createdAt": "08 Oct 2026, 11:00 AM",
        "timestamp": 1791456000000,
        "status": "Pending",
        "storeId": "store-up-002"
      }
    ],
    "scheduleH1Register": [
      {
        "id": "H1-MVM-2026-001",
        "date": "07 Oct 2026, 05:15 PM",
        "patientName": "Anand Prakash Pandey",
        "patientAge": "38",
        "docName": "Dr. R.K. Mishra, MD",
        "docReg": "UPMC-M-34190",
        "rxId": "RX-MVM-H1-4192",
        "medId": "med-mvm-05",
        "medName": "Azithral 500 Tablet",
        "saltName": "Azithromycin 500mg",
        "batchNo": "BAT-AZI-9901",
        "expiryDate": "2027-06-30",
        "schedule": "Schedule H1",
        "quantity": 2,
        "unit": "Strips (5 tabs)",
        "mrp": 132,
        "subtotal": 235.71,
        "tax": 28.29,
        "totalBill": 264.00,
        "pharmacistName": "Vivek Mishra",
        "pharmacistReg": "UPPC-PH-33120"
      }
    ],
    "staffDutyLog": [
      {
        "id": "DUTY-MVM-901",
        "timestamp": "08 Oct 2026, 08:30 AM",
        "staffId": "st-mvm-201",
        "staffName": "Vivek Mishra",
        "uppcRegNo": "UPPC-PH-33120",
        "qualification": "B.Pharm (UP Tech Univ)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Present On Duty (Chief Pharmacist)"
      },
      {
        "id": "DUTY-MVM-902",
        "timestamp": "07 Oct 2026, 04:00 PM",
        "staffId": "st-mvm-202",
        "staffName": "Sunil Kumar Tiwari",
        "uppcRegNo": "UPPC-PH-41902",
        "qualification": "D.Pharm (BTE UP)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Evening Shift Duty Verified"
      }
    ],
    "purchaseExpenses": [
      {
        "id": "PO-MVM-2026-101",
        "date": "05 Oct 2026, 02:30 PM",
        "vendor": "Gorakhpur Regional Drug House",
        "itemsCount": 4,
        "unitsAdded": 280,
        "totalAmount": 36400,
        "status": "Stock Received in Rack"
      }
    ],
    "revenueData": {
      "todaySales": 28400,
      "monthlyGross": 810000,
      "lastMonthGross": 780000,
      "avgGrossMarginPercent": 21.8,
      "totalOrdersThisMonth": 1180,
      "digitalSplitPercent": 58,
      "cashSplitPercent": 42,
      "gstCollectedMonthly": 97200,
      "transactions": [
        {
          "id": "BILL-MVM-7701",
          "date": "07 Oct 2026, 05:15 PM",
          "patientName": "Anand Prakash Pandey",
          "patientAge": "38",
          "docName": "Dr. R.K. Mishra, MD",
          "docReg": "UPMC-M-34190",
          "rxId": "RX-MVM-H1-4192",
          "medId": "med-mvm-01",
          "medName": "Azithral 500 Tablet",
          "saltName": "Azithromycin 500mg",
          "batchNo": "BAT-AZI-9901",
          "expiryDate": "2027-06-30",
          "schedule": "Schedule H1",
          "quantity": 2,
          "unit": "Strips (5 tabs)",
          "mrp": 132,
          "totalBill": 295.68,
          "mode": "UPI",
          "pharmacistName": "Vivek Mishra"
        }
      ],
      "monthlyHistory": [
        {
          "month": "May",
          "revenue": 710000,
          "digital": 410000,
          "cash": 300000
        },
        {
          "month": "Jun",
          "revenue": 740000,
          "digital": 430000,
          "cash": 310000
        },
        {
          "month": "Jul",
          "revenue": 770000,
          "digital": 450000,
          "cash": 320000
        },
        {
          "month": "Aug",
          "revenue": 800000,
          "digital": 460000,
          "cash": 340000
        },
        {
          "month": "Sep",
          "revenue": 780000,
          "digital": 450000,
          "cash": 330000
        },
        {
          "month": "Oct (Current)",
          "revenue": 810000,
          "digital": 470000,
          "cash": 340000
        }
      ],
      "paymentChannels": {
        "upi": 48,
        "cards": 10,
        "cash": 42
      }
    }
  },
  {
    "id": "store-up-003",
    "subdomain": "kushwaha-medicals",
    "slug": "kushwaha-medical-store-deoria",
    "name": "Kushwaha Medical Store & Surgical",
    "district": "Deoria",
    "city": "Deoria",
    "address": "Civil Lines, Near Maharshi Devraha Baba Medical College / Sadar Hospital, Deoria - 274001",
    "mapsUrl": "https://maps.google.com/?q=Civil+Lines+Deoria+Hospital+Uttar+Pradesh",
    "phone": "+91 98391 20455",
    "whatsapp": "+919839120455",
    "email": "kushwaha.medicals.deoria@gmail.com",
    "ownerName": "Ramesh Chandra Kushwaha",
    "license20": "UP/DEO/2020/20/1882",
    "license21": "UP/DEO/2020/21/1883",
    "gstin": "09ABCK9901R1Z8",
    "establishedYear": "2011",
    "operatingHours": "24x7 Emergency Service",
    "is24x7": true,
    "isViewOnly": true,
    "status": "Verified",
    "photoUrl": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80",
    "galleryPhotos": [
      {
        "id": "gal-kms-01",
        "url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80",
        "title": "24x7 Hospital Emergency Counter",
        "category": "Emergency Care"
      },
      {
        "id": "gal-kms-02",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
        "title": "Life-Saving Antibiotics & IV Infusions Bay",
        "category": "Critical Medicines"
      }
    ],
    "rating": 4.7,
    "staff": [
      {
        "id": "st-kms-301",
        "name": "Ramesh Chandra Kushwaha",
        "role": "Chief Pharmacist",
        "uppcRegNo": "UPPC-PH-28109",
        "qualification": "B.Pharm (Deoria Tech)",
        "regDate": "2013-04-10",
        "validUpto": "2028-04-09",
        "phone": "+91 98391 20455",
        "shift": "Morning (08:00 AM - 04:00 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      },
      {
        "id": "st-kms-302",
        "name": "Sanjay Kushwaha",
        "role": "Night Incharge Pharmacist",
        "uppcRegNo": "UPPC-PH-59012",
        "qualification": "D.Pharm",
        "regDate": "2022-01-15",
        "validUpto": "2027-01-14",
        "phone": "+91 94158 99120",
        "shift": "Night Shift (10:00 PM - 08:00 AM)",
        "isAadhaarVerified": true,
        "isOnDuty": false,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-kms-01",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-7812",
        "expiryDate": "2027-10-31",
        "quantity": 140,
        "unit": "Strips (10 tabs)",
        "mrp": 223.5,
        "purchaseRate": 168,
        "schedule": "Schedule H",
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 30
      },
      {
        "id": "med-kms-02",
        "name": "Azithral 500 Tablet",
        "saltName": "Azithromycin 500mg",
        "manufacturer": "Alembic Pharmaceuticals",
        "batchNo": "BAT-AZI-4419",
        "expiryDate": "2027-06-25",
        "quantity": 60,
        "unit": "Strips (5 tabs)",
        "mrp": 132,
        "purchaseRate": 98,
        "schedule": "Schedule H1",
        "rackLocation": "Rack A-05",
        "minAlertThreshold": 20
      },
      {
        "id": "med-kms-03",
        "name": "Pan-D Capsule",
        "saltName": "Pantoprazole 40mg + Domperidone 30mg",
        "manufacturer": "Alkem Laboratories",
        "batchNo": "BAT-PAN-9102",
        "expiryDate": "2027-12-15",
        "quantity": 210,
        "unit": "Strips (15 caps)",
        "mrp": 215,
        "purchaseRate": 155,
        "schedule": "Schedule H",
        "rackLocation": "Rack B-02",
        "minAlertThreshold": 35
      },
      {
        "id": "med-kms-04",
        "name": "Taxim-O 200 Tablet",
        "saltName": "Cefixime 200mg",
        "manufacturer": "Alkem Laboratories",
        "batchNo": "BAT-TAX-2201",
        "expiryDate": "2027-09-15",
        "quantity": 60,
        "unit": "Strips (10 tabs)",
        "mrp": 168,
        "purchaseRate": 120,
        "schedule": "Schedule H1",
        "rackLocation": "Rack A-03",
        "minAlertThreshold": 20
      }
    ],
    "slugAliases": [
      "kushwaha-medicals",
      "kushwaha-store-deoria"
    ],
    "prescriptions": [
      {
        "id": "RX-KMS-2026-001",
        "patientName": "Virendra Pratap Yadav",
        "phone": "+91 98391 44552",
        "notes": "Amoxicillin and Cefixime prescribed by Emergency Ward.",
        "fileName": "Emergency_Rx_Civil_Lines.pdf",
        "fileData": "",
        "createdAt": "08 Oct 2026, 01:20 PM",
        "timestamp": 1791464400000,
        "status": "Dispensed",
        "storeId": "store-up-003"
      }
    ],
    "scheduleH1Register": [
      {
        "id": "H1-KMS-2026-001",
        "date": "08 Oct 2026, 01:20 PM",
        "patientName": "Virendra Pratap Yadav",
        "patientAge": "52",
        "docName": "Dr. S.P. Singh, MS (Ortho)",
        "docReg": "UPMC-M-22104",
        "rxId": "RX-KMS-H1-1049",
        "medId": "med-kms-04",
        "medName": "Taxim-O 200 Tablet",
        "saltName": "Cefixime 200mg",
        "batchNo": "BAT-TAX-2201",
        "expiryDate": "2027-09-15",
        "schedule": "Schedule H1",
        "quantity": 2,
        "unit": "Strips (10 tabs)",
        "mrp": 168,
        "subtotal": 300.00,
        "tax": 36.00,
        "totalBill": 336.00,
        "pharmacistName": "Ramesh Chandra Kushwaha",
        "pharmacistReg": "UPPC-PH-28109"
      }
    ],
    "staffDutyLog": [
      {
        "id": "DUTY-KMS-901",
        "timestamp": "08 Oct 2026, 08:00 AM",
        "staffId": "st-kms-301",
        "staffName": "Ramesh Chandra Kushwaha",
        "uppcRegNo": "UPPC-PH-28109",
        "qualification": "B.Pharm (Deoria Tech)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Present On Duty (24x7 Shift Lead)"
      }
    ],
    "purchaseExpenses": [
      {
        "id": "PO-KMS-2026-101",
        "date": "04 Oct 2026, 10:15 AM",
        "vendor": "Eastern UP Surgical & Pharma Agency",
        "itemsCount": 6,
        "unitsAdded": 410,
        "totalAmount": 51200,
        "status": "Stock Received in Rack"
      }
    ],
    "revenueData": {
      "todaySales": 39500,
      "monthlyGross": 1140000,
      "lastMonthGross": 1090000,
      "avgGrossMarginPercent": 22.1,
      "totalOrdersThisMonth": 1640,
      "digitalSplitPercent": 62,
      "cashSplitPercent": 38,
      "gstCollectedMonthly": 136800,
      "transactions": [
        {
          "id": "BILL-KMS-9901",
          "date": "08 Oct 2026, 01:20 PM",
          "patientName": "Virendra Pratap Yadav",
          "patientAge": "52",
          "docName": "Dr. S.P. Singh, MS",
          "docReg": "UPMC-M-22104",
          "rxId": "RX-KMS-H1-1049",
          "medId": "med-kms-01",
          "medName": "Taxim-O 200 Tablet",
          "saltName": "Cefixime 200mg",
          "batchNo": "BAT-TAX-2201",
          "expiryDate": "2027-09-15",
          "schedule": "Schedule H1",
          "quantity": 2,
          "unit": "Strips (10 tabs)",
          "mrp": 168,
          "totalBill": 376.32,
          "mode": "Cash",
          "pharmacistName": "Ramesh Chandra Kushwaha"
        }
      ],
      "monthlyHistory": [
        {
          "month": "May",
          "revenue": 980000,
          "digital": 600000,
          "cash": 380000
        },
        {
          "month": "Jun",
          "revenue": 1020000,
          "digital": 630000,
          "cash": 390000
        },
        {
          "month": "Jul",
          "revenue": 1070000,
          "digital": 660000,
          "cash": 410000
        },
        {
          "month": "Aug",
          "revenue": 1110000,
          "digital": 690000,
          "cash": 420000
        },
        {
          "month": "Sep",
          "revenue": 1090000,
          "digital": 680000,
          "cash": 410000
        },
        {
          "month": "Oct (Current)",
          "revenue": 1140000,
          "digital": 706800,
          "cash": 433200
        }
      ],
      "paymentChannels": {
        "upi": 54,
        "cards": 8,
        "cash": 38
      }
    }
  },
  {
    "id": "store-up-004",
    "subdomain": "raghav-chemist",
    "slug": "raghav-chemist-deoria",
    "name": "Raghav Chemist & Druggists",
    "district": "Deoria",
    "city": "Deoria",
    "address": "Malviya Road, Ram Gulam Tola, Deoria, Uttar Pradesh - 274001",
    "mapsUrl": "https://maps.google.com/?q=Malviya+Road+Ram+Gulam+Tola+Deoria",
    "phone": "+91 94158 44321",
    "whatsapp": "+919415844321",
    "email": "raghav.chemist.deoria@gmail.com",
    "ownerName": "Raghavendra Nath Tiwari",
    "license20": "UP/DEO/2019/20/1429",
    "license21": "UP/DEO/2019/21/1430",
    "gstin": "09ACCPT8890K1ZY",
    "establishedYear": "2008",
    "operatingHours": "08:00 AM - 10:00 PM",
    "is24x7": false,
    "isViewOnly": true,
    "status": "Verified",
    "photoUrl": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
    "galleryPhotos": [
      {
        "id": "gal-rcd-01",
        "url": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
        "title": "Malviya Road Retail Storefront",
        "category": "Exterior & Front"
      },
      {
        "id": "gal-rcd-02",
        "url": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
        "title": "Complete Range of Pediatric & Senior Care Medicines",
        "category": "Family Health"
      }
    ],
    "rating": 4.8,
    "staff": [
      {
        "id": "st-rcd-401",
        "name": "Raghavendra Nath Tiwari",
        "role": "Chief Pharmacist & Owner",
        "uppcRegNo": "UPPC-PH-24510",
        "qualification": "B.Pharm (Gorakhpur)",
        "regDate": "2010-09-18",
        "validUpto": "2030-09-17",
        "phone": "+91 94158 44321",
        "shift": "Morning & Evening",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-rcd-01",
        "name": "Dolo 650 Tablet",
        "saltName": "Paracetamol 650mg",
        "manufacturer": "Micro Labs Ltd",
        "batchNo": "BAT-DOL-7719",
        "expiryDate": "2028-01-20",
        "quantity": 290,
        "unit": "Strips (15 tabs)",
        "mrp": 34,
        "purchaseRate": 23.5,
        "schedule": "OTC",
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 45
      },
      {
        "id": "med-rcd-02",
        "name": "Liv.52 DS Syrup",
        "saltName": "Ayurvedic Herbal Liver Formulation",
        "manufacturer": "Himalaya Wellness",
        "batchNo": "BAT-LIV-8820",
        "expiryDate": "2027-11-15",
        "quantity": 65,
        "unit": "Bottles (200ml)",
        "mrp": 175,
        "purchaseRate": 125,
        "schedule": "Ayush / OTC",
        "rackLocation": "Rack C-02",
        "minAlertThreshold": 15
      },
      {
        "id": "med-rcd-03",
        "name": "Telma 40 Tablet",
        "saltName": "Telmisartan 40mg",
        "manufacturer": "Glenmark Pharmaceuticals",
        "batchNo": "BAT-TEL-8812",
        "expiryDate": "2027-08-10",
        "quantity": 120,
        "unit": "Strips (15 tabs)",
        "mrp": 198,
        "purchaseRate": 142,
        "schedule": "Schedule H",
        "rackLocation": "Rack D-02",
        "minAlertThreshold": 20
      },
      {
        "id": "med-rcd-04",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin + Clavulanate",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-7712",
        "expiryDate": "2027-04-30",
        "quantity": 75,
        "unit": "Strips (10 tabs)",
        "mrp": 223.5,
        "purchaseRate": 168,
        "schedule": "Schedule H",
        "rackLocation": "Rack A-04",
        "minAlertThreshold": 20
      }
    ],
    "slugAliases": [
      "raghav-chemist",
      "raghav-medicals-deoria"
    ],
    "prescriptions": [
      {
        "id": "RX-RAG-2026-001",
        "patientName": "Pooja Chaurasia",
        "phone": "+91 94158 99012",
        "notes": "Pantocid 40 and Calpol 500 prescribed for gastroenteritis.",
        "fileName": "Rx_Dr_Gupta.pdf",
        "fileData": "",
        "createdAt": "07 Oct 2026, 06:45 PM",
        "timestamp": 1791397500000,
        "status": "Dispensed",
        "storeId": "store-up-004"
      }
    ],
    "scheduleH1Register": [
      {
        "id": "H1-RAG-2026-001",
        "date": "07 Oct 2026, 06:45 PM",
        "patientName": "Pooja Chaurasia",
        "patientAge": "29",
        "docName": "Dr. Anita Gupta, DGO",
        "docReg": "UPMC-M-44129",
        "rxId": "RX-RAG-H1-6621",
        "medId": "med-rcd-04",
        "medName": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin + Clavulanate",
        "batchNo": "BAT-AUG-7712",
        "expiryDate": "2027-04-30",
        "schedule": "Schedule H",
        "quantity": 1,
        "unit": "Strips (10 tabs)",
        "mrp": 223.5,
        "subtotal": 199.55,
        "tax": 23.95,
        "totalBill": 223.50,
        "pharmacistName": "Raghavendra Pratap Singh",
        "pharmacistReg": "UPPC-PH-41290"
      }
    ],
    "staffDutyLog": [
      {
        "id": "DUTY-RAG-901",
        "timestamp": "08 Oct 2026, 09:30 AM",
        "staffId": "st-rcd-401",
        "staffName": "Raghavendra Pratap Singh",
        "uppcRegNo": "UPPC-PH-41290",
        "qualification": "D.Pharm (BTEUP Lucknow)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Present On Duty (Incharge)"
      }
    ],
    "purchaseExpenses": [
      {
        "id": "PO-RAG-2026-101",
        "date": "03 Oct 2026, 03:00 PM",
        "vendor": "Gorakhpur Depot C&F",
        "itemsCount": 3,
        "unitsAdded": 210,
        "totalAmount": 28500,
        "status": "Stock Received in Rack"
      }
    ],
    "revenueData": {
      "todaySales": 22100,
      "monthlyGross": 670000,
      "lastMonthGross": 645000,
      "avgGrossMarginPercent": 21.4,
      "totalOrdersThisMonth": 980,
      "digitalSplitPercent": 55,
      "cashSplitPercent": 45,
      "gstCollectedMonthly": 80400,
      "transactions": [
        {
          "id": "BILL-RAG-5501",
          "date": "07 Oct 2026, 06:45 PM",
          "patientName": "Pooja Chaurasia",
          "patientAge": "29",
          "docName": "Dr. Anita Gupta, DGO",
          "docReg": "UPMC-M-44129",
          "rxId": "RX-RAG-H1-6621",
          "medId": "med-rcd-01",
          "medName": "Augmentin 625 Duo Tablet",
          "saltName": "Amoxicillin + Clavulanate",
          "batchNo": "BAT-AUG-7712",
          "expiryDate": "2027-04-30",
          "schedule": "Schedule H",
          "quantity": 1,
          "unit": "Strips (10 tabs)",
          "mrp": 223.5,
          "totalBill": 250.32,
          "mode": "UPI",
          "pharmacistName": "Raghavendra Pratap Singh"
        }
      ],
      "monthlyHistory": [
        {
          "month": "May",
          "revenue": 590000,
          "digital": 320000,
          "cash": 270000
        },
        {
          "month": "Jun",
          "revenue": 620000,
          "digital": 340000,
          "cash": 280000
        },
        {
          "month": "Jul",
          "revenue": 640000,
          "digital": 350000,
          "cash": 290000
        },
        {
          "month": "Aug",
          "revenue": 660000,
          "digital": 360000,
          "cash": 300000
        },
        {
          "month": "Sep",
          "revenue": 645000,
          "digital": 355000,
          "cash": 290000
        },
        {
          "month": "Oct (Current)",
          "revenue": 670000,
          "digital": 368500,
          "cash": 301500
        }
      ],
      "paymentChannels": {
        "upi": 46,
        "cards": 9,
        "cash": 45
      }
    }
  },
  {
    "id": "store-up-005",
    "subdomain": "ganga-medicals",
    "slug": "ganga-medical-hall-kanpur",
    "name": "Ganga Medical Hall & Healthcare",
    "district": "Kanpur Nagar",
    "city": "Kanpur",
    "address": "14/112, Mall Road, Near Phoolbagh, Kanpur Nagar, Uttar Pradesh - 208001",
    "mapsUrl": "https://maps.google.com/?q=Mall+Road+Phoolbagh+Kanpur+Nagar",
    "phone": "+91 94150 49182",
    "whatsapp": "+919415049182",
    "email": "ganga.medical.kanpur@gmail.com",
    "ownerName": "Sunil Kumar Gupta",
    "license20": "UP/KNP/2018/20/3901",
    "license21": "UP/KNP/2018/21/3902",
    "gstin": "09AABCG8192F1Z4",
    "establishedYear": "2004",
    "operatingHours": "08:00 AM - 11:00 PM",
    "is24x7": false,
    "isViewOnly": true,
    "status": "Verified",
    "photoUrl": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=1200&q=80",
    "galleryPhotos": [
      {
        "id": "gal-gmh-01",
        "url": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=1200&q=80",
        "title": "Mall Road Storefront Facade",
        "category": "Exterior & Front"
      },
      {
        "id": "gal-gmh-02",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
        "title": "Cardiovascular & Chronic Therapy Section",
        "category": "Chronic Care"
      }
    ],
    "rating": 4.9,
    "staff": [
      {
        "id": "st-gmh-501",
        "name": "Sunil Kumar Gupta",
        "role": "Chief Pharmacist & Proprietor",
        "uppcRegNo": "UPPC-PH-21094",
        "qualification": "B.Pharm (GSVM Medical College Kanpur)",
        "regDate": "2006-05-12",
        "validUpto": "2026-05-11",
        "phone": "+91 94150 49182",
        "shift": "Day Shift (08:30 AM - 05:00 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      },
      {
        "id": "st-gmh-502",
        "name": "Pawan Agnihotri",
        "role": "Pharmacist",
        "uppcRegNo": "UPPC-PH-49811",
        "qualification": "D.Pharm",
        "regDate": "2019-10-02",
        "validUpto": "2029-10-01",
        "phone": "+91 98390 12781",
        "shift": "Evening (04:00 PM - 11:00 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-gmh-01",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-8802",
        "expiryDate": "2027-09-30",
        "quantity": 130,
        "unit": "Strips (10 tabs)",
        "mrp": 223.5,
        "purchaseRate": 168,
        "schedule": "Schedule H",
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 25
      },
      {
        "id": "med-gmh-02",
        "name": "Pan-D Capsule",
        "saltName": "Pantoprazole 40mg + Domperidone 30mg",
        "manufacturer": "Alkem Laboratories",
        "batchNo": "BAT-PAN-8812",
        "expiryDate": "2027-10-20",
        "quantity": 160,
        "unit": "Strips (15 caps)",
        "mrp": 215,
        "purchaseRate": 155,
        "schedule": "Schedule H",
        "rackLocation": "Rack C-02",
        "minAlertThreshold": 30
      },
      {
        "id": "med-gmh-03",
        "name": "Azithral 500 Tablet",
        "saltName": "Azithromycin 500mg",
        "manufacturer": "Alembic Pharmaceuticals",
        "batchNo": "BAT-AZI-6102",
        "expiryDate": "2027-06-10",
        "quantity": 45,
        "unit": "Strips (5 tabs)",
        "mrp": 132,
        "purchaseRate": 98,
        "schedule": "Schedule H1",
        "rackLocation": "Rack A-05",
        "minAlertThreshold": 20
      },
      {
        "id": "med-gmh-04",
        "name": "Telma-H 40mg/12.5mg",
        "saltName": "Telmisartan 40mg + Hydrochlorothiazide 12.5mg",
        "manufacturer": "Glenmark Pharmaceuticals",
        "batchNo": "BAT-TEL-8819",
        "expiryDate": "2027-08-31",
        "quantity": 90,
        "unit": "Strips (15 tabs)",
        "mrp": 245,
        "purchaseRate": 175,
        "schedule": "Schedule H",
        "rackLocation": "Rack B-04",
        "minAlertThreshold": 20
      }
    ],
    "slugAliases": [
      "ganga-medicals",
      "ganga-chemist-kanpur"
    ],
    "prescriptions": [
      {
        "id": "RX-GAN-2026-001",
        "patientName": "Harish Chandra Nigam",
        "phone": "+91 94150 11982",
        "notes": "Cardiovascular maintenance medications prescribed by GSVM Medical College Kanpur.",
        "fileName": "Rx_GSVM_Kanpur.pdf",
        "fileData": "",
        "createdAt": "08 Oct 2026, 11:15 AM",
        "timestamp": 1791456900000,
        "status": "Dispensed",
        "storeId": "store-up-005"
      }
    ],
    "scheduleH1Register": [
      {
        "id": "H1-GAN-2026-001",
        "date": "08 Oct 2026, 11:15 AM",
        "patientName": "Harish Chandra Nigam",
        "patientAge": "61",
        "docName": "Dr. V.K. Agrawal, DM (Cardio)",
        "docReg": "UPMC-M-18721",
        "rxId": "RX-GAN-H1-3310",
        "medId": "med-gmh-04",
        "medName": "Telma-H 40mg/12.5mg",
        "saltName": "Telmisartan + Hydrochlorothiazide",
        "batchNo": "BAT-TEL-8819",
        "expiryDate": "2027-08-31",
        "schedule": "Schedule H",
        "quantity": 3,
        "unit": "Strips (15 tabs)",
        "mrp": 245,
        "subtotal": 656.25,
        "tax": 78.75,
        "totalBill": 735.00,
        "pharmacistName": "Sunil Kumar Gupta",
        "pharmacistReg": "UPPC-PH-21094"
      }
    ],
    "staffDutyLog": [
      {
        "id": "DUTY-GAN-901",
        "timestamp": "08 Oct 2026, 08:30 AM",
        "staffId": "st-gmh-501",
        "staffName": "Sunil Kumar Gupta",
        "uppcRegNo": "UPPC-PH-21094",
        "qualification": "B.Pharm (GSVM Medical College Kanpur)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Present On Duty (Chief Pharmacist)"
      }
    ],
    "purchaseExpenses": [
      {
        "id": "PO-GAN-2026-101",
        "date": "02 Oct 2026, 01:30 PM",
        "vendor": "Kanpur Central Wholesale Drug Syndicate",
        "itemsCount": 8,
        "unitsAdded": 600,
        "totalAmount": 89000,
        "status": "Stock Received in Rack"
      }
    ],
    "revenueData": {
      "todaySales": 45200,
      "monthlyGross": 1320000,
      "lastMonthGross": 1250000,
      "avgGrossMarginPercent": 22.8,
      "totalOrdersThisMonth": 1840,
      "digitalSplitPercent": 72,
      "cashSplitPercent": 28,
      "gstCollectedMonthly": 158400,
      "transactions": [
        {
          "id": "BILL-GAN-4401",
          "date": "08 Oct 2026, 11:15 AM",
          "patientName": "Harish Chandra Nigam",
          "patientAge": "61",
          "docName": "Dr. V.K. Agrawal, DM",
          "docReg": "UPMC-M-18721",
          "rxId": "RX-GAN-H1-3310",
          "medId": "med-gmh-04",
          "medName": "Telma-H 40mg/12.5mg",
          "saltName": "Telmisartan + Hydrochlorothiazide",
          "batchNo": "BAT-TEL-8819",
          "expiryDate": "2027-08-31",
          "schedule": "Schedule H",
          "quantity": 3,
          "unit": "Strips (15 tabs)",
          "mrp": 245,
          "totalBill": 735.00,
          "mode": "UPI",
          "pharmacistName": "Sunil Kumar Gupta"
        }
      ],
      "monthlyHistory": [
        {
          "month": "May",
          "revenue": 1120000,
          "digital": 800000,
          "cash": 320000
        },
        {
          "month": "Jun",
          "revenue": 1180000,
          "digital": 850000,
          "cash": 330000
        },
        {
          "month": "Jul",
          "revenue": 1220000,
          "digital": 880000,
          "cash": 340000
        },
        {
          "month": "Aug",
          "revenue": 1280000,
          "digital": 920000,
          "cash": 360000
        },
        {
          "month": "Sep",
          "revenue": 1250000,
          "digital": 900000,
          "cash": 350000
        },
        {
          "month": "Oct (Current)",
          "revenue": 1320000,
          "digital": 950400,
          "cash": 369600
        }
      ],
      "paymentChannels": {
        "upi": 58,
        "cards": 14,
        "cash": 28
      }
    }
  },
  {
    "id": "store-up-006",
    "subdomain": "awadh-care-chemist",
    "slug": "awadh-care-chemist-lucknow",
    "name": "Awadh Care Chemist & Surgical",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "Shop 18, Near Civil Hospital, Hazratganj, Lucknow, Uttar Pradesh - 226001",
    "mapsUrl": "https://maps.google.com/?q=Civil+Hospital+Hazratganj+Lucknow",
    "phone": "+91 94150 28419",
    "whatsapp": "+919415028419",
    "email": "awadhcare.hazratganj@gmail.com",
    "ownerName": "Dr. Manvendra Pratap Singh",
    "license20": "UP/LKO/2021/20/4891",
    "license21": "UP/LKO/2021/21/4892",
    "gstin": "09AABCS1429P1ZK",
    "establishedYear": "2012",
    "operatingHours": "24x7 Emergency Service",
    "is24x7": true,
    "isViewOnly": true,
    "status": "Verified",
    "photoUrl": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
    "galleryPhotos": [
      {
        "id": "gal-acc-01",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
        "title": "Hazratganj Main Dispensary",
        "category": "Exterior & Front"
      },
      {
        "id": "gal-acc-02",
        "url": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
        "title": "Emergency Care & Critical Injectables Racks",
        "category": "Emergency & Racks"
      }
    ],
    "rating": 4.8,
    "staff": [
      {
        "id": "st-acc-601",
        "name": "Dr. Manvendra Pratap Singh",
        "role": "Director & Chief Pharmacist",
        "uppcRegNo": "UPPC-PH-19842",
        "qualification": "Pharm.D, B.Pharm (KGMU Lucknow)",
        "regDate": "2015-06-15",
        "validUpto": "2030-06-14",
        "phone": "+91 98390 12894",
        "shift": "Morning (08:00 AM - 04:00 PM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      },
      {
        "id": "st-acc-602",
        "name": "Pooja Mishra",
        "role": "Assistant Pharmacist",
        "uppcRegNo": "UPPC-PH-58932",
        "qualification": "D.Pharm (UP Board of Tech)",
        "regDate": "2021-09-10",
        "validUpto": "2026-09-09",
        "phone": "+91 94500 48211",
        "shift": "Evening (04:00 PM - 12:00 AM)",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-acc-01",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-9912",
        "expiryDate": "2027-08-31",
        "quantity": 140,
        "unit": "Strips (10 tabs)",
        "mrp": 223.5,
        "purchaseRate": 168,
        "schedule": "Schedule H",
        "rackLocation": "Rack A-04",
        "minAlertThreshold": 25
      },
      {
        "id": "med-acc-02",
        "name": "Dolo 650 Tablet",
        "saltName": "Paracetamol 650mg",
        "manufacturer": "Micro Labs Ltd",
        "batchNo": "BAT-DOL-4102",
        "expiryDate": "2028-01-15",
        "quantity": 320,
        "unit": "Strips (15 tabs)",
        "mrp": 34,
        "purchaseRate": 23.5,
        "schedule": "OTC",
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 50
      },
      {
        "id": "med-acc-03",
        "name": "Pan-D Capsule",
        "saltName": "Pantoprazole 40mg + Domperidone 30mg",
        "manufacturer": "Alkem Laboratories",
        "batchNo": "BAT-PAN-6014",
        "expiryDate": "2027-11-20",
        "quantity": 210,
        "unit": "Strips (15 caps)",
        "mrp": 215,
        "purchaseRate": 155,
        "schedule": "Schedule H",
        "rackLocation": "Rack C-02",
        "minAlertThreshold": 40
      },
      {
        "id": "med-acc-04",
        "name": "Monocef 1g Injection",
        "saltName": "Ceftriaxone Sodium Sterile 1000mg",
        "manufacturer": "Aristo Pharmaceuticals",
        "batchNo": "BAT-MON-4410",
        "expiryDate": "2027-11-30",
        "quantity": 120,
        "unit": "Vials (1g)",
        "mrp": 68.5,
        "purchaseRate": 48,
        "schedule": "Schedule H1",
        "rackLocation": "Rack B-03",
        "minAlertThreshold": 30
      }
    ],
    "slugAliases": [
      "awadh-care-chemist",
      "awadh-lucknow",
      "sanjeevani-lucknow"
    ],
    "prescriptions": [
      {
        "id": "RX-AWD-2026-001",
        "patientName": "Kavita Mehrotra",
        "phone": "+91 98390 12099",
        "notes": "Prescribed by KGMU Lucknow for post-surgical recovery.",
        "fileName": "Rx_KGMU_Lucknow.pdf",
        "fileData": "",
        "createdAt": "08 Oct 2026, 12:40 PM",
        "timestamp": 1791462000000,
        "status": "Dispensed",
        "storeId": "store-up-006"
      }
    ],
    "scheduleH1Register": [
      {
        "id": "H1-AWD-2026-001",
        "date": "08 Oct 2026, 12:40 PM",
        "patientName": "Kavita Mehrotra",
        "patientAge": "42",
        "docName": "Dr. S.K. Bhargava, MCh",
        "docReg": "UPMC-M-15409",
        "rxId": "RX-AWD-H1-9018",
        "medId": "med-acc-04",
        "medName": "Monocef 1g Injection",
        "saltName": "Ceftriaxone Sodium Sterile 1000mg",
        "batchNo": "BAT-MON-4410",
        "expiryDate": "2027-11-30",
        "schedule": "Schedule H1",
        "quantity": 4,
        "unit": "Vials (1g)",
        "mrp": 68.5,
        "subtotal": 244.64,
        "tax": 29.36,
        "totalBill": 274.00,
        "pharmacistName": "Dr. Manvendra Pratap Singh",
        "pharmacistReg": "UPPC-PH-19842"
      }
    ],
    "staffDutyLog": [
      {
        "id": "DUTY-AWD-901",
        "timestamp": "08 Oct 2026, 08:45 AM",
        "staffId": "st-acc-601",
        "staffName": "Dr. Manvendra Pratap Singh",
        "uppcRegNo": "UPPC-PH-19842",
        "qualification": "Pharm.D, B.Pharm (KGMU Lucknow)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Present On Duty (Director Pharmacist)"
      }
    ],
    "purchaseExpenses": [
      {
        "id": "PO-AWD-2026-101",
        "date": "01 Oct 2026, 11:00 AM",
        "vendor": "Lucknow State Drug Depot C&F",
        "itemsCount": 10,
        "unitsAdded": 750,
        "totalAmount": 112000,
        "status": "Stock Received in Rack"
      }
    ],
    "revenueData": {
      "todaySales": 48520,
      "monthlyGross": 1485600,
      "lastMonthGross": 1392000,
      "avgGrossMarginPercent": 21.4,
      "totalOrdersThisMonth": 1940,
      "digitalSplitPercent": 68,
      "cashSplitPercent": 32,
      "gstCollectedMonthly": 178272,
      "transactions": [
        {
          "id": "BILL-AWD-3301",
          "date": "08 Oct 2026, 12:40 PM",
          "patientName": "Kavita Mehrotra",
          "patientAge": "42",
          "docName": "Dr. S.K. Bhargava, MCh",
          "docReg": "UPMC-M-15409",
          "rxId": "RX-AWD-H1-9018",
          "medId": "med-acc-04",
          "medName": "Monocef 1g Injection",
          "saltName": "Ceftriaxone Sodium Sterile 1000mg",
          "batchNo": "BAT-MON-4410",
          "expiryDate": "2027-11-30",
          "schedule": "Schedule H1",
          "quantity": 4,
          "unit": "Vials (1g)",
          "mrp": 68.5,
          "totalBill": 274.00,
          "mode": "Card",
          "pharmacistName": "Dr. Manvendra Pratap Singh"
        }
      ],
      "monthlyHistory": [
        {
          "month": "May",
          "revenue": 1240000,
          "digital": 790000,
          "cash": 450000
        },
        {
          "month": "Jun",
          "revenue": 1310000,
          "digital": 860000,
          "cash": 450000
        },
        {
          "month": "Jul",
          "revenue": 1380000,
          "digital": 920000,
          "cash": 460000
        },
        {
          "month": "Aug",
          "revenue": 1420000,
          "digital": 950000,
          "cash": 470000
        },
        {
          "month": "Sep",
          "revenue": 1392000,
          "digital": 940000,
          "cash": 452000
        },
        {
          "month": "Oct (Current)",
          "revenue": 1485600,
          "digital": 1010000,
          "cash": 475600
        }
      ],
      "paymentChannels": {
        "upi": 54,
        "cards": 14,
        "cash": 32
      }
    }
  },
  {
    "id": "store-up-007",
    "subdomain": "apoorva-tripathi-medicos",
    "slug": "apoorva-tripathi-medicos-deoria",
    "slugAliases": [
      "apoorva-tripathi-medicos",
      "aporvaa-tripathi-medicos",
      "apoorva-tripathi-deoria",
      "aporvaa-tripathi-medicos-deoria",
      "apoorva-medicos-deoria"
    ],
    "name": "Apoorva Tripathi Medicos",
    "alternateNames": [
      "Aporvaa Tripathi Medicos",
      "अपूर्वा त्रिपाठी मेडिकोज",
      "अपूर्वा त्रिपाठी देवरिया",
      "Apoorva Tripathi Chemist",
      "Apoorva Medicos Deoria"
    ],
    "district": "Deoria",
    "city": "Deoria",
    "address": "Saket Nagar, Station Road, Deoria, Uttar Pradesh - 274001",
    "license20": "UP/DEO/2023/20/3142",
    "license21": "UP/DEO/2023/21/3134",
    "ownerName": "Apoorva Tripathi",
    "phone": "+91 80040 34320",
    "whatsapp": "918004034320",
    "email": "contact@apoorvatripathimedicos.com",
    "gstin": "09AABCT8192M1Z5",
    "establishedYear": "2023",
    "operatingHours": "08:00 AM - 10:30 PM",
    "is24x7": true,
    "status": "Verified",
    "rating": 4.9,
    "photoUrl": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
    "adminUsername": "apoorva-tripathi",
    "isViewOnly": false,
    "staff": [
      {
        "id": "st-007-1",
        "name": "Apoorva Tripathi",
        "role": "Proprietor & Registered Pharmacist",
        "uppcRegNo": "UPPC-PH-49218",
        "qualification": "B.Pharm, R.Ph (UP)",
        "regDate": "2021-04-12",
        "validUpto": "2031-12-31",
        "phone": "+91 80040 34320",
        "shift": "General Shift / 24x7 Emergency",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-atm-01",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-5501",
        "expiryDate": "2027-08-31",
        "quantity": 80,
        "unit": "Strips (10 tabs)",
        "mrp": 220,
        "purchaseRate": 165,
        "schedule": "Schedule H",
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 25
      },
      {
        "id": "med-atm-02",
        "name": "Paracetamol 650mg",
        "saltName": "Paracetamol IP 650mg",
        "manufacturer": "Micro Labs Ltd",
        "batchNo": "BAT-GEN-101",
        "expiryDate": "2028-12-31",
        "quantity": 100,
        "unit": "Strips (10 tabs)",
        "mrp": 30,
        "purchaseRate": 20,
        "schedule": "OTC",
        "rackLocation": "Rack A-02",
        "minAlertThreshold": 20
      },
      {
        "id": "med-atm-03",
        "name": "Azithral 500 Tablet",
        "saltName": "Azithromycin 500mg",
        "manufacturer": "Alembic Pharmaceuticals",
        "batchNo": "AZ-8812",
        "expiryDate": "2027-06-30",
        "quantity": 60,
        "unit": "Strips (5 tabs)",
        "mrp": 132,
        "purchaseRate": 98,
        "schedule": "Schedule H1",
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 15
      },
      {
        "id": "med-atm-04",
        "name": "Pan-D Capsule",
        "saltName": "Pantoprazole 40mg + Domperidone 30mg",
        "manufacturer": "Alkem Laboratories",
        "batchNo": "PAN-4412",
        "expiryDate": "2027-11-30",
        "quantity": 90,
        "unit": "Strips (15 caps)",
        "mrp": 215,
        "purchaseRate": 155,
        "schedule": "Schedule H",
        "rackLocation": "Rack B-02",
        "minAlertThreshold": 20
      }
    ],
    "galleryPhotos": [
      {
        "id": "gp-store-up-007-1",
        "tag": "Store Front",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
        "title": "Storefront & Main Signboard",
        "caption": "Apoorva Tripathi Medicos, Saket Nagar, Station Road, Deoria",
        "isPrimary": true
      },
      {
        "id": "gp-store-up-007-2",
        "tag": "Dispensing",
        "url": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80",
        "title": "Medicine Racks & Dispensing Desk",
        "caption": "Statutory medicine storage with UPPC pharmacist consultation counter",
        "isPrimary": false
      }
    ],
    "prescriptions": [
      {
        "id": "RX-APT-2026-001",
        "patientName": "Chandra Shekhar Shukla",
        "phone": "+91 80040 34320",
        "notes": "Prescribed Augmentin 625 and Pan-D 40 by District Hospital Deoria.",
        "fileName": "Rx_Sadar_Hospital_Deoria.pdf",
        "fileData": "",
        "createdAt": "08 Oct 2026, 03:10 PM",
        "timestamp": 1791471000000,
        "status": "Dispensed",
        "storeId": "store-up-007"
      },
      {
        "id": "RX-APT-2026-002",
        "patientName": "Meena Devi",
        "phone": "+91 94152 66781",
        "notes": "Paracetamol 650 and Azithral 500 for acute respiratory infection.",
        "fileName": "Rx_Clinic_Deoria.jpg",
        "fileData": "",
        "createdAt": "08 Oct 2026, 05:40 PM",
        "timestamp": 1791480000000,
        "status": "Pending",
        "storeId": "store-up-007"
      }
    ],
    "scheduleH1Register": [
      {
        "id": "H1-APT-2026-001",
        "date": "08 Oct 2026, 03:10 PM",
        "patientName": "Chandra Shekhar Shukla",
        "patientAge": "49",
        "docName": "Dr. Rajeshwar Mishra, MD",
        "docReg": "UPMC-M-28910",
        "rxId": "RX-APT-H1-1102",
        "medId": "med-atm-01",
        "medName": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "batchNo": "BAT-AUG-5501",
        "expiryDate": "2027-08-31",
        "schedule": "Schedule H",
        "quantity": 2,
        "unit": "Strips (10 tabs)",
        "mrp": 220,
        "subtotal": 392.86,
        "tax": 47.14,
        "totalBill": 440.00,
        "pharmacistName": "Apoorva Tripathi",
        "pharmacistReg": "UPPC-PH-49218"
      }
    ],
    "staffDutyLog": [
      {
        "id": "DUTY-APT-901",
        "timestamp": "08 Oct 2026, 08:30 AM",
        "staffId": "st-007-1",
        "staffName": "Apoorva Tripathi",
        "uppcRegNo": "UPPC-PH-49218",
        "qualification": "B.Pharm, R.Ph (UP)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Present On Duty (Chief Pharmacist)"
      },
      {
        "id": "DUTY-APT-902",
        "timestamp": "07 Oct 2026, 09:00 AM",
        "staffId": "st-007-1",
        "staffName": "Apoorva Tripathi",
        "uppcRegNo": "UPPC-PH-49218",
        "qualification": "B.Pharm, R.Ph (UP)",
        "action": "CLOCK_IN",
        "method": "Aadhaar Biometric Match Verified",
        "status": "Shift Duty Verified"
      }
    ],
    "purchaseExpenses": [
      {
        "id": "PO-APT-2026-101",
        "date": "05 Oct 2026, 10:30 AM",
        "vendor": "Eastern UP Pharma C&F Syndicate, Gorakhpur",
        "itemsCount": 4,
        "unitsAdded": 300,
        "totalAmount": 41200,
        "status": "Stock Received in Rack"
      }
    ],
    "revenueData": {
      "todaySales": 16500,
      "monthlyGross": 480000,
      "lastMonthGross": 440000,
      "avgGrossMarginPercent": 22,
      "totalOrdersThisMonth": 580,
      "digitalSplitPercent": 70,
      "cashSplitPercent": 30,
      "gstCollectedMonthly": 57600,
      "monthlyHistory": [
        {
          "month": "Aug",
          "revenue": 410000,
          "digital": 270000,
          "cash": 140000
        },
        {
          "month": "Sep",
          "revenue": 440000,
          "digital": 295000,
          "cash": 145000
        },
        {
          "month": "Oct (Current)",
          "revenue": 480000,
          "digital": 336000,
          "cash": 144000
        }
      ],
      "paymentChannels": {
        "upi": 60,
        "cards": 10,
        "cash": 30
      },
      "transactions": [
        {
          "id": "BILL-APT-1101",
          "date": "08 Oct 2026, 03:10 PM",
          "patientName": "Chandra Shekhar Shukla",
          "patientAge": "49",
          "docName": "Dr. Rajeshwar Mishra, MD",
          "docReg": "UPMC-M-28910",
          "rxId": "RX-APT-H1-1102",
          "medId": "med-atm-01",
          "medName": "Augmentin 625 Duo Tablet",
          "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
          "batchNo": "BAT-AUG-5501",
          "expiryDate": "2027-08-31",
          "schedule": "Schedule H",
          "quantity": 2,
          "unit": "Strips (10 tabs)",
          "mrp": 220,
          "totalBill": 440.00,
          "mode": "UPI",
          "pharmacistName": "Apoorva Tripathi"
        }
      ]
    }
  },
  {
    "id": "store-up-008",
    "subdomain": "kapoor-medical-store",
    "slug": "kapoor-medicos",
    "slugAliases": [
      "kapoor-medicos",
      "kapoor-medical-store",
      "kapoor-chemist",
      "kapoor-medicos-deoria",
      "pharmacy-kapoor-medicos"
    ],
    "name": "Kapoor Medicos",
    "alternateNames": [
      "Kapoor Medical Store",
      "कपूर मेडिकोज",
      "Kapoor Chemist Deoria"
    ],
    "district": "Deoria",
    "city": "Deoria",
    "address": "Station Road, Near Railway Station, Deoria, Uttar Pradesh - 274001",
    "mapsUrl": "https://maps.google.com/?q=Kapoor+Medicos+Station+Road+Deoria",
    "phone": "+91 94152 77889",
    "whatsapp": "+919415277889",
    "email": "contact@kapoor-medicos.in",
    "ownerName": "Dr. Rakesh Kapoor",
    "license20": "UP/DEO/2023/20/4182",
    "license21": "UP/DEO/2023/21/4183",
    "gstin": "09AABCK8899M1Z3",
    "establishedYear": "2005",
    "operatingHours": "08:00 AM - 10:30 PM (Emergency 24x7)",
    "is24x7": true,
    "status": "Verified",
    "photoUrl": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
    "galleryPhotos": [
      {
        "id": "gal-kap-01",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=80",
        "title": "Storefront & Main Signboard",
        "category": "Exterior & Front",
        "tag": "Store Front",
        "isPrimary": true
      },
      {
        "id": "gal-kap-02",
        "url": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
        "title": "Interior Medicine Racks & Prescription Bays",
        "category": "Medicine Racks",
        "tag": "Medicine Racks",
        "isPrimary": false
      },
      {
        "id": "gal-kap-03",
        "url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80",
        "title": "Dispensing Counter & Digital POS Billing",
        "category": "Dispensing & Billing",
        "tag": "Dispensing Counter",
        "isPrimary": false
      },
      {
        "id": "gal-kap-04",
        "url": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=1200&q=80",
        "title": "2-8°C Cold Chain Refrigerator Vault",
        "category": "Cold Storage",
        "tag": "Cold Storage",
        "isPrimary": false
      },
      {
        "id": "gal-kap-05",
        "url": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
        "title": "Signboard & Front Entrance",
        "category": "Signage & Entrance",
        "tag": "Signboard",
        "isPrimary": false
      },
      {
        "id": "gal-kap-06",
        "url": "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1200&q=80",
        "title": "Pharmacist Consultation Desk & Licensure Display",
        "category": "Consultation & Licensure",
        "tag": "Licensure Wall",
        "isPrimary": false
      }
    ],
    "rating": 4.9,
    "adminUsername": "kapoor-medicos",
    "isViewOnly": false,
    "staff": [
      {
        "id": "st-kap-001",
        "name": "Dr. Rakesh Kapoor",
        "role": "Chief Pharmacist & Store Owner",
        "uppcRegNo": "UPPC-PH-38910",
        "qualification": "B.Pharm, R.Ph (UP)",
        "regDate": "2012-07-15",
        "validUpto": "2032-07-14",
        "phone": "+91 94152 77889",
        "shift": "General Shift / 24x7 Emergency",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-kap-001",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-9912",
        "expiryDate": "2027-08-31",
        "schedule": "Schedule H",
        "quantity": 100,
        "unit": "Strips (10 tabs)",
        "mrp": 220.00,
        "purchaseRate": 165.00,
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 25,
        "freeScheme": "+1"
      },
      {
        "id": "med-kap-002",
        "name": "Dolo 650 Tablet",
        "saltName": "Paracetamol IP 650mg",
        "manufacturer": "Micro Labs Ltd",
        "batchNo": "BAT-DOL-3310",
        "expiryDate": "2028-11-30",
        "schedule": "OTC",
        "quantity": 150,
        "unit": "Strips (15 tabs)",
        "mrp": 34.00,
        "purchaseRate": 24.50,
        "rackLocation": "Rack A-02",
        "minAlertThreshold": 30,
        "freeScheme": ""
      },
      {
        "id": "med-kap-003",
        "name": "Azithral 500 Tablet",
        "saltName": "Azithromycin IP 500mg",
        "manufacturer": "Alembic Pharmaceuticals Ltd",
        "batchNo": "BAT-AZI-8801",
        "expiryDate": "2027-10-31",
        "schedule": "Schedule H",
        "quantity": 80,
        "unit": "Strips (5 tabs)",
        "mrp": 122.00,
        "purchaseRate": 89.00,
        "rackLocation": "Rack A-03",
        "minAlertThreshold": 20,
        "freeScheme": "+1"
      },
      {
        "id": "med-kap-004",
        "name": "Pan-D Capsule",
        "saltName": "Pantoprazole 40mg + Domperidone 30mg SR",
        "manufacturer": "Alkem Laboratories Ltd",
        "batchNo": "BAT-PAN-6012",
        "expiryDate": "2028-05-31",
        "schedule": "Schedule H",
        "quantity": 110,
        "unit": "Strips (15 caps)",
        "mrp": 199.00,
        "purchaseRate": 145.00,
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 25,
        "freeScheme": ""
      },
      {
        "id": "med-kap-005",
        "name": "Electral Oral Rehydration Salts",
        "saltName": "WHO Formula Oral Electrolyte Powder (21.8g)",
        "manufacturer": "FDC Ltd",
        "batchNo": "BAT-ELC-1090",
        "expiryDate": "2028-09-30",
        "schedule": "OTC",
        "quantity": 200,
        "unit": "Sachets (21.8g)",
        "mrp": 22.00,
        "purchaseRate": 15.00,
        "rackLocation": "Rack B-02",
        "minAlertThreshold": 40,
        "freeScheme": "+2"
      },
      {
        "id": "med-kap-006",
        "name": "Montek-LC Tablet",
        "saltName": "Montelukast 10mg + Levocetirizine 5mg",
        "manufacturer": "Sun Pharmaceutical Industries Ltd",
        "batchNo": "BAT-MLC-4421",
        "expiryDate": "2027-12-31",
        "schedule": "Schedule H",
        "quantity": 90,
        "unit": "Strips (10 tabs)",
        "mrp": 178.00,
        "purchaseRate": 128.00,
        "rackLocation": "Rack B-03",
        "minAlertThreshold": 20,
        "freeScheme": ""
      }
    ],
    "revenueData": {
      "todaySales": 21500,
      "monthlyGross": 520000,
      "lastMonthGross": 490000,
      "avgGrossMarginPercent": 23.5,
      "totalOrdersThisMonth": 640,
      "digitalSplitPercent": 72,
      "cashSplitPercent": 28,
      "gstCollectedMonthly": 62400,
      "monthlyHistory": [
        { "month": "Aug", "revenue": 470000, "digital": 330000, "cash": 140000 },
        { "month": "Sep", "revenue": 490000, "digital": 350000, "cash": 140000 },
        { "month": "Oct (Current)", "revenue": 520000, "digital": 374400, "cash": 145600 }
      ],
      "paymentChannels": { "upi": 62, "cards": 10, "cash": 28 },
      "transactions": []
    },
    "prescriptions": [],
    "scheduleH1Register": [],
    "staffDutyLog": [],
    "purchaseExpenses": []
  },
  {
    "id": "store-up-2112",
    "subdomain": "ajay",
    "slug": "ajay-medicines-deoria",
    "slugAliases": [
      "ajay",
      "ajay-medicines",
      "ajay-deoria",
      "ajay-medicines-deoria",
      "pharmacy-ajay-medicines-deoria"
    ],
    "name": "Ajay Medicines, Deoria",
    "district": "Deoria",
    "city": "Deoria",
    "address": "Civil Lines, Deoria, Uttar Pradesh - 274001",
    "mapsUrl": "",
    "phone": "+91 85967 49685",
    "whatsapp": "+918596749685",
    "email": "akhilenterprises146@gmail.com",
    "ownerName": "Abhijit",
    "license20": "UP/DEO/2026/20/1203",
    "license21": "UP/DEO/2026/21/1203",
    "gstin": "09AJAYM2112M1Z8",
    "establishedYear": "2026",
    "operatingHours": "08:00 AM - 10:30 PM",
    "is24x7": false,
    "photoUrl": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
    "galleryPhotos": [
      {
        "id": "gp-1794331622112-1",
        "tag": "Store Front",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
        "title": "Storefront & Main Signboard",
        "caption": "Ajay Medicines, Deoria, Deoria",
        "isPrimary": true
      }
    ],
    "status": "Verified",
    "rating": 4.9,
    "staff": [
      {
        "id": "st-1794331622112-1",
        "name": "Abhijit",
        "role": "Registered Pharmacist & Incharge",
        "uppcRegNo": "UPPC-PH-5269131",
        "qualification": "B.Pharm, R.Ph (UP)",
        "regDate": "2022-04-12",
        "validUpto": "2032-12-31",
        "phone": "+91 85967 49685",
        "shift": "General Shift / 24x7 Emergency",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-1794331622112-1",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-5501",
        "expiryDate": "2027-08-31",
        "schedule": "Schedule H",
        "quantity": 80,
        "unit": "Strips (10 tabs)",
        "mrp": 220.00,
        "purchaseRate": 165.00,
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 25,
        "freeScheme": ""
      },
      {
        "id": "med-1794331622112-2",
        "name": "Paracetamol 650mg",
        "saltName": "Paracetamol IP 650mg",
        "manufacturer": "Generic Pharma",
        "batchNo": "BAT-GEN-101",
        "expiryDate": "2028-12-31",
        "schedule": "OTC",
        "quantity": 100,
        "unit": "Strips (10 tabs)",
        "mrp": 30.00,
        "purchaseRate": 20.00,
        "rackLocation": "Rack A-02",
        "minAlertThreshold": 20,
        "freeScheme": ""
      },
      {
        "id": "med-1794331622112-3",
        "name": "Azithromycin 500mg Tablet",
        "saltName": "Azithromycin IP 500mg",
        "manufacturer": "Cipla Ltd",
        "batchNo": "BAT-AZI-901",
        "expiryDate": "2027-11-30",
        "schedule": "Schedule H",
        "quantity": 60,
        "unit": "Strips (5 tabs)",
        "mrp": 115.00,
        "purchaseRate": 85.00,
        "rackLocation": "Rack A-03",
        "minAlertThreshold": 15,
        "freeScheme": ""
      },
      {
        "id": "med-1794331622112-4",
        "name": "ORS Electrolyte Powder",
        "saltName": "Oral Rehydration Salts WHO Formula",
        "manufacturer": "FDC Ltd",
        "batchNo": "BAT-ORS-304",
        "expiryDate": "2028-06-30",
        "schedule": "OTC",
        "quantity": 150,
        "unit": "Sachets (21.8g)",
        "mrp": 21.50,
        "purchaseRate": 14.00,
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 30,
        "freeScheme": ""
      }
    ],
    "revenueData": {
      "todaySales": 18500,
      "monthlyGross": 420000,
      "lastMonthGross": 390000,
      "avgGrossMarginPercent": 24.0,
      "totalOrdersThisMonth": 510,
      "digitalSplitPercent": 68,
      "cashSplitPercent": 32,
      "gstCollectedMonthly": 50400,
      "monthlyHistory": [
        { "month": "Aug", "revenue": 370000, "digital": 250000, "cash": 120000 },
        { "month": "Sep", "revenue": 390000, "digital": 265000, "cash": 125000 },
        { "month": "Oct (Current)", "revenue": 420000, "digital": 285600, "cash": 134400 }
      ],
      "paymentChannels": { "upi": 60, "cards": 8, "cash": 32 },
      "transactions": []
    },
    "prescriptions": [],
    "scheduleH1Register": [],
    "staffDutyLog": [],
    "purchaseExpenses": []
  },
  {
    "id": "store-up-6434",
    "subdomain": "rajeev-medicos-deoria",
    "slug": "rajeev-medicos",
    "slugAliases": [
      "rajeev-medicos",
      "rajeev-medicos-deoria",
      "pharmacy-rajeev-medicos"
    ],
    "name": "Rajeev Medicos",
    "district": "Deoria",
    "city": "Deoria",
    "address": "Kasia Road, Deoria, Uttar Pradesh - 274001",
    "mapsUrl": "https://maps.google.com/?q=Rajeev+Medicos+Kasia+Road+Deoria+Uttar+Pradesh+274001",
    "phone": "+91 78977 88888",
    "whatsapp": "+917897788888",
    "email": "rajeev@medicos.com",
    "ownerName": "Anil Verma",
    "license20": "UP/KUS/2024/20/1212",
    "license21": "UP/KUS/2024/21/1212",
    "gstin": "09BBZPV1920K1ZX",
    "establishedYear": "2024",
    "operatingHours": "08:00 AM - 10:30 PM",
    "is24x7": true,
    "customServices": [
      "24x7 Emergency Kasia Road Medicine Delivery",
      "Cold Chain Insulin & Critical Vaccine Storage",
      "Free Blood Pressure & Glucose Screening",
      "Direct WhatsApp Prescription Fulfillment",
      "Form 20/21 Certified Statutory Quality Assured"
    ],
    "extraNotes": "Rajeev Medicos is a premier UPPC & FSDA licensed retail pharmacy conveniently located on Kasia Road, Deoria, serving the greater Kasia-Deoria medical corridor with 24x7 genuine medicines, temperature-controlled biological storage, and emergency bedside delivery.",
    "photoUrl": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
    "galleryPhotos": [
      {
        "id": "gp-1794329306435-1",
        "tag": "Store Front",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
        "title": "Storefront & Main Signboard",
        "caption": "Rajeev Medicos, Kasia Road, Deoria",
        "isPrimary": true
      }
    ],
    "status": "Verified",
    "rating": 4.9,
    "staff": [
      {
        "id": "st-1794329306435-1",
        "name": "Anil Verma",
        "role": "Registered Pharmacist & Incharge",
        "uppcRegNo": "UPPC-PH-49210",
        "qualification": "D.Pharm, R.Ph (UP)",
        "regDate": "2022-04-12",
        "validUpto": "2032-12-31",
        "phone": "+91 78977 88888",
        "shift": "General Shift / 24x7 Emergency",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-1794329306435-1",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-5501",
        "expiryDate": "2027-08-31",
        "schedule": "Schedule H",
        "quantity": 80,
        "unit": "Strips (10 tabs)",
        "mrp": 220.00,
        "purchaseRate": 165.00,
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 25,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-2",
        "name": "Pantocid DSR Capsule",
        "saltName": "Pantoprazole 40mg + Domperidone 30mg SR",
        "manufacturer": "Sun Pharmaceutical Industries",
        "batchNo": "BAT-PNT-8812",
        "expiryDate": "2027-10-31",
        "schedule": "Schedule H",
        "quantity": 120,
        "unit": "Strips (10 caps)",
        "mrp": 195.00,
        "purchaseRate": 142.00,
        "rackLocation": "Rack A-02",
        "minAlertThreshold": 20,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-3",
        "name": "Telma 40mg Tablet",
        "saltName": "Telmisartan IP 40mg",
        "manufacturer": "Glenmark Pharmaceuticals",
        "batchNo": "BAT-TEL-4402",
        "expiryDate": "2028-03-31",
        "schedule": "Schedule H",
        "quantity": 95,
        "unit": "Strips (15 tabs)",
        "mrp": 145.00,
        "purchaseRate": 105.00,
        "rackLocation": "Rack A-03",
        "minAlertThreshold": 15,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-4",
        "name": "Glycomet GP 1 Tablet",
        "saltName": "Glimepiride 1mg + Metformin 500mg SR",
        "manufacturer": "USV Private Limited",
        "batchNo": "BAT-GLY-2190",
        "expiryDate": "2027-12-31",
        "schedule": "Schedule H",
        "quantity": 110,
        "unit": "Strips (15 tabs)",
        "mrp": 138.00,
        "purchaseRate": 98.00,
        "rackLocation": "Rack B-01",
        "minAlertThreshold": 20,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-5",
        "name": "Dolo 650mg Tablet",
        "saltName": "Paracetamol IP 650mg",
        "manufacturer": "Micro Labs Ltd",
        "batchNo": "BAT-DLO-9931",
        "expiryDate": "2028-11-30",
        "schedule": "OTC",
        "quantity": 250,
        "unit": "Strips (15 tabs)",
        "mrp": 33.50,
        "purchaseRate": 22.00,
        "rackLocation": "Rack B-02",
        "minAlertThreshold": 40,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-6",
        "name": "Azithral 500mg Tablet",
        "saltName": "Azithromycin IP 500mg",
        "manufacturer": "Alembic Pharmaceuticals",
        "batchNo": "BAT-AZT-7043",
        "expiryDate": "2027-09-30",
        "schedule": "Schedule H",
        "quantity": 70,
        "unit": "Strips (5 tabs)",
        "mrp": 128.00,
        "purchaseRate": 92.00,
        "rackLocation": "Rack B-03",
        "minAlertThreshold": 15,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-7",
        "name": "Montair LC Tablet",
        "saltName": "Montelukast 10mg + Levocetirizine 5mg",
        "manufacturer": "Cipla Ltd",
        "batchNo": "BAT-MNT-3391",
        "expiryDate": "2028-01-31",
        "schedule": "Schedule H",
        "quantity": 85,
        "unit": "Strips (10 tabs)",
        "mrp": 182.00,
        "purchaseRate": 130.00,
        "rackLocation": "Rack C-01",
        "minAlertThreshold": 20,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-8",
        "name": "Asthalin Respules 2.5mg",
        "saltName": "Salbutamol 2.5mg Respirator Solution",
        "manufacturer": "Cipla Ltd",
        "batchNo": "BAT-AST-1120",
        "expiryDate": "2027-08-31",
        "schedule": "Schedule H",
        "quantity": 60,
        "unit": "Packs (5 respules)",
        "mrp": 42.00,
        "purchaseRate": 29.00,
        "rackLocation": "Rack C-02",
        "minAlertThreshold": 15,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-9",
        "name": "Betadine 10% Ointment 20g",
        "saltName": "Povidone Iodine IP 10% w/w",
        "manufacturer": "Win-Medicare Ltd",
        "batchNo": "BAT-BET-6640",
        "expiryDate": "2028-05-31",
        "schedule": "OTC",
        "quantity": 50,
        "unit": "Tubes (20g)",
        "mrp": 125.00,
        "purchaseRate": 88.00,
        "rackLocation": "Rack C-03",
        "minAlertThreshold": 10,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-10",
        "name": "Calpol 250 Peadiatric Suspension",
        "saltName": "Paracetamol 250mg / 5ml Syrup",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-CLP-5021",
        "expiryDate": "2027-10-31",
        "schedule": "OTC",
        "quantity": 65,
        "unit": "Bottles (60ml)",
        "mrp": 54.00,
        "purchaseRate": 38.00,
        "rackLocation": "Rack D-01",
        "minAlertThreshold": 15,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-11",
        "name": "Prolyte ORS Ready Drink 200ml",
        "saltName": "WHO Recommended ORS Liquid Formula (Apple)",
        "manufacturer": "Cipla Health Ltd",
        "batchNo": "BAT-PRL-8821",
        "expiryDate": "2028-04-30",
        "schedule": "OTC",
        "quantity": 120,
        "unit": "Tetrapacks (200ml)",
        "mrp": 33.00,
        "purchaseRate": 23.50,
        "rackLocation": "Rack D-02",
        "minAlertThreshold": 25,
        "freeScheme": ""
      },
      {
        "id": "med-1794329306435-12",
        "name": "Volini Pain Relief Gel 30g",
        "saltName": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate",
        "manufacturer": "Sun Pharmaceutical Industries",
        "batchNo": "BAT-VOL-4419",
        "expiryDate": "2028-09-30",
        "schedule": "OTC",
        "quantity": 45,
        "unit": "Tubes (30g)",
        "mrp": 130.00,
        "purchaseRate": 94.00,
        "rackLocation": "Rack D-03",
        "minAlertThreshold": 10,
        "freeScheme": ""
      }
    ],
    "revenueData": {
      "todaySales": 16500,
      "monthlyGross": 380000,
      "lastMonthGross": 350000,
      "avgGrossMarginPercent": 23.0,
      "totalOrdersThisMonth": 460,
      "digitalSplitPercent": 65,
      "cashSplitPercent": 35,
      "gstCollectedMonthly": 45600,
      "monthlyHistory": [
        { "month": "Aug", "revenue": 330000, "digital": 215000, "cash": 115000 },
        { "month": "Sep", "revenue": 350000, "digital": 230000, "cash": 120000 },
        { "month": "Oct (Current)", "revenue": 380000, "digital": 247000, "cash": 133000 }
      ],
      "paymentChannels": { "upi": 58, "cards": 7, "cash": 35 },
      "transactions": []
    },
    "prescriptions": [],
    "scheduleH1Register": [],
    "staffDutyLog": [],
    "purchaseExpenses": []
  },
  {
    "id": "store-up-5908",
    "subdomain": "tech-deoria",
    "subdomain": "tech-deoria",
    "isDemo": true,
    "slug": "tech",
    "slugAliases": [
      "tech",
      "tech-deoria",
      "pharmacy-tech"
    ],
    "name": "Tech",
    "district": "Agra",
    "city": "Agra",
    "address": "Tech, Agra, Uttar Pradesh",
    "mapsUrl": "",
    "phone": "+91 85858 58585",
    "whatsapp": "+918585858585",
    "email": "contact@tech.com",
    "ownerName": "UP",
    "license20": "UP/AGR/2026/20/5501",
    "license21": "UP/AGR/2026/21/5501",
    "gstin": "09AAACH5501M1Z1",
    "establishedYear": "2026",
    "operatingHours": "08:00 AM - 10:30 PM",
    "is24x7": true,
    "photoUrl": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
    "galleryPhotos": [
      {
        "id": "gp-1793788765912-1",
        "tag": "Store Front",
        "url": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
        "title": "Storefront & Main Signboard",
        "caption": "Tech, Agra",
        "isPrimary": true
      }
    ],
    "status": "Verified",
    "rating": 4.9,
    "staff": [
      {
        "id": "st-1793788765912-1",
        "name": "UP",
        "role": "Registered Pharmacist & Incharge",
        "uppcRegNo": "UPPC-PH-55580",
        "qualification": "B.Pharm, R.Ph (UP)",
        "regDate": "2021-04-12",
        "validUpto": "2031-12-31",
        "phone": "+91 85858 58585",
        "shift": "General Shift / 24x7 Emergency",
        "isAadhaarVerified": true,
        "isOnDuty": true,
        "status": "Active"
      }
    ],
    "stocks": [
      {
        "id": "med-1793788765912-1",
        "name": "Augmentin 625 Duo Tablet",
        "saltName": "Amoxicillin 500mg + Potassium Clavulanate 125mg",
        "manufacturer": "GlaxoSmithKline Pharmaceuticals",
        "batchNo": "BAT-AUG-5501",
        "expiryDate": "2027-08-31",
        "schedule": "Schedule H",
        "quantity": 80,
        "unit": "Strips (10 tabs)",
        "mrp": 220.00,
        "purchaseRate": 165.00,
        "rackLocation": "Rack A-01",
        "minAlertThreshold": 25,
        "freeScheme": ""
      }
    ],
    "revenueData": {
      "todaySales": 14000,
      "monthlyGross": 320000,
      "lastMonthGross": 300000,
      "avgGrossMarginPercent": 22.0,
      "totalOrdersThisMonth": 380,
      "digitalSplitPercent": 70,
      "cashSplitPercent": 30,
      "gstCollectedMonthly": 38400,
      "monthlyHistory": [
        { "month": "Aug", "revenue": 290000, "digital": 200000, "cash": 90000 },
        { "month": "Sep", "revenue": 300000, "digital": 210000, "cash": 90000 },
        { "month": "Oct (Current)", "revenue": 320000, "digital": 224000, "cash": 96000 }
      ],
      "paymentChannels": { "upi": 65, "cards": 5, "cash": 30 },
      "transactions": []
    },
    "prescriptions": [],
    "scheduleH1Register": [],
    "staffDutyLog": [],
    "purchaseExpenses": []
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { INITIAL_STORES_DATA };
}
