// Complete USeP Curriculums for:
// - CBA (College of Business Administration): BS Accountancy, BSBA Financial Management, BSHM Culinary Arts, BSHM Hotel Admin
// - CAEc (College of Applied Economics): BS Economics (DE, MFE, REE)
// - CT (College of Technology): BS Industrial Technology (Electrical, Electronics, Mechanical)
// Structured per USeP BOR Res. No. 58 s. 2018 / BOR Res. No. 51B s. 2020 and CHED CMOs 27, 17, 62, 32 s. 2017.

function makeBSHM(trackName, trackSubjects) {
  return [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "THC 111", code: "THC 111", title: "Macro Perspective of Tourism and Hospitality", units: 3 },
        { id: "THC 112", code: "THC 112", title: "Risk Management as Applied to Safety, Security and Sanitation", units: 3 },
        { id: "THC 113", code: "THC 113", title: "Philippine Tourism, Geography and Culture", units: 3 },
        { id: "PE 111", code: "PE 111", title: "Movement Enhancement", units: 2 },
        { id: "NSTP 111", code: "NSTP 111", title: "National Service Training Program 1", units: 3 },
      ],
    },
    {
      name: "First Year - 2nd Semester",
      subjects: [
        { id: "GE 114", code: "GE 114", title: "Ethics", units: 3 },
        { id: "GE 216", code: "GE 216", title: "Readings in Philippine History", units: 3 },
        { id: "GE 218", code: "GE 218", title: "Arts Appreciation", units: 3 },
        { id: "THC 121", code: "THC 121", title: "Micro Perspective of Tourism and Hospitality", units: 3 },
        { id: "HPC 121", code: "HPC 121", title: "Kitchen Essentials and Basic Food Preparation", units: 3 },
        { id: "HPC 122", code: "HPC 122", title: "Fundamentals in Lodging Operations", units: 3 },
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "The Life and Works of Rizal", units: 3 },
        { id: "GE 217", code: "GE 217", title: "Science, Technology, and Society", units: 3 },
        { id: "THC 211", code: "THC 211", title: "Quality Service Management in Tourism and Hospitality", units: 3 },
        { id: "HPC 211", code: "HPC 211", title: "Applied Business Tools and Technologies (PMS)", units: 3 },
        { id: "HPC 212", code: "HPC 212", title: "Fundamentals in Food Service Operations", units: 3 },
        { id: "BME 211", code: "BME 211", title: "Operations Management in Tourism and Hospitality", units: 3 },
        { id: "HMFL 211", code: "HMFL 211", title: "Foreign Language 1", units: 3 },
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "GE 319", code: "GE 319", title: "The Contemporary World", units: 3 },
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "THC 221", code: "THC 221", title: "Professional Development and Applied Ethics", units: 3 },
        { id: "THC 222", code: "THC 222", title: "Multicultural Diversity in Workplace for the Tourism Professional", units: 3 },
        { id: "HPC 221", code: "HPC 221", title: "Supply Chain Management in Hospitality Industry", units: 3 },
        { id: "HPC 222", code: "HPC 222", title: "Ergonomics and Facilities Planning for Hospitality Industry", units: 3 },
        { id: "HMFL 222", code: "HMFL 222", title: "Foreign Language 2", units: 3 },
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "THC 311", code: "THC 311", title: "Tourism and Hospitality Marketing", units: 3 },
        { id: "THC 312", code: "THC 312", title: "Legal Aspects in Tourism and Hospitality", units: 3 },
        { id: "BME 311", code: "BME 311", title: "Strategic Management in Tourism and Hospitality", units: 3 },
        { id: "HPC 311", code: "HPC 311", title: "Introduction to Meetings, Incentives, Conferences and Events (MICE)", units: 3 },
        ...trackSubjects.y3s1,
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "THC 321", code: "THC 321", title: "Entrepreneurship in Tourism and Hospitality", units: 3 },
        { id: "HPC 321", code: "HPC 321", title: "Research in Hospitality Management", units: 3 },
        { id: "HPC 322", code: "HPC 322", title: "Financial Management in Hospitality", units: 3 },
        ...trackSubjects.y3s2,
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: "HM 411", code: "HM 411", title: `Hospitality Seminar and Current Trends (${trackName})`, units: 3 },
        { id: "HM 400", code: "HM 400", title: "Undergraduate Thesis / Feasibility Study in Hospitality", units: 3 },
        ...trackSubjects.y4s1,
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: "HM 421", code: "HM 421", title: `Hospitality Management Practicum / Internship (600 hrs) - ${trackName}`, units: 6 },
      ],
    },
  ];
}

