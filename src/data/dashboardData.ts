export const schemes = [
  "PM Kisan",
  "Janani Suraksha Yojana",
  "PMAY Gramin",
  "Vidya Siri Scholarship",
  "Aarogyasri Health Scheme",
  "Pradhan Mantri Fasal Bima",
  "National Social Assistance Programme",
  "Mukhyamantri Sandhya Suraksha",
  "Free Bicycle Scheme",
  "Anila Bhagya LPG Scheme",
];

export interface DistrictData {
  name: string;
  coverageGapScore: number;
  overallUtilization: number;
  population: number;
  eligibleBeneficiaries: number;
  actualBeneficiaries: number;
  topUnderperformingScheme: string;
  cluster: number;
  literacyRate: number;
  schemeData: Record<string, { eligible: number; actual: number }>;
}

export const districts: DistrictData[] = [
  { name: "Bengaluru Urban", coverageGapScore: 0.84, overallUtilization: 85, population: 9621551, eligibleBeneficiaries: 3200000, actualBeneficiaries: 2688000, topUnderperformingScheme: "PMAY Gramin", cluster: 4, literacyRate: 88, schemeData: { "PM Kisan": { eligible: 120000, actual: 108000 }, "Janani Suraksha Yojana": { eligible: 95000, actual: 82000 }, "PMAY Gramin": { eligible: 450000, actual: 320000 }, "Vidya Siri Scholarship": { eligible: 180000, actual: 162000 }, "Aarogyasri Health Scheme": { eligible: 380000, actual: 340000 } } },
  { name: "Mysuru", coverageGapScore: 0.79, overallUtilization: 80, population: 3001127, eligibleBeneficiaries: 1100000, actualBeneficiaries: 869000, topUnderperformingScheme: "Fasal Bima", cluster: 4, literacyRate: 72, schemeData: { "PM Kisan": { eligible: 180000, actual: 150000 }, "Janani Suraksha Yojana": { eligible: 75000, actual: 62000 }, "PMAY Gramin": { eligible: 200000, actual: 165000 }, "Vidya Siri Scholarship": { eligible: 95000, actual: 80000 }, "Aarogyasri Health Scheme": { eligible: 250000, actual: 210000 } } },
  { name: "Shivamogga", coverageGapScore: 0.68, overallUtilization: 72, population: 1755512, eligibleBeneficiaries: 680000, actualBeneficiaries: 462000, topUnderperformingScheme: "NSAP", cluster: 4, literacyRate: 80, schemeData: { "PM Kisan": { eligible: 120000, actual: 90000 }, "Janani Suraksha Yojana": { eligible: 55000, actual: 42000 }, "PMAY Gramin": { eligible: 130000, actual: 98000 }, "Vidya Siri Scholarship": { eligible: 60000, actual: 47000 }, "Aarogyasri Health Scheme": { eligible: 150000, actual: 115000 } } },
  { name: "Dharwad", coverageGapScore: 0.71, overallUtilization: 73, population: 1847023, eligibleBeneficiaries: 720000, actualBeneficiaries: 511000, topUnderperformingScheme: "Anila Bhagya", cluster: 3, literacyRate: 76, schemeData: { "PM Kisan": { eligible: 130000, actual: 98000 }, "Janani Suraksha Yojana": { eligible: 60000, actual: 46000 }, "PMAY Gramin": { eligible: 140000, actual: 108000 }, "Vidya Siri Scholarship": { eligible: 65000, actual: 50000 }, "Aarogyasri Health Scheme": { eligible: 160000, actual: 120000 } } },
  { name: "Udupi", coverageGapScore: 0.82, overallUtilization: 83, population: 1177908, eligibleBeneficiaries: 420000, actualBeneficiaries: 349000, topUnderperformingScheme: "Sandhya Suraksha", cluster: 4, literacyRate: 86, schemeData: { "PM Kisan": { eligible: 75000, actual: 68000 }, "Janani Suraksha Yojana": { eligible: 35000, actual: 31000 }, "PMAY Gramin": { eligible: 80000, actual: 70000 }, "Vidya Siri Scholarship": { eligible: 40000, actual: 36000 }, "Aarogyasri Health Scheme": { eligible: 100000, actual: 88000 } } },
  { name: "Dakshina Kannada", coverageGapScore: 0.80, overallUtilization: 81, population: 2089649, eligibleBeneficiaries: 750000, actualBeneficiaries: 607000, topUnderperformingScheme: "Free Bicycle", cluster: 4, literacyRate: 88, schemeData: { "PM Kisan": { eligible: 100000, actual: 88000 }, "Janani Suraksha Yojana": { eligible: 55000, actual: 48000 }, "PMAY Gramin": { eligible: 120000, actual: 100000 }, "Vidya Siri Scholarship": { eligible: 70000, actual: 62000 }, "Aarogyasri Health Scheme": { eligible: 180000, actual: 155000 } } },
  { name: "Belagavi", coverageGapScore: 0.65, overallUtilization: 67, population: 4779661, eligibleBeneficiaries: 1800000, actualBeneficiaries: 1206000, topUnderperformingScheme: "Vidya Siri", cluster: 3, literacyRate: 73, schemeData: { "PM Kisan": { eligible: 350000, actual: 250000 }, "Janani Suraksha Yojana": { eligible: 120000, actual: 82000 }, "PMAY Gramin": { eligible: 300000, actual: 210000 }, "Vidya Siri Scholarship": { eligible: 140000, actual: 88000 }, "Aarogyasri Health Scheme": { eligible: 320000, actual: 225000 } } },
  { name: "Tumakuru", coverageGapScore: 0.66, overallUtilization: 68, population: 2678980, eligibleBeneficiaries: 980000, actualBeneficiaries: 666000, topUnderperformingScheme: "Aarogyasri", cluster: 3, literacyRate: 75, schemeData: { "PM Kisan": { eligible: 180000, actual: 128000 }, "Janani Suraksha Yojana": { eligible: 70000, actual: 48000 }, "PMAY Gramin": { eligible: 180000, actual: 125000 }, "Vidya Siri Scholarship": { eligible: 80000, actual: 55000 }, "Aarogyasri Health Scheme": { eligible: 200000, actual: 130000 } } },
  { name: "Hassan", coverageGapScore: 0.69, overallUtilization: 70, population: 1776421, eligibleBeneficiaries: 650000, actualBeneficiaries: 455000, topUnderperformingScheme: "PM Kisan", cluster: 3, literacyRate: 76, schemeData: { "PM Kisan": { eligible: 120000, actual: 78000 }, "Janani Suraksha Yojana": { eligible: 48000, actual: 36000 }, "PMAY Gramin": { eligible: 120000, actual: 88000 }, "Vidya Siri Scholarship": { eligible: 55000, actual: 40000 }, "Aarogyasri Health Scheme": { eligible: 140000, actual: 105000 } } },
  { name: "Mandya", coverageGapScore: 0.67, overallUtilization: 69, population: 1808680, eligibleBeneficiaries: 670000, actualBeneficiaries: 462000, topUnderperformingScheme: "Sandhya Suraksha", cluster: 3, literacyRate: 70, schemeData: { "PM Kisan": { eligible: 130000, actual: 92000 }, "Janani Suraksha Yojana": { eligible: 52000, actual: 37000 }, "PMAY Gramin": { eligible: 130000, actual: 92000 }, "Vidya Siri Scholarship": { eligible: 58000, actual: 40000 }, "Aarogyasri Health Scheme": { eligible: 150000, actual: 105000 } } },
  { name: "Vijayapura", coverageGapScore: 0.52, overallUtilization: 54, population: 2175102, eligibleBeneficiaries: 850000, actualBeneficiaries: 459000, topUnderperformingScheme: "Janani Suraksha", cluster: 2, literacyRate: 67, schemeData: { "PM Kisan": { eligible: 160000, actual: 88000 }, "Janani Suraksha Yojana": { eligible: 72000, actual: 35000 }, "PMAY Gramin": { eligible: 170000, actual: 95000 }, "Vidya Siri Scholarship": { eligible: 75000, actual: 40000 }, "Aarogyasri Health Scheme": { eligible: 180000, actual: 100000 } } },
  { name: "Ballari", coverageGapScore: 0.55, overallUtilization: 57, population: 2532383, eligibleBeneficiaries: 950000, actualBeneficiaries: 541000, topUnderperformingScheme: "PMAY Gramin", cluster: 2, literacyRate: 67, schemeData: { "PM Kisan": { eligible: 180000, actual: 105000 }, "Janani Suraksha Yojana": { eligible: 80000, actual: 42000 }, "PMAY Gramin": { eligible: 190000, actual: 100000 }, "Vidya Siri Scholarship": { eligible: 85000, actual: 48000 }, "Aarogyasri Health Scheme": { eligible: 200000, actual: 118000 } } },
  { name: "Chitradurga", coverageGapScore: 0.53, overallUtilization: 55, population: 1660378, eligibleBeneficiaries: 640000, actualBeneficiaries: 352000, topUnderperformingScheme: "Fasal Bima", cluster: 2, literacyRate: 68, schemeData: { "PM Kisan": { eligible: 120000, actual: 65000 }, "Janani Suraksha Yojana": { eligible: 50000, actual: 28000 }, "PMAY Gramin": { eligible: 130000, actual: 72000 }, "Vidya Siri Scholarship": { eligible: 55000, actual: 30000 }, "Aarogyasri Health Scheme": { eligible: 140000, actual: 78000 } } },
  { name: "Davangere", coverageGapScore: 0.56, overallUtilization: 58, population: 1946905, eligibleBeneficiaries: 740000, actualBeneficiaries: 429000, topUnderperformingScheme: "Anila Bhagya", cluster: 2, literacyRate: 75, schemeData: { "PM Kisan": { eligible: 140000, actual: 82000 }, "Janani Suraksha Yojana": { eligible: 58000, actual: 34000 }, "PMAY Gramin": { eligible: 150000, actual: 88000 }, "Vidya Siri Scholarship": { eligible: 65000, actual: 38000 }, "Aarogyasri Health Scheme": { eligible: 160000, actual: 95000 } } },
  { name: "Chamarajanagar", coverageGapScore: 0.51, overallUtilization: 53, population: 1020962, eligibleBeneficiaries: 420000, actualBeneficiaries: 222000, topUnderperformingScheme: "Vidya Siri", cluster: 2, literacyRate: 61, schemeData: { "PM Kisan": { eligible: 80000, actual: 42000 }, "Janani Suraksha Yojana": { eligible: 35000, actual: 18000 }, "PMAY Gramin": { eligible: 90000, actual: 48000 }, "Vidya Siri Scholarship": { eligible: 38000, actual: 18000 }, "Aarogyasri Health Scheme": { eligible: 100000, actual: 52000 } } },
  { name: "Koppal", coverageGapScore: 0.48, overallUtilization: 49, population: 1391292, eligibleBeneficiaries: 560000, actualBeneficiaries: 274000, topUnderperformingScheme: "Aarogyasri", cluster: 1, literacyRate: 68, schemeData: { "PM Kisan": { eligible: 110000, actual: 52000 }, "Janani Suraksha Yojana": { eligible: 48000, actual: 22000 }, "PMAY Gramin": { eligible: 120000, actual: 58000 }, "Vidya Siri Scholarship": { eligible: 50000, actual: 24000 }, "Aarogyasri Health Scheme": { eligible: 120000, actual: 55000 } } },
  { name: "Bidar", coverageGapScore: 0.44, overallUtilization: 46, population: 1703300, eligibleBeneficiaries: 680000, actualBeneficiaries: 312000, topUnderperformingScheme: "PMAY Gramin", cluster: 1, literacyRate: 70, schemeData: { "PM Kisan": { eligible: 130000, actual: 58000 }, "Janani Suraksha Yojana": { eligible: 55000, actual: 24000 }, "PMAY Gramin": { eligible: 140000, actual: 58000 }, "Vidya Siri Scholarship": { eligible: 60000, actual: 26000 }, "Aarogyasri Health Scheme": { eligible: 150000, actual: 68000 } } },
  { name: "Raichur", coverageGapScore: 0.41, overallUtilization: 43, population: 1924773, eligibleBeneficiaries: 780000, actualBeneficiaries: 335000, topUnderperformingScheme: "Janani Suraksha", cluster: 1, literacyRate: 59, schemeData: { "PM Kisan": { eligible: 150000, actual: 62000 }, "Janani Suraksha Yojana": { eligible: 65000, actual: 25000 }, "PMAY Gramin": { eligible: 160000, actual: 65000 }, "Vidya Siri Scholarship": { eligible: 70000, actual: 28000 }, "Aarogyasri Health Scheme": { eligible: 170000, actual: 70000 } } },
  { name: "Kalaburagi", coverageGapScore: 0.38, overallUtilization: 40, population: 2564892, eligibleBeneficiaries: 1050000, actualBeneficiaries: 420000, topUnderperformingScheme: "Vidya Siri", cluster: 1, literacyRate: 64, schemeData: { "PM Kisan": { eligible: 200000, actual: 78000 }, "Janani Suraksha Yojana": { eligible: 85000, actual: 32000 }, "PMAY Gramin": { eligible: 220000, actual: 82000 }, "Vidya Siri Scholarship": { eligible: 95000, actual: 34000 }, "Aarogyasri Health Scheme": { eligible: 230000, actual: 88000 } } },
  { name: "Yadgir", coverageGapScore: 0.35, overallUtilization: 38, population: 1172985, eligibleBeneficiaries: 500000, actualBeneficiaries: 190000, topUnderperformingScheme: "Aarogyasri", cluster: 1, literacyRate: 51, schemeData: { "PM Kisan": { eligible: 95000, actual: 32000 }, "Janani Suraksha Yojana": { eligible: 42000, actual: 14000 }, "PMAY Gramin": { eligible: 110000, actual: 38000 }, "Vidya Siri Scholarship": { eligible: 45000, actual: 15000 }, "Aarogyasri Health Scheme": { eligible: 115000, actual: 38000 } } },
];

