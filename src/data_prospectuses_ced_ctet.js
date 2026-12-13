// Complete USeP Teacher Education Curriculums for:
// - CED (College of Education - Obrero): BEEd, BECEd, BSNEd, BPEd, BSEd (English, Filipino, Math, Science),
//   BTLEd (Home Economics), BTVTEd (7 industrial majors)
// - CTET (College of Teacher Education and Technology - Tagum): BEEd, BECEd, BSNEd, BSEd,
//   BTVTEd (Agricultural Crop Production, Animal Production)
// Structured per USeP BOR Res. No. 58 s. 2018 and CHED CMOs 74–80 s. 2017.

function makeTeacherEd(majorSubjects, extra4thYear = []) {
  return [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "GE 216", code: "GE 216", title: "Readings in Philippine History", units: 3 },
        { id: "ProfEd 111", code: "ProfEd 111", title: "The Child and Adolescent Learners and Learning Principles", units: 3 },
        ...(majorSubjects.y1s1 || []),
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
        { id: "ProfEd 121", code: "ProfEd 121", title: "The Teaching Profession", units: 3 },
        { id: "ProfEd 122", code: "ProfEd 122", title: "Facilitating Learner-Centered Teaching", units: 3 },
        ...(majorSubjects.y1s2 || []),
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "The Life and Works of Rizal", units: 3 },
        { id: "GE 319", code: "GE 319", title: "The Contemporary World", units: 3 },
        { id: "ProfEd 211", code: "ProfEd 211", title: "Technology for Teaching and Learning 1", units: 3 },
        { id: "ProfEd 212", code: "ProfEd 212", title: "Foundation of Special and Inclusive Education", units: 3 },
        ...(majorSubjects.y2s1 || []),
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "ProfEd 221", code: "ProfEd 221", title: "Assessment in Learning 1", units: 3 },
        { id: "ProfEd 222", code: "ProfEd 222", title: "The Teacher and the Community, School Culture and Organizational Leadership", units: 3 },
        ...(majorSubjects.y2s2 || []),
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "ProfEd 311", code: "ProfEd 311", title: "Assessment in Learning 2", units: 3 },
        { id: "ProfEd 312", code: "ProfEd 312", title: "The Teacher and the School Curriculum", units: 3 },
        ...(majorSubjects.y3s1 || []),
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "ProfEd 321", code: "ProfEd 321", title: "Building and Enhancing New Literacies Across the Curriculum", units: 3 },
        { id: "ProfEd 322", code: "ProfEd 322", title: "Technology for Teaching and Learning 2 (Specialization)", units: 3 },
        ...(majorSubjects.y3s2 || []),
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: "FS 1", code: "FS 1", title: "Field Study 1: Observations of Teaching-Learning in Actual School Environment", units: 3 },
        { id: "FS 2", code: "FS 2", title: "Field Study 2: Participation and Teaching Assistantship", units: 3 },
        { id: "EdRes 400", code: "EdRes 400", title: "Research in Education / Undergraduate Thesis", units: 3 },
        ...(majorSubjects.y4s1 || []),
        ...extra4thYear,
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: "ProfEd 421", code: "ProfEd 421", title: "Teaching Internship (360 hrs)", units: 6 },
        { id: "ProfEd 422", code: "ProfEd 422", title: "LET Review / Comprehensive Integrative Course", units: 3 },
      ],
    },
  ];
}