function makeBSEconomics(trackLabel, trackSubjects) {
  return [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "GE 216", code: "GE 216", title: "Readings in Philippine History", units: 3 },
        { id: "ECON 111", code: "ECON 111", title: "Introduction to Economics", units: 3 },
        { id: "ECON 112", code: "ECON 112", title: "Algebra and Trigonometry for Economists", units: 3 },
        { id: "PE 111", code: "PE 111", title: "Movement Enhancement", units: 2 },
        { id: "NSTP 111", code: "NSTP 111", title: "National Service Training Program 1", units: 3 },
      ],
    },
    {
      name: "First Year - 2nd Semester",
      subjects: [
        { id: "GE 114", code: "GE 114", title: "Ethics", units: 3 },
        { id: "GE 217", code: "GE 217", title: "Science, Technology, and Society", units: 3 },
        { id: "GE 218", code: "GE 218", title: "Arts Appreciation", units: 3 },
        { id: "ECON 121", code: "ECON 121", title: "Calculus for Economists", units: 3 },
        { id: "ECON 122", code: "ECON 122", title: "Basic Accounting for Economists", units: 3 },
        { id: "ECON 123", code: "ECON 123", title: "Statistical Methods for Economics", units: 3 },
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "The Life and Works of Rizal", units: 3 },
        { id: "GE 319", code: "GE 319", title: "The Contemporary World", units: 3 },
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "ECON 211", code: "ECON 211", title: "Intermediate Microeconomic Theory", units: 3 },
        { id: "ECON 212", code: "ECON 212", title: "Mathematical Economics", units: 3 },
        { id: "ECON 213", code: "ECON 213", title: "Economic Statistics and Probability", units: 3 },
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "ECON 221", code: "ECON 221", title: "Intermediate Macroeconomic Theory", units: 3 },
        { id: "ECON 222", code: "ECON 222", title: "Managerial Economics", units: 3 },
        { id: "ECON 223", code: "ECON 223", title: "History of Economic Thought", units: 3 },
        { id: "ECON 224", code: "ECON 224", title: "Technical Writing for Economists", units: 3 },
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "ECON 311", code: "ECON 311", title: "Econometrics 1", units: 3 },
        { id: "ECON 312", code: "ECON 312", title: "International Economics", units: 3 },
        { id: "ECON 313", code: "ECON 313", title: "Public Economics", units: 3 },
        { id: "ECON 314", code: "ECON 314", title: "Economic Research Methods", units: 3 },
        ...trackSubjects.y3s1,
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "ECON 321", code: "ECON 321", title: "Econometrics 2 (Applied Econometrics)", units: 3 },
        { id: "ECON 322", code: "ECON 322", title: "Project Evaluation and Benefit-Cost Analysis", units: 3 },
        { id: "ECON 323", code: "ECON 323", title: "Economics Elective 1", units: 3 },
        ...trackSubjects.y3s2,
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: "ECON 400-1", code: "ECON 400", title: `Undergraduate Thesis 1 (${trackLabel})`, units: 3 },
        { id: "ECON 411", code: "ECON 411", title: "Seminar in Applied Economics", units: 3 },
        { id: "ECON 412", code: "ECON 412", title: "Economics Elective 2", units: 3 },
        ...trackSubjects.y4s1,
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: "ECON 400-2", code: "ECON 400", title: `Undergraduate Thesis 2 (${trackLabel})`, units: 3 },
        { id: "ECON 421", code: "ECON 421", title: "Economics Practicum / Internship (240 hrs)", units: 6 },
        { id: "ECON 422", code: "ECON 422", title: "Economics Elective 3", units: 3 },
      ],
    },
  ];
}

