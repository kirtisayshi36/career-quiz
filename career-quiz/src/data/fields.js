// Edit this file to change fields and careers. "hidden: true" marks lesser-known careers.
export const fields = {
  mgmt: {
    name: "Business Management & Administration",
    emoji: "🏢",
    blurb: "You like organizing people and processes so things run smoothly and goals get met.",
    careers: [
      { title: "Operations Manager", desc: "Keeps daily work running efficiently and fixes bottlenecks.", education: "Bachelor's degree typical", skills: ["Planning", "Leadership", "Problem solving"] },
      { title: "Human Resources Specialist", desc: "Recruits, onboards, and supports employees.", education: "Bachelor's degree typical", skills: ["Communication", "Fairness", "Organization"] },
      { title: "Project Manager", desc: "Leads teams to finish projects on time and on budget.", education: "Bachelor's degree typical", skills: ["Scheduling", "Teamwork", "Budgeting"] },
      { title: "Management Analyst", desc: "Studies how a company works and recommends improvements.", education: "Bachelor's degree typical", skills: ["Research", "Analysis", "Presenting"] },
      { title: "Supply Chain Coordinator", desc: "Tracks how products move from suppliers to customers.", education: "Bachelor's degree typical", skills: ["Logistics", "Detail focus", "Negotiation"], hidden: true },
      { title: "Compliance Officer", desc: "Makes sure a company follows laws and regulations.", education: "Bachelor's degree typical", skills: ["Research", "Ethics", "Writing"], hidden: true }
    ]
  },
  fin: {
    name: "Finance",
    emoji: "💰",
    blurb: "You enjoy numbers, patterns, and using data to make smart money decisions.",
    careers: [
      { title: "Financial Analyst", desc: "Studies financial data to guide business and investment choices.", education: "Bachelor's degree typical", skills: ["Excel", "Analysis", "Communication"] },
      { title: "Accountant", desc: "Records, audits, and explains a company's finances.", education: "Bachelor's degree typical", skills: ["Accuracy", "Math", "Ethics"] },
      { title: "Personal Financial Advisor", desc: "Helps people plan savings, investing, and retirement.", education: "Bachelor's degree typical", skills: ["Trust building", "Planning", "Listening"] },
      { title: "Banker / Loan Officer", desc: "Evaluates and approves loans for people and businesses.", education: "Bachelor's degree typical", skills: ["Risk judgment", "Customer service", "Math"] },
      { title: "Credit Analyst", desc: "Judges how likely a borrower is to repay a loan.", education: "Bachelor's degree typical", skills: ["Analysis", "Research", "Writing"], hidden: true },
      { title: "Actuary", desc: "Uses statistics to measure the cost of risk for insurers.", education: "Bachelor's degree plus exams", skills: ["Statistics", "Problem solving", "Patience"], hidden: true }
    ]
  },
  mkt: {
    name: "Marketing",
    emoji: "📣",
    blurb: "You're creative and curious about what makes people notice, care, and buy.",
    careers: [
      { title: "Marketing Manager", desc: "Plans campaigns and guides the brand's message.", education: "Bachelor's degree typical", skills: ["Strategy", "Creativity", "Leadership"] },
      { title: "Social Media Manager", desc: "Builds a brand's audience and content online.", education: "Varies; degree helpful", skills: ["Writing", "Trends", "Analytics"] },
      { title: "Sales Representative", desc: "Matches customers with products that solve their needs.", education: "Varies by industry", skills: ["Persuasion", "Listening", "Resilience"] },
      { title: "Brand Manager", desc: "Protects and grows how the public sees a brand.", education: "Bachelor's degree typical", skills: ["Storytelling", "Research", "Teamwork"] },
      { title: "Market Research Analyst", desc: "Studies customers and competitors to guide decisions.", education: "Bachelor's degree typical", skills: ["Statistics", "Surveys", "Curiosity"], hidden: true },
      { title: "Merchandiser", desc: "Chooses and displays products to boost sales.", education: "Varies; degree helpful", skills: ["Visual sense", "Trends", "Planning"], hidden: true }
    ]
  },
  hosp: {
    name: "Hospitality & Tourism",
    emoji: "🧳",
    blurb: "You love creating great experiences for guests, travelers, and crowds.",
    careers: [
      { title: "Hotel Manager", desc: "Oversees staff, guests, and operations at a property.", education: "Degree or experience", skills: ["Service", "Leadership", "Calm under pressure"] },
      { title: "Event Planner", desc: "Organizes conferences, weddings, and festivals.", education: "Bachelor's degree typical", skills: ["Organization", "Budgeting", "Creativity"] },
      { title: "Restaurant Manager", desc: "Runs a restaurant's staff, supplies, and service.", education: "Varies; experience valued", skills: ["Leadership", "Multitasking", "Customer care"] },
      { title: "Travel Consultant", desc: "Designs trips and handles bookings for clients.", education: "Varies", skills: ["Research", "Sales", "Detail focus"] },
      { title: "Revenue Manager", desc: "Sets room and ticket prices to maximize income.", education: "Bachelor's degree typical", skills: ["Data analysis", "Pricing", "Forecasting"], hidden: true },
      { title: "Destination Marketing Specialist", desc: "Promotes a city or region to visitors.", education: "Bachelor's degree typical", skills: ["Marketing", "Writing", "Partnerships"], hidden: true }
    ]
  },
  ent: {
    name: "Entrepreneurship",
    emoji: "🚀",
    blurb: "You spot problems, take initiative, and want to build something of your own.",
    careers: [
      { title: "Startup Founder", desc: "Creates a new company and builds it from scratch.", education: "No set path", skills: ["Vision", "Risk taking", "Persistence"] },
      { title: "Small Business Owner", desc: "Runs a local company and handles every part of it.", education: "No set path", skills: ["Budgeting", "Customer focus", "Hustle"] },
      { title: "Franchise Owner", desc: "Runs a business using an established brand's system.", education: "No set path", skills: ["Management", "Following systems", "Finance"] },
      { title: "Product Manager", desc: "Decides what a company should build and why.", education: "Bachelor's degree typical", skills: ["Prioritizing", "User empathy", "Communication"] },
      { title: "Venture Capital Analyst", desc: "Evaluates startups for investment.", education: "Bachelor's degree typical", skills: ["Research", "Finance", "Networking"], hidden: true },
      { title: "Business Incubator Coordinator", desc: "Helps new startups with mentors and resources.", education: "Bachelor's degree typical", skills: ["Mentoring", "Networking", "Organization"], hidden: true }
    ]
  }
};