// BTVTEd shared helper per CHED CMO No. 79, s. 2017 + USeP CED/CTET structure
function makeBTVTEd(trackLabel, majorPrefix, trackCourses) {
  return makeTeacherEd({
    y1s1: [
      { id: "TLE 111", code: "TLE 111", title: "Introduction to Industrial Arts / Home Economics / Agri-Fishery Arts", units: 3 },
      { id: `${majorPrefix} 111`, code: `${majorPrefix} 111`, title: `Occupational Health and Safety in ${trackLabel}`, units: 3 },
    ],
    y1s2: [
      { id: "TLE 121", code: "TLE 121", title: "Entrepreneurship and Cooperative Management", units: 3 },
      { id: `${majorPrefix} 121`, code: `${majorPrefix} 121`, title: trackCourses[0], units: 3 },
    ],
    y2s1: [
      { id: "TVTEd 211", code: "TVTEd 211", title: "Curriculum Development and Evaluation in TVET", units: 3 },
      { id: `${majorPrefix} 211`, code: `${majorPrefix} 211`, title: trackCourses[1], units: 3 },
      { id: `${majorPrefix} 212`, code: `${majorPrefix} 212`, title: trackCourses[2], units: 3 },
    ],
    y2s2: [
      { id: "TVTEd 221", code: "TVTEd 221", title: "Work-Based Learning with Emphasis on Trainers Methodology I", units: 3 },
      { id: `${majorPrefix} 221`, code: `${majorPrefix} 221`, title: trackCourses[3], units: 3 },
      { id: `${majorPrefix} 222`, code: `${majorPrefix} 222`, title: trackCourses[4], units: 3 },
      { id: `${majorPrefix} 223`, code: `${majorPrefix} 223`, title: trackCourses[5], units: 3 },
    ],
    y3s1: [
      { id: "TVTEd 311", code: "TVTEd 311", title: "Competency-Based Training Delivery and Assessment", units: 3 },
      { id: `${majorPrefix} 311`, code: `${majorPrefix} 311`, title: trackCourses[6], units: 3 },
      { id: `${majorPrefix} 312`, code: `${majorPrefix} 312`, title: trackCourses[7], units: 3 },
      { id: `${majorPrefix} 313`, code: `${majorPrefix} 313`, title: trackCourses[8], units: 3 },
    ],
    y3s2: [
      { id: "TVTEd 321", code: "TVTEd 321", title: "Shop / Laboratory Management and Supervision", units: 3 },
      { id: `${majorPrefix} 321`, code: `${majorPrefix} 321`, title: trackCourses[9], units: 3 },
      { id: `${majorPrefix} 322`, code: `${majorPrefix} 322`, title: trackCourses[10], units: 3 },
      { id: `${majorPrefix} 323`, code: `${majorPrefix} 323`, title: trackCourses[11], units: 3 },
    ],
    y4s1: [
      { id: "TVTEd 411", code: "TVTEd 411", title: `Supervised Industrial Training (SIT) - ${trackLabel}`, units: 3 },
    ],
  });
}