// Exact USeP College of Technology BS IndTech core (BOR Res. No. 51B, Series of 2020, 173 total units)
function makeBSIndTech(majorCode, majorSubjects) {
  return [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "CS 10", code: "CS 10", title: "Introduction to Information Technology", units: 3 },
        { id: "ID 1", code: "ID 1", title: "Industrial Drawing 1 (CAD 2D)", units: 2 },
        { id: "AST 111", code: "AST 111", title: "Digital Electronics", units: 2 },
        ...majorSubjects.y1s1,
        { id: "PE 111", code: "PE 111", title: "Movement Enhancement", units: 2 },
        { id: "NSTP 111", code: "NSTP 111", title: "National Service Training Program 1", units: 3 },
      ],
    },
    {
      name: "First Year - 2nd Semester",
      subjects: [
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "GE 114", code: "GE 114", title: "Ethics", units: 3 },
        { id: "CS 11", code: "CS 11", title: "Computer Programming 1", units: 3 },
        { id: "ID 2", code: "ID 2", title: "Industrial Drawing 2 (CAD 3D)", units: 2 },
        { id: "AST 121", code: "AST 121", title: "Foreign Language", units: 2 },
        { id: "AST 122", code: "AST 122", title: "Material Science", units: 3 },
        ...majorSubjects.y1s2,
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "Life and Works of Rizal", units: 3 },
        { id: "GE 216", code: "GE 216", title: "Readings in Philippine History", units: 3 },
        { id: "AST 211", code: "AST 211", title: "Pneumatic and Hydraulic Systems", units: 2 },
        { id: "AST 212", code: "AST 212", title: `Programmable Controls for ${majorCode}`, units: 2 },
        { id: "AST 213", code: "AST 213", title: "Differential & Integral Calculus", units: 3 },
        { id: "AST 214", code: "AST 214", title: "Entrepreneurship", units: 3 },
        { id: "IT 211", code: "IT 211", title: "Materials Technology Management", units: 3 },
        ...majorSubjects.y2s1,
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "GE 217", code: "GE 217", title: "Science, Technology, and Society", units: 3 },
        { id: "GE 218", code: "GE 218", title: "Arts Appreciation", units: 3 },
        { id: "AST 221", code: "AST 221", title: "Applied Thermodynamics", units: 2 },
        { id: "AST 222", code: "AST 222", title: "Statistics for Technology", units: 3 },
        { id: "IT 221", code: "IT 221", title: "Manufacturing Technology", units: 3 },
        { id: "IT 222", code: "IT 222", title: "Business Management & Financial Literacy", units: 3 },
        ...majorSubjects.y2s2,
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "GE 319", code: "GE 319", title: "Contemporary World", units: 3 },
        { id: "IT 311", code: "IT 311", title: "Technology Research 1", units: 3 },
        { id: "IT 312", code: "IT 312", title: "Human Resources Management", units: 3 },
        { id: "IT 313", code: "IT 313", title: "Quality Control", units: 3 },
        { id: "IT 314", code: "IT 314", title: "Intellectual Property Rights", units: 3 },
        ...majorSubjects.y3s1,
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "IT 321", code: "IT 321", title: "Industrial Organization & Management Practices", units: 3 },
        { id: "IT 322", code: "IT 322", title: "Industrial Psychology", units: 3 },
        { id: "IT 323", code: "IT 323", title: "Production Management", units: 3 },
        ...majorSubjects.y3s2,
        { id: "TechRes 400-1", code: "TechRes 400", title: "Technology Research 2 (Undergraduate Thesis / Research Project)", units: 2 },
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: "OJT 1", code: "OJT 1", title: "Supervised Industrial Training 1 (540 hrs)", units: 10 },
        { id: "TechRes 400-2", code: "TechRes 400", title: "Technology Research 2 (Undergraduate Thesis / Research Project)", units: 2 },
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: "OJT 2", code: "OJT 2", title: "Supervised Industrial Training 2 (540 hrs)", units: 10 },
        { id: "TechRes 400-3", code: "TechRes 400", title: "Technology Research 2 (Undergraduate Thesis / Research Project)", units: 2 },
      ],
    },
  ];
}

