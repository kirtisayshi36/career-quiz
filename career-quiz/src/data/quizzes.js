import { fields } from "./fields";

const opt = (label, main, second) => ({
  label,
  pts: second ? { [main]: 2, [second]: 1 } : { [main]: 2 }
});

const fieldCategories = Object.fromEntries(
  Object.entries(fields).map(([k, f]) => [k, { name: f.name, blurb: f.blurb, fields: [k] }])
);

export const quizzes = {
  field: {
    title: "Find Your Business Field",
    desc: "12 quick questions that match you to a field of business.",
    categories: fieldCategories,
    questions: [
      { text: "Which school project sounds most fun?", options: [
        opt("Making a budget for a club", "fin", "mgmt"), opt("Designing a poster campaign", "mkt"),
        opt("Planning a school dance", "hosp", "mgmt"), opt("Starting a small business", "ent", "mkt") ] },
      { text: "What would you rather spend an afternoon doing?", options: [
        opt("Analyzing a spreadsheet", "fin"), opt("Making a video ad", "mkt", "ent"),
        opt("Hosting guests at an event", "hosp"), opt("Organizing a team schedule", "mgmt") ] },
      { text: "Your friends would say you are...", options: [
        opt("Detail-oriented", "fin", "mgmt"), opt("Creative", "mkt", "ent"),
        opt("Welcoming", "hosp"), opt("A natural leader", "mgmt", "ent") ] },
      { text: "Which news story would you click first?", options: [
        opt("Stock market moves", "fin"), opt("A viral brand campaign", "mkt"),
        opt("A new hotel or theme park opening", "hosp"), opt("A teen founder's startup", "ent") ] },
      { text: "In a group project, you usually...", options: [
        opt("Track the deadlines", "mgmt"), opt("Pitch the big ideas", "ent", "mkt"),
        opt("Check the numbers", "fin"), opt("Make sure everyone feels included", "hosp", "mgmt") ] },
      { text: "Which problem would you most like to solve?", options: [
        opt("A store that loses money", "fin", "mgmt"), opt("A product nobody knows about", "mkt"),
        opt("Long lines and unhappy customers", "hosp"), opt("A need no company is meeting", "ent") ] },
      { text: "Pick a dream workplace.", options: [
        opt("A bank or investment firm", "fin"), opt("An ad agency", "mkt"),
        opt("A resort or event venue", "hosp"), opt("My own company", "ent") ] },
      { text: "How do you feel about risk?", options: [
        opt("I like to measure it carefully", "fin"), opt("I will take big chances for big rewards", "ent"),
        opt("I prefer steady plans", "mgmt"), opt("I enjoy trying bold new ideas", "mkt", "ent") ] },
      { text: "Which skill do you most want to build?", options: [
        opt("Financial analysis", "fin"), opt("Persuasion and storytelling", "mkt"),
        opt("Customer service", "hosp"), opt("Leading a team", "mgmt") ] },
      { text: "A great day at work looks like...", options: [
        opt("Solving a tough numbers puzzle", "fin"), opt("Launching a campaign that takes off", "mkt"),
        opt("Guests leaving happy", "hosp"), opt("Running a smooth operation", "mgmt") ] },
      { text: "Which class do you enjoy most?", options: [
        opt("Math or accounting", "fin"), opt("Art, English, or media", "mkt"),
        opt("Foreign language or culinary", "hosp"), opt("Business or economics", "ent", "mgmt") ] },
      { text: "Where do you see yourself in 10 years?", options: [
        opt("Managing money for others", "fin"), opt("Leading a brand", "mkt", "mgmt"),
        opt("Running an experience-based business", "hosp", "ent"), opt("Owning my own business", "ent") ] }
    ]
  },

  workstyle: {
    title: "Work Style Quiz",
    desc: "Learn how you like to work, then see which fields fit that style.",
    categories: {
      lead: { name: "The Leader", blurb: "You like guiding people and making decisions.", fields: ["mgmt", "ent"] },
      analyze: { name: "The Analyst", blurb: "You like data, logic, and getting things exactly right.", fields: ["fin", "mgmt"] },
      create: { name: "The Creator", blurb: "You like new ideas, design, and storytelling.", fields: ["mkt", "ent"] },
      connect: { name: "The Connector", blurb: "You like people, service, and building relationships.", fields: ["hosp", "mkt"] }
    },
    questions: [
      { text: "When a problem shows up, you first...", options: [
        { label: "Take charge and assign tasks", pts: { lead: 2 } }, { label: "Gather data", pts: { analyze: 2 } },
        { label: "Brainstorm new ideas", pts: { create: 2 } }, { label: "Ask people what they need", pts: { connect: 2 } } ] },
      { text: "Your ideal team role is...", options: [
        { label: "Captain", pts: { lead: 2 } }, { label: "Strategist", pts: { analyze: 2 } },
        { label: "Designer", pts: { create: 2 } }, { label: "Host", pts: { connect: 2 } } ] },
      { text: "You feel most proud when you...", options: [
        { label: "Reach a team goal", pts: { lead: 2 } }, { label: "Find the right answer", pts: { analyze: 2 } },
        { label: "Make something original", pts: { create: 2 } }, { label: "Help someone", pts: { connect: 2 } } ] },
      { text: "Pick a task.", options: [
        { label: "Run a meeting", pts: { lead: 2 } }, { label: "Build a chart", pts: { analyze: 2 } },
        { label: "Write a slogan", pts: { create: 2 } }, { label: "Welcome new members", pts: { connect: 2 } } ] },
      { text: "You prefer a job that is...", options: [
        { label: "Full of responsibility", pts: { lead: 2 } }, { label: "Structured and precise", pts: { analyze: 2 } },
        { label: "Open-ended and creative", pts: { create: 2 } }, { label: "Social and active", pts: { connect: 2 } } ] }
    ]
  },

  values: {
    title: "Career Values Quiz",
    desc: "Find out what matters most to you in a future job.",
    categories: {
      money: { name: "Earning Potential", blurb: "You want strong income and financial growth.", fields: ["fin", "ent"] },
      freedom: { name: "Independence", blurb: "You want freedom and control over your work.", fields: ["ent", "mkt"] },
      stability: { name: "Stability", blurb: "You want a steady path and clear structure.", fields: ["mgmt", "fin"] },
      people: { name: "Helping People", blurb: "You want your work to improve other people's day.", fields: ["hosp", "mgmt"] }
    },
    questions: [
      { text: "Most important in a job?", options: [
        { label: "High pay", pts: { money: 2 } }, { label: "Being my own boss", pts: { freedom: 2 } },
        { label: "Job security", pts: { stability: 2 } }, { label: "Helping others", pts: { people: 2 } } ] },
      { text: "Pick a perk.", options: [
        { label: "Big bonuses", pts: { money: 2 } }, { label: "Flexible schedule", pts: { freedom: 2 } },
        { label: "Clear promotions", pts: { stability: 2 } }, { label: "Happy customers", pts: { people: 2 } } ] },
      { text: "You would rather...", options: [
        { label: "Earn more with more risk", pts: { money: 2 } }, { label: "Build my own idea", pts: { freedom: 2 } },
        { label: "Follow a proven path", pts: { stability: 2 } }, { label: "Serve my community", pts: { people: 2 } } ] },
      { text: "Success means...", options: [
        { label: "Financial wealth", pts: { money: 2 } }, { label: "Total independence", pts: { freedom: 2 } },
        { label: "A secure life", pts: { stability: 2 } }, { label: "Making a difference", pts: { people: 2 } } ] }
    ]
  }
};