export const associationRules = [
  { if: "PM Kisan", then: "Pradhan Mantri Fasal Bima", support: 72, confidence: 84, explanation: "Districts with low farmer registration also miss crop insurance enrollment" },
  { if: "Janani Suraksha Yojana", then: "Aarogyasri Health Scheme", support: 68, confidence: 79, explanation: "Areas with poor maternal health outreach also show low health insurance coverage" },
  { if: "PMAY Gramin", then: "Mukhyamantri Sandhya Suraksha", support: 61, confidence: 75, explanation: "Districts lacking housing schemes also miss elderly pension coverage" },
  { if: "Vidya Siri Scholarship", then: "Free Bicycle Scheme", support: 58, confidence: 71, explanation: "Education scholarship gaps correlate with low bicycle distribution to students" },
  { if: "Pradhan Mantri Fasal Bima", then: "National Social Assistance Programme", support: 54, confidence: 69, explanation: "Low crop insurance districts also underperform in social assistance delivery" },
  { if: "Anila Bhagya LPG Scheme", then: "PMAY Gramin", support: 51, confidence: 66, explanation: "LPG connection gaps align with housing scheme underperformance" },
];

export const clusters = [
  { id: 1, color: "red", label: "Critically Underserved", districts: ["Kalaburagi", "Yadgir", "Raichur", "Bidar", "Koppal"], avgCoverage: 41, characteristics: "Low literacy, high agricultural population", recommendation: "Immediate targeted outreach required" },
  { id: 2, color: "orange", label: "Moderately Underserved", districts: ["Vijayapura", "Ballari", "Chitradurga", "Davangere", "Chamarajanagar"], avgCoverage: 54, characteristics: "Moderate infrastructure, awareness gaps", recommendation: "Focused awareness camps needed" },
  { id: 3, color: "yellow", label: "Average Performing", districts: ["Belagavi", "Tumakuru", "Hassan", "Mandya", "Dharwad"], avgCoverage: 67, characteristics: "Decent infrastructure, average outreach", recommendation: "Monitor and maintain" },
  { id: 4, color: "green", label: "Well Performing", districts: ["Bengaluru Urban", "Mysuru", "Shivamogga", "Udupi", "Dakshina Kannada"], avgCoverage: 81, characteristics: "High literacy, good urban infrastructure", recommendation: "Use as model for other districts" },
];

export const trendData: Record<string, number[]> = {
  "PM Kisan": [180000, 320000, 450000, 620000, 780000, 920000],
  "Janani Suraksha Yojana": [95000, 140000, 210000, 280000, 350000, 410000],
  "PMAY Gramin": [120000, 250000, 380000, 510000, 620000, 740000],
  "Vidya Siri Scholarship": [60000, 95000, 150000, 220000, 310000, 380000],
  "Aarogyasri Health Scheme": [200000, 340000, 480000, 620000, 750000, 880000],
  "Pradhan Mantri Fasal Bima": [110000, 190000, 280000, 370000, 460000, 550000],
  "National Social Assistance Programme": [150000, 220000, 310000, 400000, 490000, 570000],
  "Mukhyamantri Sandhya Suraksha": [80000, 130000, 200000, 280000, 360000, 430000],
  "Free Bicycle Scheme": [45000, 80000, 130000, 190000, 260000, 320000],
  "Anila Bhagya LPG Scheme": [70000, 120000, 190000, 270000, 350000, 420000],
};
