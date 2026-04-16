// =============================================
//   OB MCQ QUESTION BANK — 100 Questions
//   Organizational Behavior
// =============================================

const QUESTIONS = [
  // ── TOPIC 1: Introduction to OB ──────────────────────────────────
  {
    id: 1,
    topic: "Introduction to OB",
    question: "Organizational Behavior (OB) is best defined as:",
    options: [
      "A field that studies the impact of individuals, groups, and structure on behavior within organizations",
      "The study of financial decisions made by organizations",
      "A branch of economics focusing on labor markets",
      "The analysis of organizational structures and hierarchies only"
    ],
    answer: 0
  },
  {
    id: 2,
    topic: "Introduction to OB",
    question: "Which of the following is NOT a primary goal of Organizational Behavior?",
    options: [
      "Describe human behavior at work",
      "Predict future behavior",
      "Control human behavior",
      "Maximize shareholder profits"
    ],
    answer: 3
  },
  {
    id: 3,
    topic: "Introduction to OB",
    question: "The 'Hawthorne Studies' contributed to OB by discovering that:",
    options: [
      "Physical working conditions determine productivity",
      "Financial incentives are the sole motivator",
      "Social factors and attention can influence worker productivity",
      "Organizational hierarchy determines performance"
    ],
    answer: 2
  },
  {
    id: 4,
    topic: "Introduction to OB",
    question: "Which discipline has contributed MOST to the study of individual behavior in OB?",
    options: ["Sociology", "Psychology", "Anthropology", "Political Science"],
    answer: 1
  },
  {
    id: 5,
    topic: "Introduction to OB",
    question: "The contingency approach to OB suggests that:",
    options: [
      "There is one best way to manage all situations",
      "Management practices should depend on the specific situation",
      "All employees should be managed identically",
      "Organizational success depends only on financial resources"
    ],
    answer: 1
  },
  {
    id: 6,
    topic: "Introduction to OB",
    question: "Which of the following best describes the concept of 'workforce diversity'?",
    options: [
      "Hiring only experienced employees",
      "Having employees from the same cultural background",
      "Organizations including people who differ in age, gender, race, ethnicity, and other dimensions",
      "Recruiting employees from a single educational institution"
    ],
    answer: 2
  },

  // ── TOPIC 2: Personality & Individual Differences ─────────────────
  {
    id: 7,
    topic: "Personality & Individual Differences",
    question: "The 'Big Five' personality model does NOT include which trait?",
    options: ["Conscientiousness", "Extroversion", "Neuroticism", "Intelligence"],
    answer: 3
  },
  {
    id: 8,
    topic: "Personality & Individual Differences",
    question: "A person with high 'Conscientiousness' is best described as:",
    options: [
      "Emotionally unstable and anxious",
      "Responsible, organized, and dependable",
      "Socially dominant and assertive",
      "Open to new experiences and creative"
    ],
    answer: 1
  },
  {
    id: 9,
    topic: "Personality & Individual Differences",
    question: "Locus of Control refers to:",
    options: [
      "A person's belief about what causes events in their life",
      "The degree to which someone is agreeable",
      "The level of emotional stability in a person",
      "The process of controlling subordinates"
    ],
    answer: 0
  },
  {
    id: 10,
    topic: "Personality & Individual Differences",
    question: "Someone with an EXTERNAL locus of control believes that:",
    options: [
      "They control their own destiny",
      "Hard work always leads to success",
      "Luck, fate, and external forces determine outcomes",
      "Self-discipline is the key to achievement"
    ],
    answer: 2
  },
  {
    id: 11,
    topic: "Personality & Individual Differences",
    question: "'Self-monitoring' in personality refers to:",
    options: [
      "Tracking personal productivity",
      "The ability to adjust behavior to fit social situations",
      "Evaluating personal strengths and weaknesses",
      "Setting personal goals and monitoring progress"
    ],
    answer: 1
  },
  {
    id: 12,
    topic: "Personality & Individual Differences",
    question: "The Myers-Briggs Type Indicator (MBTI) classifies people along how many dimensions?",
    options: ["2", "3", "4", "5"],
    answer: 2
  },
  {
    id: 13,
    topic: "Personality & Individual Differences",
    question: "Machiavellianism in OB refers to:",
    options: [
      "Strong moral principles and ethical behavior",
      "A pragmatic, emotionally detached tendency to manipulate others for personal gain",
      "High levels of creativity and innovation",
      "Strong group loyalty and teamwork"
    ],
    answer: 1
  },
  {
    id: 14,
    topic: "Personality & Individual Differences",
    question: "Which personality trait is most strongly linked to job performance across all occupations?",
    options: ["Agreeableness", "Openness", "Conscientiousness", "Extroversion"],
    answer: 2
  },

  // ── TOPIC 3: Perception & Attribution ────────────────────────────
  {
    id: 15,
    topic: "Perception & Attribution",
    question: "Perception is defined as:",
    options: [
      "Objective interpretation of sensory data",
      "A process by which individuals organize and interpret sensory impressions to give meaning to their environment",
      "The physical reception of stimuli by sense organs",
      "A biologically determined response to stimuli"
    ],
    answer: 1
  },
  {
    id: 16,
    topic: "Perception & Attribution",
    question: "The 'Halo Effect' in perception occurs when:",
    options: [
      "We judge someone based on one positive trait and apply it to all their other traits",
      "We underestimate the influence of external factors",
      "We see ourselves more positively than others see us",
      "We make snap judgments based on stereotypes"
    ],
    answer: 0
  },
  {
    id: 17,
    topic: "Perception & Attribution",
    question: "Stereotyping in the workplace is problematic because:",
    options: [
      "It helps in making quick decisions",
      "It oversimplifies and generalizes judgments about individuals based on group membership",
      "It improves team cohesion",
      "It ensures consistent evaluation standards"
    ],
    answer: 1
  },
  {
    id: 18,
    topic: "Perception & Attribution",
    question: "Attribution theory primarily addresses:",
    options: [
      "How people perceive physical environments",
      "How we judge whether behavior is internally or externally caused",
      "The process of goal setting",
      "How groups make decisions"
    ],
    answer: 1
  },
  {
    id: 19,
    topic: "Perception & Attribution",
    question: "The 'Fundamental Attribution Error' refers to:",
    options: [
      "Over-emphasizing internal causes and underestimating external causes when judging others' behavior",
      "Blaming oneself for everything that goes wrong",
      "Attributing all success to luck",
      "Overestimating external factors in judging one's own behavior"
    ],
    answer: 0
  },
  {
    id: 20,
    topic: "Perception & Attribution",
    question: "The 'Self-Serving Bias' means that people tend to:",
    options: [
      "Attribute success to external factors and failure to internal factors",
      "Attribute success to internal factors (themselves) and failure to external factors",
      "Be overly critical of their own performance",
      "Remain objective when evaluating their own behavior"
    ],
    answer: 1
  },
  {
    id: 21,
    topic: "Perception & Attribution",
    question: "Selective perception means:",
    options: [
      "Seeing only what we want to see based on our interests, background, and experience",
      "Observing others objectively without bias",
      "Selecting the best employees for promotion",
      "Making decisions based on complete information"
    ],
    answer: 0
  },

  // ── TOPIC 4: Motivation ───────────────────────────────────────────
  {
    id: 22,
    topic: "Motivation",
    question: "Maslow's hierarchy of needs arranges needs from lowest to highest as:",
    options: [
      "Safety → Physiological → Social → Esteem → Self-Actualization",
      "Physiological → Safety → Social → Esteem → Self-Actualization",
      "Physiological → Social → Safety → Esteem → Self-Actualization",
      "Esteem → Safety → Physiological → Social → Self-Actualization"
    ],
    answer: 1
  },
  {
    id: 23,
    topic: "Motivation",
    question: "According to Herzberg's Two-Factor Theory, 'hygiene factors':",
    options: [
      "Motivate employees when present",
      "Prevent job dissatisfaction but do not motivate",
      "Are the same as motivators",
      "Include achievement, recognition, and advancement"
    ],
    answer: 1
  },
  {
    id: 24,
    topic: "Motivation",
    question: "McGregor's Theory X assumes that employees are:",
    options: [
      "Intrinsically motivated, self-directed, and responsible",
      "Lazy, avoid responsibility, and need close supervision",
      "Creative and seek challenges",
      "Motivated primarily by social needs"
    ],
    answer: 1
  },
  {
    id: 25,
    topic: "Motivation",
    question: "According to Expectancy Theory, motivation is a product of:",
    options: [
      "Needs × Drives",
      "Expectancy × Instrumentality × Valence",
      "Equity × Satisfaction",
      "Goals × Feedback"
    ],
    answer: 1
  },
  {
    id: 26,
    topic: "Motivation",
    question: "Equity Theory suggests that employees are motivated by:",
    options: [
      "Setting specific and challenging goals",
      "Receiving positive reinforcement",
      "Comparing their input/outcome ratio with others'",
      "Having their safety needs fulfilled"
    ],
    answer: 2
  },
  {
    id: 27,
    topic: "Motivation",
    question: "According to Goal-Setting Theory, goals motivate BEST when they are:",
    options: [
      "Vague and flexible to reduce pressure",
      "Easy to achieve to build confidence",
      "Specific and challenging with feedback",
      "Set entirely by management without employee input"
    ],
    answer: 2
  },
  {
    id: 28,
    topic: "Motivation",
    question: "McClelland's theory identifies three learned needs. Which of the following is NOT one of them?",
    options: [
      "Need for Achievement (nAch)",
      "Need for Affiliation (nAff)",
      "Need for Power (nPow)",
      "Need for Security (nSec)"
    ],
    answer: 3
  },
  {
    id: 29,
    topic: "Motivation",
    question: "Intrinsic motivation refers to motivation that comes from:",
    options: [
      "External rewards like salary and bonuses",
      "Fear of punishment",
      "Internal factors like personal satisfaction and enjoyment of the work itself",
      "Social pressure from colleagues"
    ],
    answer: 2
  },
  {
    id: 30,
    topic: "Motivation",
    question: "In Alderfer's ERG Theory, the three categories of needs are:",
    options: [
      "Economic, Relational, Growth",
      "Existence, Relatedness, Growth",
      "External, Relational, Gain",
      "Earned, Reward, Goal"
    ],
    answer: 1
  },

  // ── TOPIC 5: Emotions & Attitudes ────────────────────────────────
  {
    id: 31,
    topic: "Emotions & Attitudes",
    question: "Job satisfaction is BEST measured by:",
    options: [
      "Salary level and benefits",
      "How an individual feels about their job overall",
      "Number of hours worked",
      "Employee attendance records"
    ],
    answer: 1
  },
  {
    id: 32,
    topic: "Emotions & Attitudes",
    question: "Organizational Commitment refers to:",
    options: [
      "An employee's emotional attachment and identification with their organization",
      "The number of years an employee works in one organization",
      "An organization's commitment to employee welfare",
      "The level of formalization in an organization"
    ],
    answer: 0
  },
  {
    id: 33,
    topic: "Emotions & Attitudes",
    question: "Emotional Intelligence (EI) includes which of the following components?",
    options: [
      "IQ, reasoning, and memory",
      "Self-awareness, self-regulation, motivation, empathy, and social skills",
      "Technical skills, analytical skills, and communication",
      "Perception, attribution, and learning"
    ],
    answer: 1
  },
  {
    id: 34,
    topic: "Emotions & Attitudes",
    question: "Cognitive dissonance occurs when:",
    options: [
      "An individual holds two contradictory attitudes or behaves inconsistently with their attitudes",
      "An individual has very clear and consistent beliefs",
      "A team reaches consensus easily",
      "An organization has conflicting goals"
    ],
    answer: 0
  },
  {
    id: 35,
    topic: "Emotions & Attitudes",
    question: "'Emotional Labor' in the workplace refers to:",
    options: [
      "Physical labor that causes emotional stress",
      "The effort to display organizationally desired emotions during interactions",
      "Emotional support given by HR to struggling employees",
      "The emotional dimension of teamwork"
    ],
    answer: 1
  },
  {
    id: 36,
    topic: "Emotions & Attitudes",
    question: "Which of the following is an example of 'affective component' of an attitude?",
    options: [
      "Believing that a policy is unfair",
      "Feeling angry about a policy",
      "Planning to protest against a policy",
      "Knowing the details of a policy"
    ],
    answer: 1
  },

  // ── TOPIC 6: Groups & Teams ───────────────────────────────────────
  {
    id: 37,
    topic: "Groups & Teams",
    question: "A 'formal group' in an organization is one that:",
    options: [
      "Forms naturally based on shared interests",
      "Is defined by the organization's structure with assigned work tasks",
      "Meets informally outside of work hours",
      "Has no designated leadership"
    ],
    answer: 1
  },
  {
    id: 38,
    topic: "Groups & Teams",
    question: "Tuckman's stages of group development in order are:",
    options: [
      "Forming → Norming → Storming → Performing → Adjourning",
      "Forming → Storming → Norming → Performing → Adjourning",
      "Storming → Forming → Norming → Performing → Adjourning",
      "Forming → Storming → Performing → Norming → Adjourning"
    ],
    answer: 1
  },
  {
    id: 39,
    topic: "Groups & Teams",
    question: "'Social Loafing' refers to:",
    options: [
      "The tendency to work harder in a group than alone",
      "Using social media during work hours",
      "The tendency to exert less effort in a group than when working alone",
      "Informal socializing that reduces workplace tension"
    ],
    answer: 2
  },
  {
    id: 40,
    topic: "Groups & Teams",
    question: "Group cohesion refers to:",
    options: [
      "The ability to make quick decisions",
      "The degree to which group members are attracted to each other and motivated to stay in the group",
      "The formality of group structures",
      "The number of tasks assigned to a group"
    ],
    answer: 1
  },
  {
    id: 41,
    topic: "Groups & Teams",
    question: "'Groupthink' is a phenomenon where:",
    options: [
      "Group members argue excessively, preventing decision-making",
      "Group members suppress individual opinions to maintain harmony, leading to poor decisions",
      "A group with diverse opinions makes better decisions",
      "Leaders impose decisions on the group without consultation"
    ],
    answer: 1
  },
  {
    id: 42,
    topic: "Groups & Teams",
    question: "A 'self-managed work team' is characterized by:",
    options: [
      "Close supervision by a designated manager",
      "Employees taking collective responsibility for work processes without direct supervision",
      "Teams that manage only financial tasks",
      "Groups that meet only for performance evaluations"
    ],
    answer: 1
  },
  {
    id: 43,
    topic: "Groups & Teams",
    question: "The main difference between a 'group' and a 'team' is:",
    options: [
      "Groups are larger than teams",
      "Teams share a common goal and collective accountability, while groups may not",
      "Groups require a formal leader while teams do not",
      "Teams are temporary while groups are permanent"
    ],
    answer: 1
  },

  // ── TOPIC 7: Leadership ───────────────────────────────────────────
  {
    id: 44,
    topic: "Leadership",
    question: "Which leadership theory focuses on identifying personal characteristics that differentiate leaders from non-leaders?",
    options: ["Contingency Theory", "Path-Goal Theory", "Trait Theory", "Situational Leadership Theory"],
    answer: 2
  },
  {
    id: 45,
    topic: "Leadership",
    question: "Transformational leadership is characterized by:",
    options: [
      "Exchanging rewards for performance (transactional approach)",
      "Inspiring followers to transcend self-interest for the good of the organization",
      "Strict adherence to rules and procedures",
      "Minimizing involvement of the leader in day-to-day tasks"
    ],
    answer: 1
  },
  {
    id: 46,
    topic: "Leadership",
    question: "In the Blake and Mouton Managerial Grid, a leader scoring high on both 'concern for people' and 'concern for production' is called:",
    options: ["Impoverished Management", "Country Club Management", "Team Management", "Authority-Compliance Management"],
    answer: 2
  },
  {
    id: 47,
    topic: "Leadership",
    question: "Fiedler's Contingency Model suggests that leadership effectiveness depends on:",
    options: [
      "The leader's intelligence and experience",
      "Matching the leader's style to the situational favorableness",
      "The number of followers in the group",
      "The leader's level in the organizational hierarchy"
    ],
    answer: 1
  },
  {
    id: 48,
    topic: "Leadership",
    question: "Servant leadership is best described as:",
    options: [
      "Leaders who prioritize their own goals",
      "Leaders who focus on the growth and well-being of their followers and communities",
      "Leaders who delegate all tasks to subordinates",
      "Leaders who maintain strict hierarchical control"
    ],
    answer: 1
  },
  {
    id: 49,
    topic: "Leadership",
    question: "Which of the following is a characteristic of 'Laissez-Faire' leadership?",
    options: [
      "High involvement in all decisions",
      "Strict supervision of employees",
      "Minimum involvement in decisions; giving full freedom to subordinates",
      "Motivating employees through inspiring visions"
    ],
    answer: 2
  },
  {
    id: 50,
    topic: "Leadership",
    question: "Charismatic leaders primarily influence followers through:",
    options: [
      "Formal authority and positional power",
      "Financial rewards and punishments",
      "Their personal qualities, vision, and communication that inspire devotion",
      "Strict adherence to standard procedures"
    ],
    answer: 2
  },

  // ── TOPIC 8: Power & Politics ─────────────────────────────────────
  {
    id: 51,
    topic: "Power & Politics",
    question: "French and Raven identified five bases of power. Which of the following is NOT one of them?",
    options: ["Legitimate Power", "Expert Power", "Referent Power", "Intellectual Power"],
    answer: 3
  },
  {
    id: 52,
    topic: "Power & Politics",
    question: "'Referent power' is derived from:",
    options: [
      "Control over valuable resources",
      "Formal position in the hierarchy",
      "Identification with and respect for a person's personal qualities",
      "Expertise and knowledge"
    ],
    answer: 2
  },
  {
    id: 53,
    topic: "Power & Politics",
    question: "Organizational politics refers to:",
    options: [
      "Activities not required as part of one's formal role, performed to influence the distribution of advantages within the organization",
      "The formal chain of command in an organization",
      "Government regulations affecting organizations",
      "Democratic decision-making within organizations"
    ],
    answer: 0
  },
  {
    id: 54,
    topic: "Power & Politics",
    question: "Impression management is a technique where employees:",
    options: [
      "Work harder to impress their managers",
      "Attempt to control the image others have of them",
      "Avoid confrontations with management",
      "Focus on improving technical skills"
    ],
    answer: 1
  },
  {
    id: 55,
    topic: "Power & Politics",
    question: "Which type of power is most effective for long-term commitment from subordinates?",
    options: ["Coercive Power", "Reward Power", "Expert Power", "Legitimate Power"],
    answer: 2
  },

  // ── TOPIC 9: Conflict & Negotiation ──────────────────────────────
  {
    id: 56,
    topic: "Conflict & Negotiation",
    question: "The 'interactionist view' of conflict in OB suggests that:",
    options: [
      "All conflict is harmful and should be eliminated",
      "Conflict is always beneficial",
      "Some level of conflict is necessary for a group to be effective",
      "Conflict should be managed only when it becomes violent"
    ],
    answer: 2
  },
  {
    id: 57,
    topic: "Conflict & Negotiation",
    question: "Which conflict resolution style involves high cooperation and high assertiveness?",
    options: ["Avoiding", "Accommodating", "Competing", "Collaborating"],
    answer: 3
  },
  {
    id: 58,
    topic: "Conflict & Negotiation",
    question: "Distributive bargaining in negotiation is characterized by:",
    options: [
      "Creating value by finding trade-offs that benefit both parties",
      "Fixed-sum or zero-sum negotiation where one party's gain is the other's loss",
      "Long-term relationship building",
      "Collaborating to find mutually beneficial solutions"
    ],
    answer: 1
  },
  {
    id: 59,
    topic: "Conflict & Negotiation",
    question: "Integrative bargaining differs from distributive bargaining in that it:",
    options: [
      "Assumes a fixed pie to be divided",
      "Focuses on creating value and expanding the pie for mutual gains",
      "Involves only one party making concessions",
      "Is more competitive in nature"
    ],
    answer: 1
  },
  {
    id: 60,
    topic: "Conflict & Negotiation",
    question: "Task conflict (cognitive conflict) is generally considered:",
    options: [
      "Always harmful to group performance",
      "Beneficial as it stimulates discussion, creativity, and better decision-making",
      "The same as relationship conflict",
      "A sign of dysfunctional team dynamics"
    ],
    answer: 1
  },

  // ── TOPIC 10: Organizational Structure ───────────────────────────
  {
    id: 61,
    topic: "Organizational Structure",
    question: "The 'span of control' in an organizational structure refers to:",
    options: [
      "The number of levels in the organizational hierarchy",
      "The number of subordinates a manager can effectively supervise",
      "The degree of centralization in decision-making",
      "The range of tasks an employee can perform"
    ],
    answer: 1
  },
  {
    id: 62,
    topic: "Organizational Structure",
    question: "Centralization in an organization means:",
    options: [
      "Decision-making authority is dispersed throughout the organization",
      "The organization has multiple locations",
      "Decision-making is concentrated at the top of the hierarchy",
      "All departments work independently"
    ],
    answer: 2
  },
  {
    id: 63,
    topic: "Organizational Structure",
    question: "A 'matrix structure' in an organization combines which two types of departmentalization?",
    options: [
      "Functional and product departmentalization",
      "Geographic and customer departmentalization",
      "Divisional and process departmentalization",
      "Hierarchical and flat structures"
    ],
    answer: 0
  },
  {
    id: 64,
    topic: "Organizational Structure",
    question: "A 'flat organizational structure' is one that:",
    options: [
      "Has many hierarchical levels",
      "Has few levels of management and a wide span of control",
      "Centralizes all decisions at the top",
      "Separates employees by geographical regions"
    ],
    answer: 1
  },
  {
    id: 65,
    topic: "Organizational Structure",
    question: "Formalization in organizational structure refers to:",
    options: [
      "The degree to which jobs within the organization are standardized",
      "The process of creating formal relationships with customers",
      "Formal meetings between managers and employees",
      "The physical layout of an organization's offices"
    ],
    answer: 0
  },

  // ── TOPIC 11: Organizational Culture ─────────────────────────────
  {
    id: 66,
    topic: "Organizational Culture",
    question: "Organizational culture is best described as:",
    options: [
      "The physical environment of the workplace",
      "A system of shared meaning and values held by members that distinguishes the organization from others",
      "The formal rules and regulations of an organization",
      "The demographic composition of the workforce"
    ],
    answer: 1
  },
  {
    id: 67,
    topic: "Organizational Culture",
    question: "Which of the following is NOT a function of organizational culture?",
    options: [
      "Defines boundaries and distinguishes one organization from others",
      "Creates employee commitment to something larger than individual self-interest",
      "Enhances social system instability",
      "Serves as a sense-making and control mechanism"
    ],
    answer: 2
  },
  {
    id: 68,
    topic: "Organizational Culture",
    question: "The process by which employees learn the norms, values, and required behaviors of an organization is called:",
    options: ["Bureaucratization", "Socialization", "Decentralization", "Formalization"],
    answer: 1
  },
  {
    id: 69,
    topic: "Organizational Culture",
    question: "Stories, rituals, material symbols, and language are examples of:",
    options: [
      "Organizational structures",
      "Performance management tools",
      "How organizational culture is transmitted to employees",
      "Formal control mechanisms"
    ],
    answer: 2
  },
  {
    id: 70,
    topic: "Organizational Culture",
    question: "A 'strong culture' in an organization is characterized by:",
    options: [
      "Few widely shared core values",
      "High tolerance for deviant behavior",
      "Core values that are intensely held and widely shared",
      "Frequent changes in organizational norms"
    ],
    answer: 2
  },

  // ── TOPIC 12: Communication ───────────────────────────────────────
  {
    id: 71,
    topic: "Communication",
    question: "The communication process begins with the:",
    options: ["Receiver", "Channel", "Sender (Encoder)", "Feedback"],
    answer: 2
  },
  {
    id: 72,
    topic: "Communication",
    question: "'Noise' in the communication process refers to:",
    options: [
      "Loud sounds in the workplace",
      "Any barrier or interference that distorts the message",
      "Non-verbal communication signals",
      "Written forms of communication"
    ],
    answer: 1
  },
  {
    id: 73,
    topic: "Communication",
    question: "The 'grapevine' in an organization refers to:",
    options: [
      "Official communication channels",
      "The formal reporting structure",
      "An informal communication network",
      "A type of downward communication"
    ],
    answer: 2
  },
  {
    id: 74,
    topic: "Communication",
    question: "Non-verbal communication includes all of the following EXCEPT:",
    options: ["Body language", "Facial expressions", "Written memos", "Tone of voice"],
    answer: 2
  },
  {
    id: 75,
    topic: "Communication",
    question: "Active listening involves:",
    options: [
      "Waiting for the speaker to finish so you can speak",
      "Full concentration, understanding, responding, and remembering what is being said",
      "Filtering out irrelevant information from conversations",
      "Taking notes while the speaker talks"
    ],
    answer: 1
  },

  // ── TOPIC 13: Decision Making ─────────────────────────────────────
  {
    id: 76,
    topic: "Decision Making",
    question: "The 'rational model' of decision-making assumes that decision-makers:",
    options: [
      "Act based on intuition and experience",
      "Make fully informed, logical decisions to maximize outcomes",
      "Are influenced by emotions and biases",
      "Satisfice by choosing the first acceptable option"
    ],
    answer: 1
  },
  {
    id: 77,
    topic: "Decision Making",
    question: "'Bounded rationality' (Simon's model) suggests that individuals:",
    options: [
      "Always make optimal rational decisions",
      "Have unlimited cognitive capacity for decision-making",
      "Make satisfactory rather than optimal decisions due to cognitive limitations",
      "Avoid making decisions under uncertainty"
    ],
    answer: 2
  },
  {
    id: 78,
    topic: "Decision Making",
    question: "The term 'escalation of commitment' refers to:",
    options: [
      "Increasing team dedication to organizational goals",
      "Continuing to invest in a failing course of action to justify prior decisions",
      "A step-by-step approach to problem-solving",
      "Delegating more decisions to lower-level employees"
    ],
    answer: 1
  },
  {
    id: 79,
    topic: "Decision Making",
    question: "Intuitive decision-making is most appropriate when:",
    options: [
      "There is abundant data and time for analysis",
      "Decisions involve little risk",
      "The decision-maker has significant experience in the domain",
      "All stakeholders need to be consulted"
    ],
    answer: 2
  },
  {
    id: 80,
    topic: "Decision Making",
    question: "A heuristic in decision-making is:",
    options: [
      "A complex analytical model",
      "A mental shortcut that simplifies decision-making",
      "A technique for group brainstorming",
      "An approach to eliminate all bias in decisions"
    ],
    answer: 1
  },

  // ── TOPIC 14: Organizational Change ──────────────────────────────
  {
    id: 81,
    topic: "Organizational Change",
    question: "Lewin's Change Model involves which three stages?",
    options: [
      "Plan → Implement → Evaluate",
      "Unfreeze → Change → Refreeze",
      "Diagnose → Intervene → Evaluate",
      "Identify → Execute → Sustain"
    ],
    answer: 1
  },
  {
    id: 82,
    topic: "Organizational Change",
    question: "The MOST common reason employees resist organizational change is:",
    options: [
      "Desire for greater compensation",
      "Fear of the unknown and uncertainty about the future",
      "Lack of technical skills",
      "Dislike of management"
    ],
    answer: 1
  },
  {
    id: 83,
    topic: "Organizational Change",
    question: "Organization Development (OD) is best described as:",
    options: [
      "Downsizing and restructuring an organization",
      "A collection of planned change interventions built on humanistic-democratic values to improve organizational effectiveness",
      "Developing new products and markets",
      "Increasing financial performance through cost-cutting"
    ],
    answer: 1
  },
  {
    id: 84,
    topic: "Organizational Change",
    question: "Kotter's 8-Step Change Model begins with which step?",
    options: [
      "Form a powerful guiding coalition",
      "Create a vision for change",
      "Establish a sense of urgency",
      "Communicate the vision"
    ],
    answer: 2
  },
  {
    id: 85,
    topic: "Organizational Change",
    question: "Which of the following is a strategy to overcome resistance to change?",
    options: [
      "Avoiding communication about the change",
      "Forcing employees to accept the change",
      "Education, communication, and participation of employees in the change process",
      "Punishing employees who resist change"
    ],
    answer: 2
  },

  // ── TOPIC 15: Stress & Work-Life Balance ──────────────────────────
  {
    id: 86,
    topic: "Stress & Work-Life Balance",
    question: "Work-related stress that helps motivate and improve performance is known as:",
    options: ["Distress", "Burnout", "Eustress", "Role ambiguity"],
    answer: 2
  },
  {
    id: 87,
    topic: "Stress & Work-Life Balance",
    question: "Role conflict in the workplace occurs when:",
    options: [
      "An employee has too few tasks to complete",
      "An employee receives incompatible expectations from different sources",
      "A team disagrees about work methods",
      "Employees compete for the same promotion"
    ],
    answer: 1
  },
  {
    id: 88,
    topic: "Stress & Work-Life Balance",
    question: "Burnout in the workplace is characterized by:",
    options: [
      "High energy and enthusiasm for work",
      "Chronic stress leading to emotional exhaustion, depersonalization, and reduced personal accomplishment",
      "Increased job satisfaction over time",
      "Short-term stress from a specific event"
    ],
    answer: 1
  },
  {
    id: 89,
    topic: "Stress & Work-Life Balance",
    question: "Which of the following is an organizational strategy to manage employee stress?",
    options: [
      "Increasing workloads to keep employees engaged",
      "Reducing communication from management",
      "Employee assistance programs, wellness initiatives, and job redesign",
      "Eliminating flexible work arrangements"
    ],
    answer: 2
  },
  {
    id: 90,
    topic: "Stress & Work-Life Balance",
    question: "'Role ambiguity' occurs when:",
    options: [
      "An employee has too much work to complete",
      "An employee is unclear about their job expectations and responsibilities",
      "Two employees compete for the same role",
      "A manager assigns conflicting tasks to a subordinate"
    ],
    answer: 1
  },

  // ── TOPIC 16: Learning & Reinforcement ───────────────────────────
  {
    id: 91,
    topic: "Learning & Reinforcement",
    question: "Operant conditioning, as applied to OB, suggests that:",
    options: [
      "Behavior is primarily determined by unconscious drives",
      "Behavior is a function of its consequences",
      "People learn through observation of others",
      "Cognitive processes determine all behavior"
    ],
    answer: 1
  },
  {
    id: 92,
    topic: "Learning & Reinforcement",
    question: "Positive reinforcement in OB involves:",
    options: [
      "Removing a negative stimulus to increase desired behavior",
      "Adding a favorable stimulus following desired behavior to increase it",
      "Punishing undesired behavior",
      "Ignoring undesired behavior until it stops"
    ],
    answer: 1
  },
  {
    id: 93,
    topic: "Learning & Reinforcement",
    question: "Bandura's Social Learning Theory emphasizes that people learn through:",
    options: [
      "Classical conditioning only",
      "Rewards and punishment exclusively",
      "Observation, imitation, and modeling of others' behavior",
      "Trial and error with random reinforcement"
    ],
    answer: 2
  },
  {
    id: 94,
    topic: "Learning & Reinforcement",
    question: "Which reinforcement schedule produces behavior that is MOST resistant to extinction?",
    options: ["Fixed interval", "Fixed ratio", "Variable interval", "Variable ratio"],
    answer: 3
  },

  // ── TOPIC 17: Job Design & HRM ────────────────────────────────────
  {
    id: 95,
    topic: "Job Design & HRM",
    question: "Job enrichment involves:",
    options: [
      "Increasing the number of tasks at the same level",
      "Adding more people to a team",
      "Increasing the depth of a job by adding responsibilities for planning and evaluating work",
      "Rotating employees across multiple departments"
    ],
    answer: 2
  },
  {
    id: 96,
    topic: "Job Design & HRM",
    question: "According to the Job Characteristics Model (Hackman & Oldham), which core job dimension refers to the degree to which a job affects others' lives?",
    options: ["Task identity", "Task significance", "Skill variety", "Autonomy"],
    answer: 1
  },
  {
    id: 97,
    topic: "Job Design & HRM",
    question: "Performance appraisals in OB primarily serve to:",
    options: [
      "Satisfy legal compliance requirements only",
      "Provide feedback, guide development, and inform HR decisions",
      "Compare employees' salaries",
      "Reduce the workload of human resource departments"
    ],
    answer: 1
  },

  // ── TOPIC 18: Ethics in OB ────────────────────────────────────────
  {
    id: 98,
    topic: "Ethics in OB",
    question: "Ethical behavior in organizations is influenced by all of the following EXCEPT:",
    options: [
      "Individual characteristics like values and morality",
      "Organizational culture and leadership",
      "Issue intensity (how serious the ethical dilemma is)",
      "The organization's geographic location"
    ],
    answer: 3
  },
  {
    id: 99,
    topic: "Ethics in OB",
    question: "Corporate Social Responsibility (CSR) refers to:",
    options: [
      "Maximizing profits for shareholders",
      "An organization's obligations to act ethically and contribute positively to society beyond legal requirements",
      "The legal duties of a corporation's board of directors",
      "Compliance with government regulations"
    ],
    answer: 1
  },
  {
    id: 100,
    topic: "Ethics in OB",
    question: "Which of the following BEST describes a 'whistle-blower'?",
    options: [
      "An employee who reports unethical or illegal activities within the organization",
      "A manager who enforces strict rules and discipline",
      "An employee who mediates conflicts between team members",
      "An HR professional who conducts ethics training"
    ],
    answer: 0
  }
];
