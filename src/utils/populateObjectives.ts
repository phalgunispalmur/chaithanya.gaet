import { updateAboutData, getWebsiteData } from '@/services/firestore';

export const populateStructuredObjectives = async () => {
  console.log('🚀 Populating structured objectives...');
  
  const structuredObjectives = [
    "Objectives of Chaithanya Grameena Abhiruddhi Educational Trust (R)",
    "",
    "**Community Development**",
    "* To promote inclusive and sustainable development in rural and semi-urban communities through need-based social interventions.",
    "* To improve access to basic amenities such as sanitation, clean drinking water, and community infrastructure.",
    "* To encourage community participation and self-reliance for long-term development.",
    "",
    "**Youth Empowerment**",
    "* To enhance employability of youth through skill development, vocational training, and career guidance programs.",
    "* To support leadership development, entrepreneurship, and innovation among rural youth.",
    "* To provide guidance for education, competitive exams, and livelihood opportunities.",
    "",
    "**Women Empowerment**",
    "* To empower women socially and economically through self-help groups, livelihood training, and income-generation activities.",
    "* To promote gender equality, women's rights, and awareness on health, nutrition, and legal issues.",
    "* To support education and capacity building of women for independent decision-making.",
    "",
    "**Health**",
    "* To improve community health standards by organizing health awareness programs, medical camps, and preventive healthcare initiatives.",
    "* To promote maternal and child health, nutrition, and hygiene practices.",
    "* To support access to basic healthcare services for underprivileged populations.",
    "",
    "**Education**",
    "* To promote quality education among children and youth from disadvantaged backgrounds.",
    "* To support schools and students through scholarships, learning materials, digital education, and mentoring.",
    "* To reduce school dropouts and encourage higher education."
  ];

  try {
    // Get existing data to preserve vision
    const existingData = await getWebsiteData();
    
    await updateAboutData({
      vision: existingData?.about?.vision || '', // Preserve existing vision
      objectives: structuredObjectives
    });
    
    console.log('✅ Structured objectives populated successfully!');
    return { success: true };
  } catch (error) {
    console.error('❌ Error populating objectives:', error);
    throw error;
  }
};