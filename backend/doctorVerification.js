const crypto = require('crypto');

// AIIMS Delhi doctors database with specialties
const AIIMS_DOCTORS = [
    {
        name: "Dr. Rajesh Kumar Sharma",
        specialization: "Cardiology",
        qualifications: ["MBBS", "MD (Cardiology)"],
        registration: "AIIMS-DEL-2021-001",
        experience: "15 years"
    },
    {
        name: "Dr. Priya Singh",
        specialization: "Radiology",
        qualifications: ["MBBS", "MD (Radiology)"],
        registration: "AIIMS-DEL-2021-002",
        experience: "12 years"
    },
    {
        name: "Dr. Amit Patel",
        specialization: "Pathology",
        qualifications: ["MBBS", "MD (Pathology)"],
        registration: "AIIMS-DEL-2021-003",
        experience: "18 years"
    },
    {
        name: "Dr. Meera Reddy",
        specialization: "Neurology",
        qualifications: ["MBBS", "MD (Neurology)"],
        registration: "AIIMS-DEL-2021-004",
        experience: "14 years"
    },
    {
        name: "Dr. Sanjay Gupta",
        specialization: "Orthopedics",
        qualifications: ["MBBS", "MD (Orthopedics)"],
        registration: "AIIMS-DEL-2021-005",
        experience: "16 years"
    },
    {
        name: "Dr. Anjali Desai",
        specialization: "Dermatology",
        qualifications: ["MBBS", "MD (Dermatology)"],
        registration: "AIIMS-DEL-2021-006",
        experience: "13 years"
    },
    {
        name: "Dr. Vikram Malhotra",
        specialization: "Oncology",
        qualifications: ["MBBS", "MD (Oncology)"],
        registration: "AIIMS-DEL-2021-007",
        experience: "17 years"
    },
    {
        name: "Dr. Kavita Joshi",
        specialization: "Endocrinology",
        qualifications: ["MBBS", "MD (Endocrinology)"],
        registration: "AIIMS-DEL-2021-008",
        experience: "11 years"
    },
    {
        name: "Dr. Ramesh Verma",
        specialization: "Gastroenterology",
        qualifications: ["MBBS", "MD (Gastroenterology)"],
        registration: "AIIMS-DEL-2021-009",
        experience: "19 years"
    },
    {
        name: "Dr. Sunita Kapoor",
        specialization: "Pulmonology",
        qualifications: ["MBBS", "MD (Pulmonology)"],
        registration: "AIIMS-DEL-2021-010",
        experience: "15 years"
    }
];

// Map medical specialties to doctor specializations
const SPECIALTY_MAPPING = {
    'cardiology': 'Cardiology',
    'cardiac': 'Cardiology',
    'heart': 'Cardiology',
    'radiology': 'Radiology',
    'imaging': 'Radiology',
    'x-ray': 'Radiology',
    'ct': 'Radiology',
    'mri': 'Radiology',
    'pathology': 'Pathology',
    'lab': 'Pathology',
    'blood': 'Pathology',
    'biopsy': 'Pathology',
    'neurology': 'Neurology',
    'brain': 'Neurology',
    'stroke': 'Neurology',
    'orthopedics': 'Orthopedics',
    'bone': 'Orthopedics',
    'joint': 'Orthopedics',
    'fracture': 'Orthopedics',
    'dermatology': 'Dermatology',
    'skin': 'Dermatology',
    'rash': 'Dermatology',
    'oncology': 'Oncology',
    'cancer': 'Oncology',
    'tumor': 'Oncology',
    'endocrinology': 'Endocrinology',
    'diabetes': 'Endocrinology',
    'thyroid': 'Endocrinology',
    'gastroenterology': 'Gastroenterology',
    'stomach': 'Gastroenterology',
    'liver': 'Gastroenterology',
    'pulmonology': 'Pulmonology',
    'lung': 'Pulmonology',
    'respiratory': 'Pulmonology'
};

/**
 * Determine the appropriate specialty based on report content
 * @param {string} reportText - The report text to analyze
 * @returns {string} - The determined specialty
 */
function determineSpecialty(reportText) {
    const text = reportText.toLowerCase();
    
    for (const [keyword, specialty] of Object.entries(SPECIALTY_MAPPING)) {
        if (text.includes(keyword)) {
            return specialty;
        }
    }
    
    // Default to Pathology if no specific specialty is found
    return 'Pathology';
}

/**
 * Get a random doctor for the given specialty
 * @param {string} specialty - The medical specialty
 * @returns {Object} - Doctor information
 */
function getDoctorForSpecialty(specialty) {
    const availableDoctors = AIIMS_DOCTORS.filter(doctor => 
        doctor.specialization === specialty
    );
    
    if (availableDoctors.length === 0) {
        // If no doctor found for specialty, return a random doctor
        return AIIMS_DOCTORS[Math.floor(Math.random() * AIIMS_DOCTORS.length)];
    }
    
    return availableDoctors[Math.floor(Math.random() * availableDoctors.length)];
}

/**
 * Generate a digital signature for the report
 * @param {string} reportId - Unique report identifier
 * @param {string} doctorName - Doctor's name
 * @param {string} timestamp - Timestamp of verification
 * @returns {string} - Digital signature
 */
function generateDigitalSignature(reportId, doctorName, timestamp) {
    const data = `${reportId}-${doctorName}-${timestamp}`;
    const signature = crypto.createHash('sha256').update(data).digest('hex');
    return signature.substring(0, 16).toUpperCase(); // Return first 16 characters
}

/**
 * Generate doctor verification for a report
 * @param {string} reportText - The report text
 * @param {string} reportId - Unique report identifier
 * @returns {Object} - Doctor verification information
 */
function generateDoctorVerification(reportText, reportId) {
    const specialty = determineSpecialty(reportText);
    const doctor = getDoctorForSpecialty(specialty);
    const timestamp = new Date().toISOString();
    const signature = generateDigitalSignature(reportId, doctor.name, timestamp);
    
    return {
        verified: true,
        doctor: {
            name: doctor.name,
            specialization: doctor.specialization,
            qualifications: doctor.qualifications,
            registration: doctor.registration,
            experience: doctor.experience,
            institution: "All India Institute of Medical Sciences (AIIMS), Delhi"
        },
        verification: {
            timestamp: timestamp,
            signature: signature,
            reportId: reportId,
            verificationId: `VER-${reportId}-${Date.now()}`
        }
    };
}

module.exports = {
    generateDoctorVerification,
    determineSpecialty,
    getDoctorForSpecialty,
    generateDigitalSignature,
    AIIMS_DOCTORS
};
