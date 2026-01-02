// Utility to add sample news article with Kannada content
import { addNewsArticle } from '@/services/newsService';
import { Timestamp } from 'firebase/firestore';

export const addSampleNewsArticle = async () => {
  try {
    const sampleArticle = {
      title: {
        en: "New Education Program Launched in Rural Karnataka",
        kn: "ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕದಲ್ಲಿ ಹೊಸ ಶಿಕ್ಷಣ ಕಾರ್ಯಕ್ರಮ ಪ್ರಾರಂಭ"
      },
      excerpt: {
        en: "CGAE Trust launches comprehensive education program to improve literacy rates in rural communities across Karnataka state.",
        kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಗ್ರಾಮೀಣ ಸಮುದಾಯಗಳಲ್ಲಿ ಸಾಕ್ಷರತೆ ದರವನ್ನು ಸುಧಾರಿಸಲು CGAE ಟ್ರಸ್ಟ್ ಸಮಗ್ರ ಶಿಕ್ಷಣ ಕಾರ್ಯಕ್ರಮವನ್ನು ಪ್ರಾರಂಭಿಸಿದೆ."
      },
      content: {
        en: `CGAE Trust is proud to announce the launch of our new comprehensive education program aimed at improving literacy rates and educational opportunities in rural Karnataka.

The program includes:
- Computer literacy training for youth and adults
- English language classes
- Vocational skills development
- Women's empowerment through education
- Child education support

This initiative will benefit over 500 families across 10 villages in the region. The program is designed to provide sustainable educational opportunities that will help community members improve their livelihoods and contribute to local development.

"Education is the foundation of all development," said our program coordinator. "By investing in education, we are investing in the future of these communities."

The program will run for 12 months with ongoing support and evaluation to ensure maximum impact.`,
        kn: `ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕದಲ್ಲಿ ಸಾಕ್ಷರತೆ ದರ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಅವಕಾಶಗಳನ್ನು ಸುಧಾರಿಸುವ ಗುರಿಯನ್ನು ಹೊಂದಿರುವ ನಮ್ಮ ಹೊಸ ಸಮಗ್ರ ಶಿಕ್ಷಣ ಕಾರ್ಯಕ್ರಮದ ಪ್ರಾರಂಭವನ್ನು CGAE ಟ್ರಸ್ಟ್ ಘೋಷಿಸಲು ಹೆಮ್ಮೆಪಡುತ್ತದೆ.

ಈ ಕಾರ್ಯಕ್ರಮವು ಒಳಗೊಂಡಿದೆ:
- ಯುವಕರು ಮತ್ತು ವಯಸ್ಕರಿಗೆ ಕಂಪ್ಯೂಟರ್ ಸಾಕ್ಷರತೆ ತರಬೇತಿ
- ಇಂಗ್ಲಿಷ್ ಭಾಷಾ ತರಗತಿಗಳು
- ವೃತ್ತಿಪರ ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ
- ಶಿಕ್ಷಣದ ಮೂಲಕ ಮಹಿಳಾ ಸಬಲೀಕರಣ
- ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಬೆಂಬಲ

ಈ ಉಪಕ್ರಮವು ಪ್ರದೇಶದ 10 ಹಳ್ಳಿಗಳಲ್ಲಿ 500 ಕ್ಕೂ ಹೆಚ್ಚು ಕುಟುಂಬಗಳಿಗೆ ಪ್ರಯೋಜನ ನೀಡುತ್ತದೆ. ಸಮುದಾಯದ ಸದಸ್ಯರು ತಮ್ಮ ಜೀವನೋಪಾಯವನ್ನು ಸುಧಾರಿಸಲು ಮತ್ತು ಸ್ಥಳೀಯ ಅಭಿವೃದ್ಧಿಗೆ ಕೊಡುಗೆ ನೀಡಲು ಸಹಾಯ ಮಾಡುವ ಸುಸ್ಥಿರ ಶೈಕ್ಷಣಿಕ ಅವಕಾಶಗಳನ್ನು ಒದಗಿಸಲು ಈ ಕಾರ್ಯಕ್ರಮವನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.

"ಶಿಕ್ಷಣವು ಎಲ್ಲಾ ಅಭಿವೃದ್ಧಿಯ ಅಡಿಪಾಯವಾಗಿದೆ" ಎಂದು ನಮ್ಮ ಕಾರ್ಯಕ್ರಮ ಸಂಯೋಜಕರು ಹೇಳಿದರು. "ಶಿಕ್ಷಣದಲ್ಲಿ ಹೂಡಿಕೆ ಮಾಡುವ ಮೂಲಕ, ನಾವು ಈ ಸಮುದಾಯಗಳ ಭವಿಷ್ಯದಲ್ಲಿ ಹೂಡಿಕೆ ಮಾಡುತ್ತಿದ್ದೇವೆ."

ಗರಿಷ್ಠ ಪ್ರಭಾವವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ನಿರಂತರ ಬೆಂಬಲ ಮತ್ತು ಮೌಲ್ಯಮಾಪನದೊಂದಿಗೆ ಈ ಕಾರ್ಯಕ್ರಮವು 12 ತಿಂಗಳುಗಳ ಕಾಲ ನಡೆಯುತ್ತದೆ.`
      },
      category: "Education",
      author: "CGAE Trust Team",
      featured: true,
      published: true,
      publishedAt: Timestamp.now()
    };

    const articleId = await addNewsArticle(sampleArticle);
    console.log('Sample article created with ID:', articleId);
    return articleId;
  } catch (error) {
    console.error('Error creating sample article:', error);
    throw error;
  }
};