export const CED_CTET_CURRICULUMS = {
  // === COLLEGE OF EDUCATION (CED - OBRERO) ===
  "Bachelor of Elementary Education (BEEd)": makeTeacherEd({
    y1s1: [
      { id: "EED 111", code: "EED 111", title: "Teaching Science in the Elementary Grades (Biology and Chemistry)", units: 3 },
    ],
    y1s2: [
      { id: "EED 121", code: "EED 121", title: "Teaching Science in the Elementary Grades (Physics, Earth and Space Science)", units: 3 },
      { id: "EED 122", code: "EED 122", title: "Teaching Social Studies in the Elementary Grades (Philippine History & Gov't)", units: 3 },
    ],
    y2s1: [
      { id: "EED 211", code: "EED 211", title: "Teaching Mathematics in the Primary Grades", units: 3 },
      { id: "EED 212", code: "EED 212", title: "Pagtuturo ng Filipino sa Elementarya 1 (Estruktura at Gamit ng Wikang Filipino)", units: 3 },
      { id: "EED 213", code: "EED 213", title: "Teaching English in the Elementary Grades (Language Arts)", units: 3 },
    ],
    y2s2: [
      { id: "EED 221", code: "EED 221", title: "Teaching Mathematics in the Intermediate Grades", units: 3 },
      { id: "EED 222", code: "EED 222", title: "Pagtuturo ng Filipino sa Elementarya 2 (Panitikan ng Pilipinas)", units: 3 },
      { id: "EED 223", code: "EED 223", title: "Teaching English in the Elementary Grades Through Literature", units: 3 },
      { id: "EED 224", code: "EED 224", title: "Teaching Social Studies in the Elementary Grades (Culture and Geography)", units: 3 },
    ],
    y3s1: [
      { id: "EED 311", code: "EED 311", title: "Content and Pedagogy for the Mother Tongue", units: 3 },
      { id: "EED 312", code: "EED 312", title: "Edukasyong Pantahanan at Pangkabuhayan (EPP)", units: 3 },
      { id: "EED 313", code: "EED 313", title: "Teaching Music in the Elementary Grades", units: 3 },
      { id: "EED 314", code: "EED 314", title: "Teaching Arts in the Elementary Grades", units: 3 },
    ],
    y3s2: [
      { id: "EED 321", code: "EED 321", title: "Edukasyong Pantahanan at Pangkabuhayan with Entrepreneurship", units: 3 },
      { id: "EED 322", code: "EED 322", title: "Teaching PE and Health in the Elementary Grades", units: 3 },
      { id: "EED 323", code: "EED 323", title: "Good Manners and Right Conduct (Edukasyon sa Pagpapakatao)", units: 3 },
      { id: "EED 324", code: "EED 324", title: "Teaching Multi-Grade Classes", units: 3 },
    ],
  }),

  "Bachelor of Early Childhood Education (BECEd)": makeTeacherEd({
    y1s1: [
      { id: "ECED 111", code: "ECED 111", title: "Foundations of Early Childhood Education", units: 3 },
    ],
    y1s2: [
      { id: "ECED 121", code: "ECED 121", title: "Child Development (Prenatal to Age 8)", units: 3 },
      { id: "ECED 122", code: "ECED 122", title: "Health, Nutrition, and Safety in Early Childhood", units: 3 },
    ],
    y2s1: [
      { id: "ECED 211", code: "ECED 211", title: "Play and Developmentally Appropriate Practices in ECE", units: 3 },
      { id: "ECED 212", code: "ECED 212", title: "Creative Arts, Music, and Movement in Early Childhood", units: 3 },
      { id: "ECED 213", code: "ECED 213", title: "Early Childhood Curriculum Models", units: 3 },
    ],
    y2s2: [
      { id: "ECED 221", code: "ECED 221", title: "Literacy Development in Early Childhood", units: 3 },
      { id: "ECED 222", code: "ECED 222", title: "Numeracy Development in Early Childhood", units: 3 },
      { id: "ECED 223", code: "ECED 223", title: "Science in Early Childhood Education", units: 3 },
      { id: "ECED 224", code: "ECED 224", title: "Social Studies in Early Childhood Education", units: 3 },
    ],
    y3s1: [
      { id: "ECED 311", code: "ECED 311", title: "Guiding Children's Behavior and Moral Development", units: 3 },
      { id: "ECED 312", code: "ECED 312", title: "Children's Literature and Storytelling", units: 3 },
      { id: "ECED 313", code: "ECED 313", title: "Infant and Toddler Programs", units: 3 },
      { id: "ECED 314", code: "ECED 314", title: "Assessment of Young Children's Development and Learning", units: 3 },
    ],
    y3s2: [
      { id: "ECED 321", code: "ECED 321", title: "Inclusive Education in Early Childhood Settings", units: 3 },
      { id: "ECED 322", code: "ECED 322", title: "Family, School, and Community Partnerships in ECE", units: 3 },
      { id: "ECED 323", code: "ECED 323", title: "Management and Administration of Early Childhood Programs", units: 3 },
      { id: "ECED 324", code: "ECED 324", title: "Instructional Materials Development for Young Learners", units: 3 },
    ],
  }),

  "Bachelor of Special Needs Education (BSNEd)": makeTeacherEd({
    y1s1: [
      { id: "SNED 111", code: "SNED 111", title: "Foundations of Special Needs Education", units: 3 },
    ],
    y1s2: [
      { id: "SNED 121", code: "SNED 121", title: "Educational Psychology of Learners with Special Needs", units: 3 },
      { id: "SNED 122", code: "SNED 122", title: "Legal and Policy Frameworks in Inclusive and Special Education", units: 3 },
    ],
    y2s1: [
      { id: "SNED 211", code: "SNED 211", title: "Learners with Sensory and Physical Disabilities", units: 3 },
      { id: "SNED 212", code: "SNED 212", title: "Learners with Intellectual and Developmental Disabilities", units: 3 },
      { id: "SNED 213", code: "SNED 213", title: "Learners with Emotional, Behavioral, Language and Communication Disabilities", units: 3 },
    ],
    y2s2: [
      { id: "SNED 221", code: "SNED 221", title: "Learners Who Are Gifted and Talented", units: 3 },
      { id: "SNED 222", code: "SNED 222", title: "Assessment and Evaluation of Learners with Special Needs", units: 3 },
      { id: "SNED 223", code: "SNED 223", title: "Individualized Education Program (IEP) Planning and Implementation", units: 3 },
      { id: "SNED 224", code: "SNED 224", title: "Behavior Management and Modification Strategies", units: 3 },
    ],
    y3s1: [
      { id: "SNED 311", code: "SNED 311", title: "Instructional Adaptations in Language and Literacy Instruction", units: 3 },
      { id: "SNED 312", code: "SNED 312", title: "Instructional Adaptations in Mathematics and Science Instruction", units: 3 },
      { id: "SNED 313", code: "SNED 313", title: "Assistive Technology and Alternative Communication Systems", units: 3 },
      { id: "SNED 314", code: "SNED 314", title: "Braille Reading and Writing / Filipino Sign Language", units: 3 },
    ],
    y3s2: [
      { id: "SNED 321", code: "SNED 321", title: "Early Intervention and Transition Programs for Learners with Disabilities", units: 3 },
      { id: "SNED 322", code: "SNED 322", title: "Family and Community Collaboration in Special Needs Education", units: 3 },
      { id: "SNED 323", code: "SNED 323", title: "Organization and Management of Special Education Programs", units: 3 },
      { id: "SNED 324", code: "SNED 324", title: "Adapted Physical Education, Recreation and Arts", units: 3 },
    ],
  }),

  "Bachelor of Physical Education (BPEd)": makeTeacherEd({
    y1s1: [
      { id: "BPED 111", code: "BPED 111", title: "Philosophical and Socio-Anthropological Foundations of PE and Sports", units: 3 },
    ],
    y1s2: [
      { id: "BPED 121", code: "BPED 121", title: "Anatomy and Physiology of Human Movement", units: 3 },
      { id: "BPED 122", code: "BPED 122", title: "Principles of Motor Control and Learning of Exercise, Sports and Dance", units: 3 },
    ],
    y2s1: [
      { id: "BPED 211", code: "BPED 211", title: "Physiology of Exercise and Physical Activity", units: 3 },
      { id: "BPED 212", code: "BPED 212", title: "Applied Motor Control and Learning", units: 3 },
      { id: "BPED 213", code: "BPED 213", title: "Movement Education and Rhythmic Activities", units: 3 },
    ],
    y2s2: [
      { id: "BPED 221", code: "BPED 221", title: "Philippine Traditional Dances", units: 3 },
      { id: "BPED 222", code: "BPED 222", title: "Individual and Dual Sports (Racket Sports & Athletics)", units: 3 },
      { id: "BPED 223", code: "BPED 223", title: "Swimming and Aquatics", units: 3 },
      { id: "BPED 224", code: "BPED 224", title: "Personal, Community and Environmental Health", units: 3 },
    ],
    y3s1: [
      { id: "BPED 311", code: "BPED 311", title: "Team Sports (Basketball, Volleyball, Football)", units: 3 },
      { id: "BPED 312", code: "BPED 312", title: "International Folk Dance and Other Dance Forms", units: 3 },
      { id: "BPED 313", code: "BPED 313", title: "Philippine Traditional Games and Martial Arts (Arnis)", units: 3 },
      { id: "BPED 314", code: "BPED 314", title: "Emergency Preparedness and Safety Management (First Aid)", units: 3 },
    ],
    y3s2: [
      { id: "BPED 321", code: "BPED 321", title: "Coordinated School Health Program and Drug Education", units: 3 },
      { id: "BPED 322", code: "BPED 322", title: "Sports Coaching, Officiating and Tournament Management", units: 3 },
      { id: "BPED 323", code: "BPED 323", title: "Curriculum and Assessment for Physical Education and Health", units: 3 },
      { id: "BPED 324", code: "BPED 324", title: "Adapted Physical Education and Recreation", units: 3 },
    ],
  }),

  "Bachelor of Secondary Education (Major in English)": makeTeacherEd({
    y1s1: [
      { id: "ENG 111", code: "ENG 111", title: "Introduction to Linguistics", units: 3 },
    ],
    y1s2: [
      { id: "ENG 121", code: "ENG 121", title: "Language, Culture and Society", units: 3 },
      { id: "ENG 122", code: "ENG 122", title: "Structures of English", units: 3 },
    ],
    y2s1: [
      { id: "ENG 211", code: "ENG 211", title: "Principles and Theories of Language Acquisition and Learning", units: 3 },
      { id: "ENG 212", code: "ENG 212", title: "Language Programs and Policies in Multilingual Societies", units: 3 },
      { id: "ENG 213", code: "ENG 213", title: "Children and Adolescent Literature", units: 3 },
    ],
    y2s2: [
      { id: "ENG 221", code: "ENG 221", title: "Mythology and Folklore", units: 3 },
      { id: "ENG 222", code: "ENG 222", title: "Survey of Philippine Literature in English", units: 3 },
      { id: "ENG 223", code: "ENG 223", title: "Survey of Afro-Asian Literature", units: 3 },
      { id: "ENG 224", code: "ENG 224", title: "Teaching and Assessment of the Macroskills", units: 3 },
    ],
    y3s1: [
      { id: "ENG 311", code: "ENG 311", title: "Survey of English and American Literature", units: 3 },
      { id: "ENG 312", code: "ENG 312", title: "Contemporary, Popular and Emergent Literature", units: 3 },
      { id: "ENG 313", code: "ENG 313", title: "Teaching and Assessment of Grammar", units: 3 },
      { id: "ENG 314", code: "ENG 314", title: "Speech and Theater Arts", units: 3 },
    ],
    y3s2: [
      { id: "ENG 321", code: "ENG 321", title: "Teaching and Assessment of Literature Studies", units: 3 },
      { id: "ENG 322", code: "ENG 322", title: "Language and Literature Learning Materials Development", units: 3 },
      { id: "ENG 323", code: "ENG 323", title: "Campus Journalism and Technical Writing", units: 3 },
      { id: "ENG 324", code: "ENG 324", title: "Stylistics and Discourse Analysis", units: 3 },
    ],
  }),

  "Bachelor of Secondary Education (Major in Filipino)": makeTeacherEd({
    y1s1: [
      { id: "FIL 111", code: "FIL 111", title: "Introduksyon sa Pag-aaral ng Wika", units: 3 },
    ],
    y1s2: [
      { id: "FIL 121", code: "FIL 121", title: "Panimulang Linggwistika", units: 3 },
      { id: "FIL 122", code: "FIL 122", title: "Ang Filipino sa Kurikulum ng Batayang Edukasyon", units: 3 },
    ],
    y2s1: [
      { id: "FIL 211", code: "FIL 211", title: "Estruktura ng Wikang Filipino", units: 3 },
      { id: "FIL 212", code: "FIL 212", title: "Pagtuturo at Pagtataya ng Makrong Kasanayang Pangwika", units: 3 },
      { id: "FIL 213", code: "FIL 213", title: "Ugnayan ng Wika, Kultura at Lipunan", units: 3 },
    ],
    y2s2: [
      { id: "FIL 221", code: "FIL 221", title: "Barayti at Baryasyon ng Wika", units: 3 },
      { id: "FIL 222", code: "FIL 222", title: "Panitikan ng Rehiyon", units: 3 },
      { id: "FIL 223", code: "FIL 223", title: "Kulturang Popular", units: 3 },
      { id: "FIL 224", code: "FIL 224", title: "Sanaysay at Talumpati", units: 3 },
    ],
    y3s1: [
      { id: "FIL 311", code: "FIL 311", title: "Panunuring Pampanitikan", units: 3 },
      { id: "FIL 312", code: "FIL 312", title: "Maikling Kuwento at Nobelang Filipino", units: 3 },
      { id: "FIL 313", code: "FIL 313", title: "Panulaang Filipino at Dulaang Filipino", units: 3 },
      { id: "FIL 314", code: "FIL 314", title: "Introduksyon sa Pagsasalin", units: 3 },
    ],
    y3s2: [
      { id: "FIL 321", code: "FIL 321", title: "Introduksyon sa Pamamahayag", units: 3 },
      { id: "FIL 322", code: "FIL 322", title: "Paghahanda at Ebalwasyon ng Kagamitang Panturo", units: 3 },
      { id: "FIL 323", code: "FIL 323", title: "Malikhaing Pagsulat", units: 3 },
      { id: "FIL 324", code: "FIL 324", title: "Introduksyon sa Pananaliksik – Wika at Panitikan", units: 3 },
    ],
  }),

  "Bachelor of Secondary Education (Major in Mathematics)": makeTeacherEd({
    y1s1: [
      { id: "MATH 111", code: "MATH 111", title: "History of Mathematics", units: 3 },
    ],
    y1s2: [
      { id: "MATH 121", code: "MATH 121", title: "College and Advanced Algebra", units: 3 },
      { id: "MATH 122", code: "MATH 122", title: "Trigonometry", units: 3 },
    ],
    y2s1: [
      { id: "MATH 211", code: "MATH 211", title: "Plane and Solid Geometry", units: 3 },
      { id: "MATH 212", code: "MATH 212", title: "Logic and Set Theory", units: 3 },
      { id: "MATH 213", code: "MATH 213", title: "Elementary Statistics and Probability", units: 3 },
    ],
    y2s2: [
      { id: "MATH 221", code: "MATH 221", title: "Calculus 1 with Analytic Geometry", units: 4 },
      { id: "MATH 222", code: "MATH 222", title: "Number Theory", units: 3 },
      { id: "MATH 223", code: "MATH 223", title: "Linear Algebra", units: 3 },
      { id: "MATH 224", code: "MATH 224", title: "Modern Geometry", units: 3 },
    ],
    y3s1: [
      { id: "MATH 311", code: "MATH 311", title: "Calculus 2", units: 4 },
      { id: "MATH 312", code: "MATH 312", title: "Advanced Statistics", units: 3 },
      { id: "MATH 313", code: "MATH 313", title: "Abstract Algebra", units: 3 },
      { id: "MATH 314", code: "MATH 314", title: "Problem Solving, Mathematical Investigation and Modeling", units: 3 },
    ],
    y3s2: [
      { id: "MATH 321", code: "MATH 321", title: "Calculus 3", units: 3 },
      { id: "MATH 322", code: "MATH 322", title: "Differential Equations", units: 3 },
      { id: "MATH 323", code: "MATH 323", title: "Principles and Strategies in Teaching Mathematics", units: 3 },
      { id: "MATH 324", code: "MATH 324", title: "Assessment and Evaluation in Mathematics", units: 3 },
    ],
  }),

  "Bachelor of Secondary Education (Major in Science)": makeTeacherEd({
    y1s1: [
      { id: "SCI 111", code: "SCI 111", title: "Inorganic Chemistry", units: 5 },
    ],
    y1s2: [
      { id: "SCI 121", code: "SCI 121", title: "Anatomy and Physiology", units: 4 },
      { id: "SCI 122", code: "SCI 122", title: "Fluid Mechanics and Thermodynamics", units: 4 },
    ],
    y2s1: [
      { id: "SCI 211", code: "SCI 211", title: "Organic Chemistry", units: 5 },
      { id: "SCI 212", code: "SCI 212", title: "Genetics", units: 4 },
      { id: "SCI 213", code: "SCI 213", title: "Electricity and Magnetism", units: 4 },
    ],
    y2s2: [
      { id: "SCI 221", code: "SCI 221", title: "Cell and Molecular Biology", units: 4 },
      { id: "SCI 222", code: "SCI 222", title: "Analytical Chemistry", units: 5 },
      { id: "SCI 223", code: "SCI 223", title: "Waves and Optics", units: 4 },
    ],
    y3s1: [
      { id: "SCI 311", code: "SCI 311", title: "Biochemistry", units: 3 },
      { id: "SCI 312", code: "SCI 312", title: "Microbiology and Parasitology", units: 4 },
      { id: "SCI 313", code: "SCI 313", title: "Earth Science and Meteorology", units: 3 },
      { id: "SCI 314", code: "SCI 314", title: "Modern Physics", units: 3 },
    ],
    y3s2: [
      { id: "SCI 321", code: "SCI 321", title: "Environmental Science and Ecology", units: 3 },
      { id: "SCI 322", code: "SCI 322", title: "Astronomy", units: 3 },
      { id: "SCI 323", code: "SCI 323", title: "The Teaching of Science", units: 3 },
      { id: "SCI 324", code: "SCI 324", title: "Instrumentation and Laboratory Management in Science", units: 3 },
    ],
  }),

  "Bachelor of Technology and Livelihood Education (Home Economics)": makeTeacherEd({
    y1s1: [
      { id: "TLE 111", code: "TLE 111", title: "Introduction to Industrial Arts", units: 3 },
      { id: "HE 111", code: "HE 111", title: "Home Economics Literacy", units: 3 },
    ],
    y1s2: [
      { id: "TLE 121", code: "TLE 121", title: "Introduction to ICT and Agri-Fishery Arts", units: 3 },
      { id: "HE 121", code: "HE 121", title: "Family and Consumer Life Skills", units: 3 },
    ],
    y2s1: [
      { id: "HE 211", code: "HE 211", title: "Child and Adolescent Development in Home Economics", units: 3 },
      { id: "HE 212", code: "HE 212", title: "Food Selection, Preparation and Preservation", units: 3 },
      { id: "HE 213", code: "HE 213", title: "Basic Clothing Construction and Textile Science", units: 3 },
    ],
    y2s2: [
      { id: "HE 221", code: "HE 221", title: "Basic Baking and Pastry Production", units: 3 },
      { id: "HE 222", code: "HE 222", title: "Nutrition and Meal Management", units: 3 },
      { id: "HE 223", code: "HE 223", title: "Handicrafts and Arts Design", units: 3 },
      { id: "HE 224", code: "HE 224", title: "Consumer Education and Resource Management", units: 3 },
    ],
    y3s1: [
      { id: "HE 311", code: "HE 311", title: "Commercial Cooking and Quantity Food Production", units: 3 },
      { id: "HE 312", code: "HE 312", title: "Housekeeping and Front Office Services", units: 3 },
      { id: "HE 313", code: "HE 313", title: "Entrepreneurship in Home Economics", units: 3 },
      { id: "HE 314", code: "HE 314", title: "Caregiving and Wellness Massage", units: 3 },
    ],
    y3s2: [
      { id: "HE 321", code: "HE 321", title: "Food and Beverage Service Operations", units: 3 },
      { id: "HE 322", code: "HE 322", title: "Advanced Dressmaking and Tailoring", units: 3 },
      { id: "HE 323", code: "HE 323", title: "Events Management and Catering Services", units: 3 },
      { id: "HE 324", code: "HE 324", title: "Teaching Strategies and Assessment in Home Economics", units: 3 },
    ],
  }),

  // === BTVTEd (CED - OBRERO, 7 MAJORS) ===
  "BTVTEd (Automotive Technology)": makeBTVTEd("Automotive Technology", "AUTO", [
    "Automotive Tools, Equipment and Shop Practices",
    "Automotive Electrical and Electronic Systems 1",
    "Gasoline Engine Servicing and Overhauling",
    "Diesel Engine and Fuel Injection Systems",
    "Automotive Power Train and Transmission Systems",
    "Underchassis, Steering, Suspension and Brake Systems",
    "Automotive Electrical and Electronic Systems 2 (EFI/EMS)",
    "Automotive Air-Conditioning Servicing",
    "Emission Control, Diagnostics and Engine Tune-Up",
    "Hybrid and Electric Vehicle Technology",
    "Auto Shop Management and Preventive Maintenance",
    "Competency Assessment Preparation (Automotive Servicing NC II/III)",
  ]),

  "BTVTEd (Civil and Construction Technology)": makeBTVTEd("Civil and Construction Technology", "CCT", [
    "Technical Drafting and Computer-Aided Design (CAD)",
    "Construction Materials, Testing and Masonry Works",
    "Rough and Finishing Carpentry",
    "Building Plumbing and Sanitary Installation",
    "Reinforced Concrete and Steel Fabrication",
    "Construction Surveying and Site Layout",
    "Tile Setting, Painting and Architectural Finishes",
    "Quantity Surveying and Construction Cost Estimating",
    "Building Plans, Codes and Specifications",
    "Scaffold Erection and Construction Safety",
    "Construction Project Supervision and Management",
    "Competency Assessment Preparation (Carpentry / Masonry NC II)",
  ]),

  "BTVTEd (Computer Systems Servicing)": makeBTVTEd("Computer Systems Servicing", "CSS", [
    "Computer Hardware Fundamentals and PC Assembly",
    "Operating Systems Installation and Configuration",
    "Basic Electronics and Digital Logic Circuits",
    "Structured Cabling and Local Area Networking (LAN)",
    "Computer Networks Configuration and Routing",
    "Server Setup, Administration and Maintenance",
    "Computer Diagnostics, Repair and Troubleshooting",
    "Cybersecurity and Network Administration Fundamentals",
    "Web Development and Database Systems for TVET",
    "Cloud Computing and Virtualization Essentials",
    "IT Support Center and Laboratory Management",
    "Competency Assessment Preparation (CSS NC II)",
  ]),

  "BTVTEd (Electrical Technology)": makeBTVTEd("Electrical Technology", "ELET", [
    "DC and AC Electrical Circuit Fundamentals",
    "Electrical Measuring Instruments and Wiring Practices",
    "Residential Electrical Installation and Maintenance",
    "Commercial and Industrial Wiring Installation",
    "Transformers and DC/AC Electrical Machines",
    "Industrial Motor Control and Automation",
    "Philippine Electrical Code and Illumination Design",
    "Programmable Logic Controllers (PLC) Fundamentals",
    "Power Distribution and Protective Relaying",
    "Solar Photovoltaic (PV) and Renewable Energy Systems",
    "Electrical Shop Management and Cost Estimating",
    "Competency Assessment Preparation (EIM NC II/III)",
  ]),

  "BTVTEd (Electronics Technology)": makeBTVTEd("Electronics Technology", "ELXT", [
    "Basic Electricity and Electronic Components",
    "Semiconductor Devices and Analog Circuits",
    "Digital Logic and Switching Circuits",
    "PCB Design, Etching and Soldering Techniques",
    "Audio-Video and Domestic Appliances Servicing",
    "Microcontrollers and Embedded Systems",
    "Industrial Electronics and Sensor Systems",
    "Communications Electronics and Wireless Systems",
    "Electronic Instrumentation and Calibration",
    "IoT Applications and Automated Controls",
    "Electronics Service Center Management",
    "Competency Assessment Preparation (EPAS NC II)",
  ]),

  "BTVTEd (Mechanical Technology)": makeBTVTEd("Mechanical Technology", "MECT", [
    "Benchwork, Metrology and Precision Measuring",
    "Engineering Drawing and CAD for Mechanical Tech",
    "Shielded Metal Arc Welding (SMAW) and Sheet Metal",
    "Lathe Machine Operations and Turning",
    "Milling, Grinding and Shaping Operations",
    "Metallurgy and Heat Treatment of Engineering Materials",
    "Pneumatics, Hydraulics and Fluid Power",
    "CNC Programming and Automated Machining",
    "Machine Elements and Mechanical Drives",
    "Industrial Maintenance and Troubleshooting",
    "Machine Shop Supervision and Cost Estimating",
    "Competency Assessment Preparation (Machining / SMAW NC II)",
  ]),

  "BTVTEd (HVACR Technology)": makeBTVTEd("HVACR Technology", "HVACR", [
    "Thermodynamics and Heat Transfer Fundamentals",
    "Refrigeration Tools, Copper Tubing and Brazing",
    "Domestic Refrigeration Servicing and Maintenance",
    "Window-Type and Split-Type Air Conditioning Systems",
    "Electrical Controls and Circuits for HVACR",
    "Commercial Refrigeration and Cold Storage Systems",
    "Centralized Air Conditioning and Chiller Systems",
    "Ducting Design, Air Distribution and Ventilation",
    "Refrigerant Recovery, Recycling and Environmental Safety",
    "HVACR System Diagnostics and Troubleshooting",
    "HVACR Load Calculation and Shop Management",
    "Competency Assessment Preparation (RAC Servicing NC II)",
  ]),

  // === CTET TAGUM SPECIFIC PROGRAMS ===
  "Bachelor of Secondary Education (English / Filipino / Math) [Tagum]": makeTeacherEd({
    y1s1: [
      { id: "BSED 111", code: "BSED 111", title: "Foundations of Specialization Track (English / Filipino / Mathematics)", units: 3 },
    ],
    y1s2: [
      { id: "BSED 121", code: "BSED 121", title: "Core Content Course 1 (Language Structures / Linggwistika / College Algebra)", units: 3 },
      { id: "BSED 122", code: "BSED 122", title: "Core Content Course 2 (Literature / Panitikan / Trigonometry)", units: 3 },
    ],
    y2s1: [
      { id: "BSED 211", code: "BSED 211", title: "Major Course 1 (Language Acquisition / Wika at Kultura / Geometry)", units: 3 },
      { id: "BSED 212", code: "BSED 212", title: "Major Course 2 (Philippine Literature / Panitikan ng Rehiyon / Logic & Set Theory)", units: 3 },
      { id: "BSED 213", code: "BSED 213", title: "Major Course 3 (Macroskills / Makrong Kasanayan / Statistics & Probability)", units: 3 },
    ],
    y2s2: [
      { id: "BSED 221", code: "BSED 221", title: "Major Course 4 (Afro-Asian Lit / Kulturang Popular / Calculus 1)", units: 3 },
      { id: "BSED 222", code: "BSED 222", title: "Major Course 5 (English-American Lit / Sanaysay / Number Theory)", units: 3 },
      { id: "BSED 223", code: "BSED 223", title: "Major Course 6 (Grammar Pedagogy / Barayti ng Wika / Linear Algebra)", units: 3 },
      { id: "BSED 224", code: "BSED 224", title: "Major Course 7 (Mythology / Panunuring Pampanitikan / Modern Geometry)", units: 3 },
    ],
    y3s1: [
      { id: "BSED 311", code: "BSED 311", title: "Major Course 8 (Contemporary Lit / Maikling Kuwento / Calculus 2)", units: 3 },
      { id: "BSED 312", code: "BSED 312", title: "Major Course 9 (Speech & Theater / Panulaan at Dula / Abstract Algebra)", units: 3 },
      { id: "BSED 313", code: "BSED 313", title: "Major Course 10 (Campus Journalism / Pagsasalin / Advanced Statistics)", units: 3 },
      { id: "BSED 314", code: "BSED 314", title: "Major Course 11 (Stylistics / Malikhaing Pagsulat / Math Modeling)", units: 3 },
    ],
    y3s2: [
      { id: "BSED 321", code: "BSED 321", title: "Principles and Strategies in Teaching Major Field", units: 3 },
      { id: "BSED 322", code: "BSED 322", title: "Instructional Materials Development in Specialization", units: 3 },
      { id: "BSED 323", code: "BSED 323", title: "Assessment and Evaluation in Specialization", units: 3 },
      { id: "BSED 324", code: "BSED 324", title: "Research in Teaching Specialization", units: 3 },
    ],
  }),

  "BTVTEd (Agricultural Crop Production) [Tagum]": makeBTVTEd("Agricultural Crop Production", "ACP", [
    "Principles of Crop Science and Plant Physiology",
    "Soil Science, Fertility and Conservation Management",
    "Nursery Operations and Plant Propagation Techniques",
    "Land Preparation, Planting and Field Crop Establishment",
    "Irrigation, Drainage and Farm Water Management",
    "Integrated Pest, Weed and Disease Management",
    "Organic Agriculture and Sustainable Farming Systems",
    "Horticultural and High-Value Commercial Crop Production",
    "Harvesting, Post-Harvest Handling and Storage",
    "Farm Mechanization, Tools and Equipment Maintenance",
    "Agribusiness Enterprise and Farm Record Management",
    "Competency Assessment Preparation (Agricultural Crops Production NC II/III)",
  ]),

  "BTVTEd (Animal Production) [Tagum]": makeBTVTEd("Animal Production", "ANP", [
    "Introduction to Animal Science and Anatomy/Physiology",
    "Animal Nutrition, Feeds and Feeding Management",
    "Poultry Production and Hatchery Management",
    "Swine Production and Herd Management",
    "Ruminant Production (Cattle, Carabao and Goats)",
    "Animal Breeding, Genetics and Artificial Insemination",
    "Animal Housing, Farm Structures and Waste Management",
    "Animal Health, Biosecurity and Disease Prevention",
    "Forage, Pasture and Feed Crop Production",
    "Slaughtering, Meat Processing and Animal Products Handling",
    "Livestock Enterprise Management and Marketing",
    "Competency Assessment Preparation (Animal Production NC II)",
  ]),
};
