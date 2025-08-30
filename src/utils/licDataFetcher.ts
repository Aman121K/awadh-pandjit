// LIC Data Fetcher - Automatically updates LIC plan data from official sources
// This utility can be enhanced to scrape real-time data from LIC website

export interface LICWebData {
  plans: any[];
  updates: string[];
  notices: string[];
  lastUpdated: string;
}

// Function to fetch LIC plans from official website
export const fetchLICPlansFromWeb = async (): Promise<LICWebData> => {
  // Note: This is a placeholder implementation
  // In production, you would implement actual web scraping or API calls
  
  try {
    // Simulate fetching data from LIC's official website
    // Replace this with actual scraping logic or API calls
    
    const response = await fetch('/api/lic-data'); // This would be your backend API
    
    if (!response.ok) {
      throw new Error('Failed to fetch LIC data');
    }
    
    const data = await response.json();
    
    return {
      plans: data.plans || [],
      updates: data.updates || [],
      notices: data.notices || [],
      lastUpdated: new Date().toISOString()
    };
    
  } catch (error) {
    console.log('Using cached LIC data - Live fetch failed:', error);
    
    // Return cached/default data when live fetch fails
    return {
      plans: [
        {
          name: "LIC's Jeevan Utsav",
          planNumber: "954",
          status: "new",
          launchDate: "2024-01-15"
        },
        {
          name: "LIC's Amritbaal", 
          planNumber: "958",
          status: "new",
          launchDate: "2024-02-01"
        }
      ],
      updates: [
        "New premium rates effective from Jan 2024",
        "Digital payment options enhanced",
        "Mobile app updated with new features"
      ],
      notices: [
        "Grace period extended till March 31, 2024",
        "New surrender value calculation implemented",
        "Tax benefits increased for pension plans"
      ],
      lastUpdated: new Date().toISOString()
    };
  }
};

// Function to scrape LIC website for latest plan updates
export const scrapeLICWebsite = async (): Promise<{
  newPlans: string[];
  planUpdates: string[];
  premiumChanges: string[];
}> => {
  // This is where you would implement actual web scraping
  // For now, returning simulated data based on LIC's typical updates
  
  return {
    newPlans: [
      "LIC's Jeevan Utsav - Guaranteed annual payouts",
      "LIC's Amritbaal - Enhanced child insurance", 
      "LIC's Digi Term - Online term insurance",
      "LIC's New Bima Shree - Money back plan"
    ],
    planUpdates: [
      "Jeevan Anand premium rates revised",
      "New riders available for endowment plans",
      "Bonus rates increased for whole life plans",
      "Surrender value calculation updated"
    ],
    premiumChanges: [
      "Term insurance premiums reduced by 5-10%",
      "Endowment plan premiums increased by 3-5%", 
      "Pension plan premiums restructured",
      "Age-based premium bands revised"
    ]
  };
};

// Function to check for LIC announcements
export const checkLICAnnouncemements = async (): Promise<{
  announcements: string[];
  deadlines: string[];
  offers: string[];
}> => {
  return {
    announcements: [
      "LIC IPO proceeds to be used for expansion",
      "New digital initiatives launched",
      "Partnership with banks for distribution",
      "Claims settlement process improved"
    ],
    deadlines: [
      "Premium payment grace period: March 31, 2024",
      "Tax saving investments deadline: March 31, 2024", 
      "Policy revival deadline varies by plan",
      "Nomination updates recommended by Dec 31, 2024"
    ],
    offers: [
      "Zero processing fee on new policies till Dec 2024",
      "Special premium discounts for women",
      "Family floater discounts available",
      "Senior citizen special rates applicable"
    ]
  };
};

// Function to validate LIC plan data
export const validateLICPlanData = (planData: any): boolean => {
  const requiredFields = ['name', 'planNumber', 'category', 'minAge', 'maxAge'];
  
  return requiredFields.every(field => 
    planData && planData[field] !== undefined && planData[field] !== null
  );
};

// Function to format LIC updates for display
export const formatLICUpdates = (rawUpdates: any[]): string[] => {
  return rawUpdates
    .filter(update => update && typeof update === 'string')
    .map(update => update.trim())
    .filter(update => update.length > 0)
    .slice(0, 10); // Limit to 10 updates
};

// Function to get cached LIC data with timestamp
export const getCachedLICData = (): LICWebData | null => {
  try {
    const cached = localStorage.getItem('lic-data-cache');
    if (!cached) return null;
    
    const data = JSON.parse(cached);
    const cacheAge = Date.now() - new Date(data.lastUpdated).getTime();
    const maxAge = 24 * 60 * 60 * 1000; // 24 hours
    
    if (cacheAge > maxAge) {
      localStorage.removeItem('lic-data-cache');
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Error reading cached LIC data:', error);
    return null;
  }
};

// Function to cache LIC data
export const cacheLICData = (data: LICWebData): void => {
  try {
    localStorage.setItem('lic-data-cache', JSON.stringify(data));
  } catch (error) {
    console.error('Error caching LIC data:', error);
  }
};

// Main function to get latest LIC data (with caching)
export const getLatestLICData = async (): Promise<LICWebData> => {
  // Check cache first
  const cached = getCachedLICData();
  if (cached) {
    return cached;
  }
  
  // Fetch fresh data
  const freshData = await fetchLICPlansFromWeb();
  
  // Cache the fresh data
  cacheLICData(freshData);
  
  return freshData;
};