export const CBA_CAEC_CT_CURRICULUMS = {
  // === COLLEGE OF BUSINESS ADMINISTRATION (CBA) ===
  "BS in Accountancy": [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "GE 216", code: "GE 216", title: "Readings in Philippine History", units: 3 },
        { id: "AE 111", code: "AE 111", title: "Financial Accounting and Reporting", units: 6 },
        { id: "BA 111", code: "BA 111", title: "Managerial Economics", units: 3 },
        { id: "PE 111", code: "PE 111", title: "Movement Enhancement", units: 2 },
        { id: "NSTP 111", code: "NSTP 111", title: "National Service Training Program 1", units: 3 },
      ],
    },
    {
      name: "First Year - 2nd Semester",
      subjects: [
        { id: "GE 114", code: "GE 114", title: "Ethics", units: 3 },
        { id: "GE 217", code: "GE 217", title: "Science, Technology, and Society", units: 3 },
        { id: "GE 218", code: "GE 218", title: "Arts Appreciation", units: 3 },
        { id: "AE 121", code: "AE 121", title: "Conceptual Framework and Accounting Standards", units: 3 },
        { id: "AE 122", code: "AE 122", title: "Intermediate Accounting 1", units: 6 },
        { id: "AE 123", code: "AE 123", title: "Law on Obligations and Contracts", units: 3 },
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "The Life and Works of Rizal", units: 3 },
        { id: "GE 319", code: "GE 319", title: "The Contemporary World", units: 3 },
        { id: "AE 211", code: "AE 211", title: "Intermediate Accounting 2", units: 6 },
        { id: "AE 212", code: "AE 212", title: "Cost Accounting and Control", units: 3 },
        { id: "AE 213", code: "AE 213", title: "Business Laws and Regulations (Partnerships & Corporations)", units: 3 },
        { id: "AE 214", code: "AE 214", title: "Income Taxation", units: 3 },
        { id: "BA 211", code: "BA 211", title: "Operations Management and TQM", units: 3 },
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "AE 221", code: "AE 221", title: "Intermediate Accounting 3", units: 3 },
        { id: "AE 222", code: "AE 222", title: "Financial Management", units: 3 },
        { id: "AE 223", code: "AE 223", title: "Strategic Cost Management", units: 3 },
        { id: "AE 224", code: "AE 224", title: "Business and Transfer Taxation", units: 3 },
        { id: "AE 225", code: "AE 225", title: "Regulatory Framework and Legal Issues in Business", units: 3 },
        { id: "AE 226", code: "AE 226", title: "IT Application Tools in Business", units: 3 },
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "AE 311", code: "AE 311", title: "Accounting for Special Transactions", units: 3 },
        { id: "AE 312", code: "AE 312", title: "Accounting for Government and Non-Profit Organizations", units: 3 },
        { id: "AE 313", code: "AE 313", title: "Governance, Business Ethics, Risk Management and Internal Control", units: 3 },
        { id: "AE 314", code: "AE 314", title: "Auditing and Assurance Principles", units: 3 },
        { id: "AE 315", code: "AE 315", title: "Strategic Business Analysis", units: 3 },
        { id: "AE 316", code: "AE 316", title: "Accounting Information Systems", units: 3 },
        { id: "BA 311", code: "BA 311", title: "International Business and Trade", units: 3 },
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "AE 321", code: "AE 321", title: "Accounting for Business Combinations", units: 3 },
        { id: "AE 322", code: "AE 322", title: "Auditing and Assurance: Concepts and Applications 1", units: 3 },
        { id: "AE 323", code: "AE 323", title: "Financial Markets", units: 3 },
        { id: "AE 324", code: "AE 324", title: "Economic Development", units: 3 },
        { id: "AE 325", code: "AE 325", title: "Statistical Analysis with Software Application", units: 3 },
        { id: "AE 326", code: "AE 326", title: "Accounting Research Methods", units: 3 },
        { id: "AE 327", code: "AE 327", title: "Professional Elective 1 (Valuation Concepts & Methods)", units: 3 },
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: "AE 411", code: "AE 411", title: "Auditing and Assurance: Concepts and Applications 2", units: 3 },
        { id: "AE 412", code: "AE 412", title: "Auditing and Assurance: Specialized Industries", units: 3 },
        { id: "AE 413", code: "AE 413", title: "Auditing in a CIS Environment", units: 3 },
        { id: "AE 414", code: "AE 414", title: "Accounting Research / Thesis", units: 3 },
        { id: "AE 415", code: "AE 415", title: "Integrated Review 1 (FAR & AFAR)", units: 6 },
        { id: "AE 416", code: "AE 416", title: "Professional Elective 2 (Updates in Financial Reporting Standards)", units: 3 },
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: "AE 421", code: "AE 421", title: "Accountancy Internship / Practicum (400 hrs)", units: 6 },
        { id: "AE 422", code: "AE 422", title: "Integrated Review 2 (Auditing & MAS)", units: 6 },
        { id: "AE 423", code: "AE 423", title: "Integrated Review 3 (Taxation & RFBT)", units: 6 },
      ],
    },
  ],

  "BS in Business Administration (Financial Management)": [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "GE 216", code: "GE 216", title: "Readings in Philippine History", units: 3 },
        { id: "BA 111", code: "BA 111", title: "Basic Microeconomics", units: 3 },
        { id: "BA 112", code: "BA 112", title: "Fundamentals of Accounting", units: 3 },
        { id: "PE 111", code: "PE 111", title: "Movement Enhancement", units: 2 },
        { id: "NSTP 111", code: "NSTP 111", title: "National Service Training Program 1", units: 3 },
      ],
    },
    {
      name: "First Year - 2nd Semester",
      subjects: [
        { id: "GE 114", code: "GE 114", title: "Ethics", units: 3 },
        { id: "GE 217", code: "GE 217", title: "Science, Technology, and Society", units: 3 },
        { id: "GE 218", code: "GE 218", title: "Arts Appreciation", units: 3 },
        { id: "BA 121", code: "BA 121", title: "Basic Macroeconomics", units: 3 },
        { id: "BA 122", code: "BA 122", title: "Income Taxation", units: 3 },
        { id: "BA 123", code: "BA 123", title: "Business Statistics", units: 3 },
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "The Life and Works of Rizal", units: 3 },
        { id: "GE 319", code: "GE 319", title: "The Contemporary World", units: 3 },
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "BA 211", code: "BA 211", title: "Business Law (Obligations and Contracts)", units: 3 },
        { id: "BA 212", code: "BA 212", title: "Human Resource Management", units: 3 },
        { id: "FM 211", code: "FM 211", title: "Financial Management", units: 3 },
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "BA 221", code: "BA 221", title: "Operations Management (TQM)", units: 3 },
        { id: "BA 222", code: "BA 222", title: "Good Governance and Social Responsibility", units: 3 },
        { id: "FM 221", code: "FM 221", title: "Financial Analysis and Reporting", units: 3 },
        { id: "FM 222", code: "FM 222", title: "Banking and Financial Institutions", units: 3 },
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "BA 311", code: "BA 311", title: "International Business and Trade", units: 3 },
        { id: "FM 311", code: "FM 311", title: "Monetary Policy and Central Banking", units: 3 },
        { id: "FM 312", code: "FM 312", title: "Investment and Portfolio Management", units: 3 },
        { id: "FM 313", code: "FM 313", title: "Credit and Collection", units: 3 },
        { id: "FM 314", code: "FM 314", title: "Capital Markets", units: 3 },
        { id: "FM Elec 1", code: "FM Elec 1", title: "Financial Management Elective 1 (Public Finance)", units: 3 },
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "BA 321", code: "BA 321", title: "Business Research", units: 3 },
        { id: "BA 322", code: "BA 322", title: "Strategic Management", units: 3 },
        { id: "FM 321", code: "FM 321", title: "Security Analysis and Risk Management", units: 3 },
        { id: "FM 322", code: "FM 322", title: "Special Topics in Financial Management", units: 3 },
        { id: "FM Elec 2", code: "FM Elec 2", title: "Financial Management Elective 2 (Treasury Management)", units: 3 },
        { id: "FM Elec 3", code: "FM Elec 3", title: "Financial Management Elective 3 (Cooperative Management)", units: 3 },
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: "BA 411", code: "BA 411", title: "Feasibility Study", units: 3 },
        { id: "FM 411", code: "FM 411", title: "Strategic Financial Management", units: 3 },
        { id: "FM 412", code: "FM 412", title: "Financial Controllership and Budgeting", units: 3 },
        { id: "FM Elec 4", code: "FM Elec 4", title: "Financial Management Elective 4 (Personal Finance)", units: 3 },
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: "FM 421", code: "FM 421", title: "Financial Management Practicum / Internship (600 hrs)", units: 6 },
      ],
    },
  ],

  "BS in Hospitality Management (Culinary Arts Management)": makeBSHM("Culinary Arts Management", {
    y3s1: [
      { id: "CAM 311", code: "CAM 311", title: "Culinary Nutrition and Menu Planning", units: 3 },
      { id: "CAM 312", code: "CAM 312", title: "Bread and Pastry Production", units: 3 },
    ],
    y3s2: [
      { id: "CAM 321", code: "CAM 321", title: "Asian and International Cuisine", units: 3 },
      { id: "CAM 322", code: "CAM 322", title: "Bar and Beverage Management", units: 3 },
      { id: "CAM 323", code: "CAM 323", title: "Garde Manger and Food Styling", units: 3 },
    ],
    y4s1: [
      { id: "CAM 411", code: "CAM 411", title: "Catering and Banquet Operations", units: 3 },
      { id: "CAM 412", code: "CAM 412", title: "Restaurant Concept and Kitchen Management", units: 3 },
    ],
  }),

  "BS in Hospitality Management (Hotel Administration)": makeBSHM("Hotel Administration", {
    y3s1: [
      { id: "HA 311", code: "HA 311", title: "Front Office Operations and Management", units: 3 },
      { id: "HA 312", code: "HA 312", title: "Housekeeping Operations and Procedures", units: 3 },
    ],
    y3s2: [
      { id: "HA 321", code: "HA 321", title: "Resort and Club Management", units: 3 },
      { id: "HA 322", code: "HA 322", title: "Revenue and Yield Management in Hotels", units: 3 },
      { id: "HA 323", code: "HA 323", title: "Hotel Sales and Guest Relations", units: 3 },
    ],
    y4s1: [
      { id: "HA 411", code: "HA 411", title: "Property and Asset Management for Hotels", units: 3 },
      { id: "HA 412", code: "HA 412", title: "International Hotel Operations", units: 3 },
    ],
  }),

  // === COLLEGE OF APPLIED ECONOMICS (CAEc) ===
  "BS in Economics (Development Economics)": makeBSEconomics("Development Economics", {
    y3s1: [
      { id: "DE 311", code: "DE 311", title: "Economic Development Theory and Policy", units: 3 },
      { id: "DE 312", code: "DE 312", title: "Agricultural and Rural Development", units: 3 },
    ],
    y3s2: [
      { id: "DE 321", code: "DE 321", title: "Poverty, Inequality and Human Capital Economics", units: 3 },
      { id: "DE 322", code: "DE 322", title: "Urban and Regional Economics", units: 3 },
      { id: "DE 323", code: "DE 323", title: "Health and Education Economics", units: 3 },
    ],
    y4s1: [
      { id: "DE 411", code: "DE 411", title: "Development Planning and Impact Evaluation", units: 3 },
      { id: "DE 412", code: "DE 412", title: "Labor and Human Resource Economics", units: 3 },
    ],
  }),

  "BS in Economics (Monetary and Financial Economics)": makeBSEconomics("Monetary and Financial Economics", {
    y3s1: [
      { id: "MFE 311", code: "MFE 311", title: "Money, Banking, and Financial Markets", units: 3 },
      { id: "MFE 312", code: "MFE 312", title: "Financial Economics", units: 3 },
    ],
    y3s2: [
      { id: "MFE 321", code: "MFE 321", title: "Central Banking and Monetary Policy", units: 3 },
      { id: "MFE 322", code: "MFE 322", title: "International Finance and Open Economy Macroeconomics", units: 3 },
      { id: "MFE 323", code: "MFE 323", title: "Investment and Portfolio Analysis", units: 3 },
    ],
    y4s1: [
      { id: "MFE 411", code: "MFE 411", title: "Financial Econometrics and Forecasting", units: 3 },
      { id: "MFE 412", code: "MFE 412", title: "Risk Management and Financial Derivatives", units: 3 },
    ],
  }),

  "BS in Economics (Resource and Environmental Economics)": makeBSEconomics("Resource and Environmental Economics", {
    y3s1: [
      { id: "REE 311", code: "REE 311", title: "Environmental Economics", units: 3 },
      { id: "REE 312", code: "REE 312", title: "Natural Resource Economics", units: 3 },
    ],
    y3s2: [
      { id: "REE 321", code: "REE 321", title: "Environmental Valuation Methods", units: 3 },
      { id: "REE 322", code: "REE 322", title: "Energy and Climate Change Economics", units: 3 },
      { id: "REE 323", code: "REE 323", title: "Ecological Economics and Sustainability", units: 3 },
    ],
    y4s1: [
      { id: "REE 411", code: "REE 411", title: "Environmental Policy and Resource Governance", units: 3 },
      { id: "REE 412", code: "REE 412", title: "Water, Land, and Forestry Resource Economics", units: 3 },
    ],
  }),

  // === COLLEGE OF TECHNOLOGY (CT) ===
  "BS in Industrial Technology (Major in Electrical Technology)": makeBSIndTech("Electrical Technology", {
    y1s1: [
      { id: "ET 111", code: "ET 111", title: "Occupational Health & Safety", units: 2 },
      { id: "ET 112", code: "ET 112", title: "DC/AC Circuits and Electrical Measurements", units: 3 },
    ],
    y1s2: [
      { id: "ET 121", code: "ET 121", title: "Residential and Commercial Wiring Installation", units: 3 },
      { id: "ET 122", code: "ET 122", title: "Electrical Machines 1 (Transformers & DC Machines)", units: 3 },
    ],
    y2s1: [
      { id: "ET 211", code: "ET 211", title: "Electrical Machines 2 (AC Motors & Generators)", units: 2 },
      { id: "ET 212", code: "ET 212", title: "Industrial Motor Control and Switchgear", units: 3 },
    ],
    y2s2: [
      { id: "ET 221", code: "ET 221", title: "Philippine Electrical Code and Illumination Design", units: 3 },
      { id: "ET 222", code: "ET 222", title: "Power Distribution and Substation Systems", units: 2 },
    ],
    y3s1: [
      { id: "ET 311", code: "ET 311", title: "Programmable Logic Controllers (PLC) and Automation", units: 3 },
      { id: "ET 312", code: "ET 312", title: "Renewable Energy and Solar PV Systems", units: 3 },
    ],
    y3s2: [
      { id: "ET 321", code: "ET 321", title: "Electrical Shop Management and Estimating", units: 2 },
      { id: "ET 322", code: "ET 322", title: "Power Electronics and Variable Frequency Drives", units: 3 },
      { id: "ET 323", code: "ET 323", title: "Electrical Troubleshooting and Preventive Maintenance", units: 3 },
    ],
  }),

  "BS in Industrial Technology (Major in Electronics Technology)": makeBSIndTech("Electronics Technology", {
    y1s1: [
      { id: "ELT 111", code: "ELT 111", title: "Occupational Health & Safety", units: 2 },
      { id: "ELT 112", code: "ELT 112", title: "Electronic Devices and Circuit Fundamentals", units: 3 },
    ],
    y1s2: [
      { id: "ELT 121", code: "ELT 121", title: "Analog Electronics and Power Supply Systems", units: 3 },
      { id: "ELT 122", code: "ELT 122", title: "Electronic Instrumentation and PCB Fabrication", units: 3 },
    ],
    y2s1: [
      { id: "ELT 211", code: "ELT 211", title: "Audio and Video Consumer Electronics Servicing", units: 2 },
      { id: "ELT 212", code: "ELT 212", title: "Microcontrollers and Embedded Systems", units: 3 },
    ],
    y2s2: [
      { id: "ELT 221", code: "ELT 221", title: "Industrial Electronics and Sensor Interfacing", units: 3 },
      { id: "ELT 222", code: "ELT 222", title: "Communications Electronics and RF Systems", units: 2 },
    ],
    y3s1: [
      { id: "ELT 311", code: "ELT 311", title: "Computer Hardware and Network Servicing", units: 3 },
      { id: "ELT 312", code: "ELT 312", title: "Mechatronics and Robotics Control", units: 3 },
    ],
    y3s2: [
      { id: "ELT 321", code: "ELT 321", title: "Electronics Service Shop Management", units: 2 },
      { id: "ELT 322", code: "ELT 322", title: "IoT Systems and Wireless Telemetry", units: 3 },
      { id: "ELT 323", code: "ELT 323", title: "Diagnostics and Troubleshooting of Electronic Equipment", units: 3 },
    ],
  }),

  "BS in Industrial Technology (Major in Mechanical Technology)": makeBSIndTech("Mechanical Technology", {
    y1s1: [
      { id: "MT 111", code: "MT 111", title: "Occupational Health & Safety", units: 2 },
      { id: "MT 112", code: "MT 112", title: "Benchwork, Metrology and Hand Tool Operations", units: 3 },
    ],
    y1s2: [
      { id: "MT 121", code: "MT 121", title: "Shielded Metal Arc Welding (SMAW) & Fabrication", units: 3 },
      { id: "MT 122", code: "MT 122", title: "Lathe Machine and Turning Operations", units: 3 },
    ],
    y2s1: [
      { id: "MT 211", code: "MT 211", title: "Milling, Grinding and Shaping Operations", units: 2 },
      { id: "MT 212", code: "MT 212", title: "Metallurgy and Heat Treatment of Metals", units: 3 },
    ],
    y2s2: [
      { id: "MT 221", code: "MT 221", title: "CNC Programming and Machining Operations", units: 3 },
      { id: "MT 222", code: "MT 222", title: "Machine Elements and Mechanical Power Transmission", units: 2 },
    ],
    y3s1: [
      { id: "MT 311", code: "MT 311", title: "Industrial Piping, Boilers and HVACR Systems", units: 3 },
      { id: "MT 312", code: "MT 312", title: "Jig, Fixture and Die Design", units: 3 },
    ],
    y3s2: [
      { id: "MT 321", code: "MT 321", title: "Machine Shop Management and Cost Estimating", units: 2 },
      { id: "MT 322", code: "MT 322", title: "Preventive Maintenance and Reliability Engineering", units: 3 },
      { id: "MT 323", code: "MT 323", title: "Advanced CAM and Automated Manufacturing Systems", units: 3 },
    ],
  }),
};
