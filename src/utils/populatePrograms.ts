import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const populateInitialPrograms = async () => {
  console.log('🚀 Starting to populate programs...');
  
  const programs = [
    // Computer Training Programs
    {
      title: "Computer Training Programs",
      description: "Provided free computer education to rural youth, women, and persons with disabilities to improve employability and digital literacy. Training included basic computer operations and practical usage.",
      category: "education",
      year: "2022-2025",
      location: "Devalapura, Danayakanakere, Haruvanahalli, Chilakanahatti, Lokappanahola, Ayyanahalli, Narayanadevarakere, Varadapura, Marabbihal, Upanayakanahalli",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Sewing Training for Women
    {
      title: "Sewing Training for Women",
      description: "Conducted sewing and tailoring training programs to help rural women gain income-generating skills and financial independence.",
      category: "women",
      year: "2024",
      location: "Narayanadevarakere, Upanayakanahalli",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Health & Wellness Programs - Heart Health Camp
    {
      title: "Heart Health Camp",
      description: "Organized medical camps to promote preventive healthcare and heart health awareness in rural areas.",
      category: "health",
      year: "2023",
      location: "Devalapura, Mariyammanahalli",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Health & Wellness Programs - Blood Donation Camp
    {
      title: "Blood Donation Camp",
      description: "Organized voluntary blood donation camps to promote community health and emergency blood availability.",
      category: "health",
      year: "2023",
      location: "Devalapura, Mariyammanahalli",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Child Protection & Legal Awareness - POCSO Act
    {
      title: "POCSO Act Awareness Program",
      description: "Awareness programs educating communities, parents, and youth about POCSO Act and child safety measures.",
      category: "child",
      year: "2024-2025",
      location: "Hosapete & Vijayanagara District",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Child Protection & Legal Awareness - Child Marriage Prevention
    {
      title: "Child Marriage Prevention Campaign",
      description: "Community awareness programs focused on preventing child marriage and promoting education for children.",
      category: "child",
      year: "2024-2025",
      location: "Hosapete & Vijayanagara District",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Child Protection & Legal Awareness - Child Rights
    {
      title: "Child Rights & Protection Laws Awareness",
      description: "Educational programs about child rights and protection laws to create awareness among communities.",
      category: "child",
      year: "2024-2025",
      location: "Hosapete & Vijayanagara District",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Women & Child Welfare - Beti Bachao Beti Padhao
    {
      title: "Beti Bachao Beti Padhao Campaign",
      description: "Campaign promoting girl child education, gender equality, and women's rights through public awareness events.",
      category: "women",
      year: "2025",
      location: "Hosapete, Vijayanagara",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Women & Child Welfare - Women's Day Programs
    {
      title: "National & International Women's Day Programs",
      description: "Special programs celebrating women's achievements and promoting gender equality and women's empowerment.",
      category: "women",
      year: "2025",
      location: "Hosapete, Vijayanagara",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Environmental & Animal Welfare
    {
      title: "Animal Welfare - Drinking Water for Wildlife",
      description: "Provided drinking water arrangements for animals and birds during summer months in reserved forest areas.",
      category: "social",
      year: "2024",
      location: "Devalapura (Forest Area)",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Drinking Water Facilities (CSR Program)
    {
      title: "Drinking Water Facilities (CSR Program)",
      description: "Installed and maintained drinking water kiosks supplying clean water twice daily for the public, especially benefiting travelers and nearby communities.",
      category: "social",
      year: "2024",
      location: "Mariyammanahalli (M.M. Halli)",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    // Ongoing Programs
    {
      title: "Computer Training Courses (Ongoing)",
      description: "Regular computer training courses conducted across villages with new batches added every year. Includes special programs for persons with disabilities.",
      category: "education",
      year: "Ongoing",
      location: "Multiple Villages",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    {
      title: "Child Marriage & POCSO Awareness (Ongoing)",
      description: "District-wide ongoing awareness initiatives about child marriage prevention and POCSO Act implementation.",
      category: "child",
      year: "Ongoing",
      location: "Vijayanagara District",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    
    {
      title: "Drinking Water Support (Summer Program)",
      description: "Seasonal program providing drinking water support during summer months, including maintenance and monitoring of water facilities.",
      category: "social",
      year: "Recurring",
      location: "Multiple Locations",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    }
  ];

  try {
    let successCount = 0;
    let errorCount = 0;

    for (const program of programs) {
      try {
        await addDoc(collection(db, 'programs'), program);
        console.log(`✅ Added: ${program.title}`);
        successCount++;
        
        // Add a small delay to avoid overwhelming the API
        await new Promise(resolve => setTimeout(resolve, 200));
      } catch (error) {
        console.error(`❌ Failed to add: ${program.title}`, error);
        errorCount++;
      }
    }

    console.log(`\n🎉 Population complete!`);
    console.log(`✅ Successfully added: ${successCount} programs`);
    console.log(`❌ Failed to add: ${errorCount} programs`);
    
    return { success: successCount, errors: errorCount };
  } catch (error) {
    console.error('❌ Error during population:', error);
    throw error;
  }
};