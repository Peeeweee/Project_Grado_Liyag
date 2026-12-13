// Complete USeP CARS (College of Agriculture and Related Sciences - Mabini) Curriculums:
// - BS in Agriculture (7 Majors: Animal Science, Agronomy, Entomology, Soil Science, Plant Pathology, Horticulture, Agricultural Entrepreneurship)
// - BS in Forestry
// Structured per USeP BOR Res. No. 58 s. 2018, CHED CMO No. 14 s. 2008 / CMO No. 23 s. 2021 (BSA), and CMO No. 44 s. 2006 (BSF).

function makeBSAgriculture(majorLabel, majorCode, majorSubjects) {
  return [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "Crop Sci 111", code: "Crop Sci 111", title: "Principles of Crop Production", units: 3 },
        { id: "Ani Sci 111", code: "Ani Sci 111", title: "Introduction to Animal Science", units: 3 },
        { id: "Ag Chem 111", code: "Ag Chem 111", title: "General and Inorganic Chemistry for Agriculture", units: 3 },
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
        { id: "Crop Sci 122", code: "Crop Sci 122", title: "Practices of Crop Production", units: 3 },
        { id: "Ani Sci 122", code: "Ani Sci 122", title: "Introduction to Livestock and Poultry Production", units: 3 },
        { id: "Ag Chem 122", code: "Ag Chem 122", title: "Organic Chemistry and Biochemistry for Agriculture", units: 3 },
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "The Life and Works of Rizal", units: 3 },
        { id: "GE 217", code: "GE 217", title: "Science, Technology, and Society", units: 3 },
        { id: "Soil Sci 211", code: "Soil Sci 211", title: "Principles of Soil Science", units: 3 },
        { id: "Crop Prot 211", code: "Crop Prot 211", title: "Principles of Crop Protection", units: 3 },
        { id: "Ag Econ 211", code: "Ag Econ 211", title: "Principles of Agricultural Economics and Marketing", units: 3 },
        { id: "Ag Bio 211", code: "Ag Bio 211", title: "Agricultural Microbiology and Genetics", units: 3 },
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "GE 319", code: "GE 319", title: "The Contemporary World", units: 3 },
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "Soil Sci 222", code: "Soil Sci 222", title: "Soil Fertility, Conservation and Management", units: 3 },
        { id: "Crop Prot 222", code: "Crop Prot 222", title: "Approaches and Practices in Pest Management", units: 3 },
        { id: "Ag Ext 221", code: "Ag Ext 221", title: "Agricultural Extension and Communication", units: 3 },
        { id: "Ag Eng 221", code: "Ag Eng 221", title: "Basic Farm Structures, Mechanization and Irrigation", units: 3 },
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "Ag Stat 311", code: "Ag Stat 311", title: "Experimental Design and Statistical Methods in Agriculture", units: 3 },
        { id: "Ag Entrep 311", code: "Ag Entrep 311", title: "Introduction to Agricultural Entrepreneurship and Farm Management", units: 3 },
        ...majorSubjects.y3s1,
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "Ag Res 321", code: "Ag Res 321", title: "Methods of Agricultural Research and Technical Writing", units: 3 },
        { id: "Ag Sem 322", code: "Ag Sem 322", title: `Undergraduate Seminar in ${majorLabel}`, units: 1 },
        ...majorSubjects.y3s2,
      ],
    },
    {
      name: "Summer",
      subjects: [
        { id: `${majorCode} 399`, code: `${majorCode} 399`, title: `Farm Practice / Occupational Internship (${majorLabel})`, units: 6 },
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: `${majorCode} 400-1`, code: `${majorCode} 400`, title: `Undergraduate Thesis 1 (${majorLabel})`, units: 3 },
        ...majorSubjects.y4s1,
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: `${majorCode} 400-2`, code: `${majorCode} 400`, title: `Undergraduate Thesis 2 (${majorLabel})`, units: 3 },
        { id: "Ag Rev 421", code: "Ag Rev 421", title: "Comprehensive Review in Agriculture (LEA Preparation)", units: 3 },
        ...majorSubjects.y4s2,
      ],
    },
  ];
}

export const CARS_CURRICULUMS = {
  "BS in Agriculture (Major in Animal Science)": makeBSAgriculture("Animal Science", "AS", {
    y3s1: [
      { id: "AS 311", code: "AS 311", title: "Anatomy and Physiology of Farm Animals", units: 3 },
      { id: "AS 312", code: "AS 312", title: "Principles of Animal Nutrition", units: 3 },
      { id: "AS 313", code: "AS 313", title: "Poultry Production and Management", units: 3 },
      { id: "AS 314", code: "AS 314", title: "Swine Production and Management", units: 3 },
    ],
    y3s2: [
      { id: "AS 321", code: "AS 321", title: "Ruminant Production (Beef, Dairy and Small Ruminants)", units: 3 },
      { id: "AS 322", code: "AS 322", title: "Animal Breeding and Genetics", units: 3 },
      { id: "AS 323", code: "AS 323", title: "Applied Animal Nutrition and Feed Formulation", units: 3 },
      { id: "AS 324", code: "AS 324", title: "Forage and Pasture Production and Management", units: 3 },
    ],
    y4s1: [
      { id: "AS 411", code: "AS 411", title: "Slaughtering, Fabrication and Meat Processing", units: 3 },
      { id: "AS 412", code: "AS 412", title: "Animal Health, Hygiene and Disease Prevention", units: 3 },
      { id: "AS 413", code: "AS 413", title: "Dairy Science and Milk Processing", units: 3 },
      { id: "AS 414", code: "AS 414", title: "Animal Biotechnology and Reproductive Physiology", units: 3 },
    ],
    y4s2: [
      { id: "AS 421", code: "AS 421", title: "Livestock Enterprise Management and Biosecurity", units: 3 },
      { id: "AS 422", code: "AS 422", title: "Special Topics in Animal Science", units: 3 },
    ],
  }),

  "BS in Agriculture (Major in Agronomy)": makeBSAgriculture("Agronomy", "AGRO", {
    y3s1: [
      { id: "AGRO 311", code: "AGRO 311", title: "Cereal Crop Production and Management (Rice & Corn)", units: 3 },
      { id: "AGRO 312", code: "AGRO 312", title: "Plant Physiology", units: 3 },
      { id: "AGRO 313", code: "AGRO 313", title: "Field Legumes and Root Crops Production", units: 3 },
      { id: "AGRO 314", code: "AGRO 314", title: "Seed Technology and Certification", units: 3 },
    ],
    y3s2: [
      { id: "AGRO 321", code: "AGRO 321", title: "Principles of Plant Breeding", units: 3 },
      { id: "AGRO 322", code: "AGRO 322", title: "Industrial and Beverage Crop Production", units: 3 },
      { id: "AGRO 323", code: "AGRO 323", title: "Weed Science and Management", units: 3 },
      { id: "AGRO 324", code: "AGRO 324", title: "Farming Systems and Sustainable Agriculture", units: 3 },
    ],
    y4s1: [
      { id: "AGRO 411", code: "AGRO 411", title: "Crop Ecology and Agrometeorology", units: 3 },
      { id: "AGRO 412", code: "AGRO 412", title: "Post-Harvest Handling and Grain Storage Technology", units: 3 },
      { id: "AGRO 413", code: "AGRO 413", title: "Organic Crop Production Systems", units: 3 },
      { id: "AGRO 414", code: "AGRO 414", title: "Plant Biotechnology and Crop Improvement", units: 3 },
    ],
    y4s2: [
      { id: "AGRO 421", code: "AGRO 421", title: "Precision Agriculture and Crop Modeling", units: 3 },
      { id: "AGRO 422", code: "AGRO 422", title: "Special Topics in Agronomy", units: 3 },
    ],
  }),

  "BS in Agriculture (Major in Entomology)": makeBSAgriculture("Entomology", "ENTOM", {
    y3s1: [
      { id: "ENTOM 311", code: "ENTOM 311", title: "General Entomology and Insect Morphology", units: 3 },
      { id: "ENTOM 312", code: "ENTOM 312", title: "Insect Taxonomy and Systematics", units: 3 },
      { id: "ENTOM 313", code: "ENTOM 313", title: "Insect Ecology and Population Dynamics", units: 3 },
      { id: "ENTOM 314", code: "ENTOM 314", title: "Insect Physiology and Toxicology", units: 3 },
    ],
    y3s2: [
      { id: "ENTOM 321", code: "ENTOM 321", title: "Insect Pests of Field and Plantation Crops", units: 3 },
      { id: "ENTOM 322", code: "ENTOM 322", title: "Insect Pests of Horticultural and Stored Products", units: 3 },
      { id: "ENTOM 323", code: "ENTOM 323", title: "Biological Control of Insect Pests", units: 3 },
      { id: "ENTOM 324", code: "ENTOM 324", title: "Integrated Pest Management (IPM)", units: 3 },
    ],
    y4s1: [
      { id: "ENTOM 411", code: "ENTOM 411", title: "Acarology and Non-Insect Arthropod Pests", units: 3 },
      { id: "ENTOM 412", code: "ENTOM 412", title: "Medical and Veterinary Entomology", units: 3 },
      { id: "ENTOM 413", code: "ENTOM 413", title: "Apiculture and Beneficial Insects", units: 3 },
      { id: "ENTOM 414", code: "ENTOM 414", title: "Insecticide Resistance and Pesticide Management", units: 3 },
    ],
    y4s2: [
      { id: "ENTOM 421", code: "ENTOM 421", title: "Plant Quarantine and Regulatory Entomology", units: 3 },
      { id: "ENTOM 422", code: "ENTOM 422", title: "Special Topics in Agricultural Entomology", units: 3 },
    ],
  }),

  "BS in Agriculture (Major in Soil Science)": makeBSAgriculture("Soil Science", "SOIL", {
    y3s1: [
      { id: "SOIL 311", code: "SOIL 311", title: "Soil Chemistry and Mineralogy", units: 3 },
      { id: "SOIL 312", code: "SOIL 312", title: "Soil Physics and Water Relations", units: 3 },
      { id: "SOIL 313", code: "SOIL 313", title: "Soil Microbiology and Biochemistry", units: 3 },
      { id: "SOIL 314", code: "SOIL 314", title: "Soil Genesis, Morphology and Classification", units: 3 },
    ],
    y3s2: [
      { id: "SOIL 321", code: "SOIL 321", title: "Soil Survey, Mapping and Land Evaluation", units: 3 },
      { id: "SOIL 322", code: "SOIL 322", title: "Soil Analysis and Fertilizer Management", units: 3 },
      { id: "SOIL 323", code: "SOIL 323", title: "Soil Conservation and Watershed Management", units: 3 },
      { id: "SOIL 324", code: "SOIL 324", title: "Plant Nutrition and Nutrient Cycling", units: 3 },
    ],
    y4s1: [
      { id: "SOIL 411", code: "SOIL 411", title: "Management of Problem and Tropical Soils", units: 3 },
      { id: "SOIL 412", code: "SOIL 412", title: "Soil Environmental Quality and Remediation", units: 3 },
      { id: "SOIL 413", code: "SOIL 413", title: "GIS and Remote Sensing Applications in Soil Science", units: 3 },
      { id: "SOIL 414", code: "SOIL 414", title: "Organic Matter Management and Biofertilizers", units: 3 },
    ],
    y4s2: [
      { id: "SOIL 421", code: "SOIL 421", title: "Soil and Land Use Planning", units: 3 },
      { id: "SOIL 422", code: "SOIL 422", title: "Special Topics in Soil Science", units: 3 },
    ],
  }),

  "BS in Agriculture (Major in Plant Pathology)": makeBSAgriculture("Plant Pathology", "PPAT", {
    y3s1: [
      { id: "PPAT 311", code: "PPAT 311", title: "General Plant Pathology", units: 3 },
      { id: "PPAT 312", code: "PPAT 312", title: "Plant Mycology (Fungal Plant Pathogens)", units: 3 },
      { id: "PPAT 313", code: "PPAT 313", title: "Plant Bacteriology", units: 3 },
      { id: "PPAT 314", code: "PPAT 314", title: "Plant Virology", units: 3 },
    ],
    y3s2: [
      { id: "PPAT 321", code: "PPAT 321", title: "Plant Nematology", units: 3 },
      { id: "PPAT 322", code: "PPAT 322", title: "Diseases of Field and Plantation Crops (Banana, Cacao, Coffee)", units: 3 },
      { id: "PPAT 323", code: "PPAT 323", title: "Diseases of Horticultural and Vegetable Crops", units: 3 },
      { id: "PPAT 324", code: "PPAT 324", title: "Epidemiology and Plant Disease Forecasting", units: 3 },
    ],
    y4s1: [
      { id: "PPAT 411", code: "PPAT 411", title: "Plant Disease Diagnosis and Molecular Techniques", units: 3 },
      { id: "PPAT 412", code: "PPAT 412", title: "Biological Control and Integrated Disease Management", units: 3 },
      { id: "PPAT 413", code: "PPAT 413", title: "Post-Harvest Pathology", units: 3 },
      { id: "PPAT 414", code: "PPAT 414", title: "Plant Quarantine and Regulatory Plant Pathology", units: 3 },
    ],
    y4s2: [
      { id: "PPAT 421", code: "PPAT 421", title: "Host-Pathogen Interactions and Disease Resistance", units: 3 },
      { id: "PPAT 422", code: "PPAT 422", title: "Special Topics in Plant Pathology", units: 3 },
    ],
  }),

  "BS in Agriculture (Major in Horticulture)": makeBSAgriculture("Horticulture", "HORT", {
    y3s1: [
      { id: "HORT 311", code: "HORT 311", title: "Plant Propagation and Nursery Management", units: 3 },
      { id: "HORT 312", code: "HORT 312", title: "Vegetable Crop Production (Olericulture)", units: 3 },
      { id: "HORT 313", code: "HORT 313", title: "Tropical Fruit Crop Production (Pomology)", units: 3 },
      { id: "HORT 314", code: "HORT 314", title: "Plant Physiology for Horticultural Crops", units: 3 },
    ],
    y3s2: [
      { id: "HORT 321", code: "HORT 321", title: "Plantation and High-Value Commercial Crops (Banana, Cacao, Coffee)", units: 3 },
      { id: "HORT 322", code: "HORT 322", title: "Ornamental Horticulture and Floriculture", units: 3 },
      { id: "HORT 323", code: "HORT 323", title: "Landscape Design and Turf Management", units: 3 },
      { id: "HORT 324", code: "HORT 324", title: "Post-Harvest Physiology and Handling of Horticultural Crops", units: 3 },
    ],
    y4s1: [
      { id: "HORT 411", code: "HORT 411", title: "Protected Cultivation, Greenhouse and Hydroponics", units: 3 },
      { id: "HORT 412", code: "HORT 412", title: "Plant Tissue Culture and Micropropagation", units: 3 },
      { id: "HORT 413", code: "HORT 413", title: "Organic Horticulture and Urban Gardening", units: 3 },
      { id: "HORT 414", code: "HORT 414", title: "Horticultural Crop Breeding and Seed Production", units: 3 },
    ],
    y4s2: [
      { id: "HORT 421", code: "HORT 421", title: "Horticultural Enterprise and Value Chain Management", units: 3 },
      { id: "HORT 422", code: "HORT 422", title: "Special Topics in Horticulture", units: 3 },
    ],
  }),

  "BS in Agriculture (Major in Agricultural Entrepreneurship)": makeBSAgriculture("Agricultural Entrepreneurship", "AGE", {
    y3s1: [
      { id: "AGE 311", code: "AGE 311", title: "Agribusiness Management and Organization", units: 3 },
      { id: "AGE 312", code: "AGE 312", title: "Agricultural Accounting and Financial Management", units: 3 },
      { id: "AGE 313", code: "AGE 313", title: "Agricultural Marketing and Value Chain Analysis", units: 3 },
      { id: "AGE 314", code: "AGE 314", title: "Opportunity Seeking and Agro-Enterprise Development", units: 3 },
    ],
    y3s2: [
      { id: "AGE 321", code: "AGE 321", title: "Agricultural Commodity Systems and Post-Harvest Processing", units: 3 },
      { id: "AGE 322", code: "AGE 322", title: "Agribusiness Project Feasibility Study", units: 3 },
      { id: "AGE 323", code: "AGE 323", title: "Agricultural Cooperatives and Rural Microfinance", units: 3 },
      { id: "AGE 324", code: "AGE 324", title: "Supply Chain and Logistics Management in Agriculture", units: 3 },
    ],
    y4s1: [
      { id: "AGE 411", code: "AGE 411", title: "Agricultural Business Plan Preparation and Implementation", units: 3 },
      { id: "AGE 412", code: "AGE 412", title: "International Agricultural Trade and Export Marketing", units: 3 },
      { id: "AGE 413", code: "AGE 413", title: "Agricultural Policy, Taxation and Business Law", units: 3 },
      { id: "AGE 414", code: "AGE 414", title: "Digital Marketing and E-Commerce for Agribusiness", units: 3 },
    ],
    y4s2: [
      { id: "AGE 421", code: "AGE 421", title: "Social Entrepreneurship and Inclusive Agribusiness", units: 3 },
      { id: "AGE 422", code: "AGE 422", title: "Special Topics in Agricultural Entrepreneurship", units: 3 },
    ],
  }),

  // === BS IN FORESTRY (CARS MABINI) ===
  "BS in Forestry": [
    {
      name: "First Year - 1st Semester",
      subjects: [
        { id: "GE 111", code: "GE 111", title: "Purposive Communication", units: 3 },
        { id: "GE 112", code: "GE 112", title: "Mathematics in the Modern World", units: 3 },
        { id: "GE 113", code: "GE 113", title: "Understanding the Self", units: 3 },
        { id: "FOR 111", code: "FOR 111", title: "Introduction to Forestry and Natural Resources", units: 3 },
        { id: "BIO 111", code: "BIO 111", title: "General Botany (Forestry)", units: 3 },
        { id: "CHEM 111", code: "CHEM 111", title: "General Chemistry for Forestry", units: 3 },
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
        { id: "FOR 121", code: "FOR 121", title: "Forest Zoology and Wildlife Biology", units: 3 },
        { id: "FOR 122", code: "FOR 122", title: "Forest Morphology, Taxonomy and Dendrology", units: 4 },
        { id: "MATH 121", code: "MATH 121", title: "Trigonometry and Analytic Geometry for Forestry", units: 3 },
        { id: "PE 122", code: "PE 122", title: "Fitness Exercise", units: 2 },
        { id: "NSTP 122", code: "NSTP 122", title: "National Service Training Program 2", units: 3 },
      ],
    },
    {
      name: "Second Year - 1st Semester",
      subjects: [
        { id: "GE 215", code: "GE 215", title: "The Life and Works of Rizal", units: 3 },
        { id: "GE 217", code: "GE 217", title: "Science, Technology, and Society", units: 3 },
        { id: "FOR 211", code: "FOR 211", title: "Forest Ecology", units: 3 },
        { id: "FOR 212", code: "FOR 212", title: "Forest Soils and Site Productivity", units: 3 },
        { id: "FOR 213", code: "FOR 213", title: "Forest Tree Physiology", units: 3 },
        { id: "FOR 214", code: "FOR 214", title: "Forest Biometry and Statistics", units: 3 },
        { id: "PE 213", code: "PE 213", title: "Physical Activities Towards Health & Fitness I", units: 2 },
      ],
    },
    {
      name: "Second Year - 2nd Semester",
      subjects: [
        { id: "GE 319", code: "GE 319", title: "The Contemporary World", units: 3 },
        { id: "EGE 311", code: "EGE 311", title: "General Education Elective 1", units: 3 },
        { id: "FOR 221", code: "FOR 221", title: "Silviculture 1 (Forest Nurseries and Plantation Establishment)", units: 3 },
        { id: "FOR 222", code: "FOR 222", title: "Forest Surveying and Engineering", units: 4 },
        { id: "FOR 223", code: "FOR 223", title: "Wood Structure and Identification", units: 3 },
        { id: "FOR 224", code: "FOR 224", title: "Forest Entomology and Pathology (Forest Protection)", units: 3 },
        { id: "PE 224", code: "PE 224", title: "Physical Activities Towards Health & Fitness II", units: 2 },
      ],
    },
    {
      name: "Third Year - 1st Semester",
      subjects: [
        { id: "EGE 312", code: "EGE 312", title: "General Education Elective 2", units: 3 },
        { id: "FOR 311", code: "FOR 311", title: "Silviculture 2 (Silvicultural Systems and Stand Management)", units: 3 },
        { id: "FOR 312", code: "FOR 312", title: "Forest Resource Economics and Valuation", units: 3 },
        { id: "FOR 313", code: "FOR 313", title: "Wood Physics, Mechanics and Forest Products Utilization", units: 3 },
        { id: "FOR 314", code: "FOR 314", title: "GIS, Remote Sensing and Forest Mapping", units: 3 },
        { id: "FOR 315", code: "FOR 315", title: "Watershed Management and Forest Hydrology", units: 3 },
      ],
    },
    {
      name: "Third Year - 2nd Semester",
      subjects: [
        { id: "EGE 313", code: "EGE 313", title: "General Education Elective 3", units: 3 },
        { id: "FOR 321", code: "FOR 321", title: "Forest Resource Management and Timber Harvesting", units: 3 },
        { id: "FOR 322", code: "FOR 322", title: "Forest Policy, Laws and Environmental Governance", units: 3 },
        { id: "FOR 323", code: "FOR 323", title: "Agroforestry and Community-Based Forest Management", units: 3 },
        { id: "FOR 324", code: "FOR 324", title: "Biodiversity Conservation and Protected Area Management", units: 3 },
        { id: "FOR 325", code: "FOR 325", title: "Research Methods in Forestry", units: 3 },
      ],
    },
    {
      name: "Summer",
      subjects: [
        { id: "FOR 399", code: "FOR 399", title: "Forestry Field Practicum / Off-Semester Deployment (DENR/PENRO)", units: 6 },
      ],
    },
    {
      name: "Fourth Year - 1st Semester",
      subjects: [
        { id: "FOR 411", code: "FOR 411", title: "Forestry Extension, Social Forestry and Communication", units: 3 },
        { id: "FOR 412", code: "FOR 412", title: "Environmental Impact Assessment and Climate Change Mitigation", units: 3 },
        { id: "FOR 413", code: "FOR 413", title: "Non-Timber Forest Products and Forest Enterprise", units: 3 },
        { id: "FOR 400-1", code: "FOR 400", title: "Undergraduate Thesis 1 (Forestry)", units: 3 },
      ],
    },
    {
      name: "Fourth Year - 2nd Semester",
      subjects: [
        { id: "FOR 421", code: "FOR 421", title: "Forestry Seminar and Professional Ethics", units: 2 },
        { id: "FOR 422", code: "FOR 422", title: "Comprehensive Forester Licensure Examination (FLE) Review", units: 4 },
        { id: "FOR 400-2", code: "FOR 400", title: "Undergraduate Thesis 2 (Forestry)", units: 3 },
      ],
    },
  ],
};
