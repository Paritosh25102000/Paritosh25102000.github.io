/** The 50-question gold set from github.com/Paritosh25102000/climate-rag-eval (data/eval_set.jsonl, v1.1).
 * v10: the original key-fact rule for the four questions revised after the baseline run, as stated in each
 * question's revision note. alt: an example answer that is right but phrased differently. */
export type GoldQ = { id: string; category: string; question: string; reference_answer: string; key_facts: string[][]; answerable: boolean; v10?: string[][]; revision?: string; alt?: string };
export const goldSet: GoldQ[] = [
 {
  "id": "q01",
  "category": "lookup",
  "question": "What reserve margin does the Load Crunch region plan to?",
  "reference_answer": "15%.",
  "key_facts": [
   [
    "15%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q02",
  "category": "lookup",
  "question": "What capacity credit does nuclear receive in Load Crunch?",
  "reference_answer": "95%.",
  "key_facts": [
   [
    "95%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q03",
  "category": "lookup",
  "question": "How long does a new gas plant take to build in the model?",
  "reference_answer": "3.5 years.",
  "key_facts": [
   [
    "3.5 year",
    "3.5-year",
    "3.5 yr"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q04",
  "category": "lookup",
  "question": "What is the default gas turbine supply, and what does it stand in for?",
  "reference_answer": "5 GW a year, standing in for manufacturers' order books.",
  "key_facts": [
   [
    "5 gw"
   ],
   [
    "order book"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q05",
  "category": "lookup",
  "question": "How much can the interconnection queue process per year by default?",
  "reference_answer": "14 GW a year.",
  "key_facts": [
   [
    "14 gw",
    "14"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q06",
  "category": "lookup",
  "question": "What CO2 emission rates does the model use for coal and gas generation?",
  "reference_answer": "1.0 t CO2/MWh for coal and 0.40 t/MWh for gas, counting only in-region generation.",
  "key_facts": [
   [
    "1.0",
    "1 t"
   ],
   [
    "0.4"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q07",
  "category": "lookup",
  "question": "What is the typical household bill at the start of the simulation?",
  "reference_answer": "About $119 a month (in 2025 dollars).",
  "key_facts": [
   [
    "119"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q08",
  "category": "lookup",
  "question": "How much electricity does the model's typical household use per month?",
  "reference_answer": "900 kWh a month.",
  "key_facts": [
   [
    "900"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q09",
  "category": "lookup",
  "question": "In which years are elections held in the model?",
  "reference_answer": "2029, 2033, 2037 and 2041.",
  "key_facts": [
   [
    "2029"
   ],
   [
    "2033"
   ],
   [
    "2037"
   ],
   [
    "2041"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q10",
  "category": "lookup",
  "question": "What is the cost of new entry (CONE) at default settings?",
  "reference_answer": "About $464/MW-day.",
  "key_facts": [
   [
    "464"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q11",
  "category": "lookup",
  "question": "How likely is a cold snap each winter in the uncertain runs, and how does it affect gas prices?",
  "reference_answer": "A 12% chance each winter; a cold snap multiplies gas prices by 2.5 (and knocks out 8–20% of coal and gas, halving imports).",
  "key_facts": [
   [
    "12%"
   ],
   [
    "2.5"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q12",
  "category": "lookup",
  "question": "At what level does public tolerance start, and toward what level does it recover?",
  "reference_answer": "It starts at 80 (on a 0–100 scale) and recovers toward 85.",
  "key_facts": [
   [
    "80"
   ],
   [
    "85"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q13",
  "category": "lookup",
  "question": "What load factors does the model assume for data centers versus ordinary load?",
  "reference_answer": "85% for data centers versus 62% for ordinary load.",
  "key_facts": [
   [
    "85%"
   ],
   [
    "62%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q14",
  "category": "lookup",
  "question": "What energy burden threshold does the guide treat as unaffordable, and against what income?",
  "reference_answer": "6% of a $25,000 household income.",
  "key_facts": [
   [
    "6%"
   ],
   [
    "25000",
    "25k"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q15",
  "category": "numeric",
  "question": "What is the political cap on the capacity price at the starting tolerance of 80?",
  "reference_answer": "About $314/MW-day ($330 × (0.75 + 0.25 × tolerance)).",
  "key_facts": [
   [
    "314"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q16",
  "category": "numeric",
  "question": "At a forward margin of exactly 15%, what is the capacity price as a share of CONE, and roughly what is that in $/MW-day at default settings?",
  "reference_answer": "80% of CONE, about $371/MW-day (0.8 × $464).",
  "key_facts": [
   [
    "80%"
   ],
   [
    "371",
    "370",
    "372"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q17",
  "category": "numeric",
  "question": "How much do merchant builders build when the capacity price is 160% of CONE or more?",
  "reference_answer": "Double the need.",
  "key_facts": [
   [
    "double",
    "twice",
    "2x",
    "2×",
    "two times"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q18",
  "category": "numeric",
  "question": "About how many shortage hours a year does the model expect at a 9% reserve margin?",
  "reference_answer": "About 15 hours a year.",
  "key_facts": [
   [
    "15 hour",
    "15 h",
    "15 shortage hour"
   ]
  ],
  "answerable": true,
  "v10": [
   [
    "15 hour",
    "15 h"
   ]
  ],
  "revision": "Accept '15 shortage hours'; all three models answered correctly but the matcher required '15 hour'.",
  "alt": "Around 15 shortage hours a year."
 },
 {
  "id": "q19",
  "category": "numeric",
  "question": "In robust goal-seek mode, in how many of the uncertain runs must the goal hold?",
  "reference_answer": "At least 32 of the 40 uncertain runs.",
  "key_facts": [
   [
    "32"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q20",
  "category": "numeric",
  "question": "By 2045, how much load defects from the grid at interest rates of 3%, 5% and 9%?",
  "reference_answer": "About 8% at 3%, 6% at 5% and 3% at 9%.",
  "key_facts": [
   [
    "8%"
   ],
   [
    "6%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q21",
  "category": "mechanism",
  "question": "Why does the default run dip to about a 12% reserve margin in 2028?",
  "reference_answer": "Because the political price cap sits below CONE, so merchant builders under-build.",
  "key_facts": [
   [
    "cap"
   ],
   [
    "merchant"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q22",
  "category": "mechanism",
  "question": "Why does each additional solar panel earn less capacity credit as solar grows?",
  "reference_answer": "Once there is a lot of solar, the riskiest hours move to evenings and winter mornings, so each extra panel helps less at peak.",
  "key_facts": [
   [
    "evening"
   ],
   [
    "winter"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q23",
  "category": "mechanism",
  "question": "What is the stock and supply line rule, and what goes wrong if its last term is left out?",
  "reference_answer": "Builders also close a third of the gap between the pipeline they want and what is under construction or queued; leaving that term out is the classic cause of boom-and-bust overbuilding.",
  "key_facts": [
   [
    "pipeline",
    "supply line",
    "under construction"
   ],
   [
    "boom"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q24",
  "category": "mechanism",
  "question": "How does the model split new firm capacity between gas and storage?",
  "reference_answer": "Builders compare the cost of one accredited MW of each; the split follows the cost ratio cubed, so the cheaper resource takes most of the build.",
  "key_facts": [
   [
    "accredited",
    "cheaper"
   ],
   [
    "cubed",
    "cube",
    "third power",
    "^3"
   ]
  ],
  "answerable": true,
  "v10": [
   [
    "accredited"
   ],
   [
    "cubed",
    "cube",
    "third power",
    "^3"
   ]
  ],
  "revision": "The core mechanism is the cubed cost ratio favoring the cheaper resource; 'accredited' alone was too strict.",
  "alt": "The split follows the cost ratio cubed, so the cheaper resource takes most of the new build."
 },
 {
  "id": "q25",
  "category": "mechanism",
  "question": "Under the large-load tariff, why can households pay slightly more for capacity yet still end up with a lower bill?",
  "reference_answer": "Peak-based allocation stops data centers' high load factor from diluting household capacity costs, but households stop paying for data center grid upgrades, which is the larger saving.",
  "key_facts": [
   [
    "load factor",
    "peak-based",
    "peak based"
   ],
   [
    "grid upgrade"
   ]
  ],
  "answerable": true,
  "v10": [
   [
    "load factor"
   ],
   [
    "grid upgrade"
   ]
  ],
  "revision": "Peak-based allocation is the same point as the load-factor explanation.",
  "alt": "Peak-based allocation raises their capacity share a little, but they stop paying for data center grid upgrades, which saves more."
 },
 {
  "id": "q26",
  "category": "mechanism",
  "question": "What is the utility death spiral loop (R2) in Load Crunch?",
  "reference_answer": "Bills rise, customers leave the grid, fixed costs are spread over fewer remaining customers, which raises bills further.",
  "key_facts": [
   [
    "leave",
    "defect",
    "leaving",
    "departure"
   ],
   [
    "fixed"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q27",
  "category": "mechanism",
  "question": "How does public tolerance throttle data center hookups?",
  "reference_answer": "New hookups are multiplied by tolerance to the power 0.7; at 60% tolerance they run at about 70% of the requested pace.",
  "key_facts": [
   [
    "0.7"
   ],
   [
    "70%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q28",
  "category": "mechanism",
  "question": "What conditions cause an election to reverse wind and solar credit policy?",
  "reference_answer": "Tolerance below 66 and a real bill rise of more than 2% over the term; the governing party loses and credits flip.",
  "key_facts": [
   [
    "66"
   ],
   [
    "2%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q29",
  "category": "mechanism",
  "question": "Why does delaying coal retirements raise health damages much more than CO2?",
  "reference_answer": "Health damages are about $40/MWh for coal versus $3 for gas, so coal is about 13× worse per MWh.",
  "key_facts": [
   [
    "13"
   ],
   [
    "40"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q30",
  "category": "mechanism",
  "question": "Why does the forward reserve margin usually sit below today's margin?",
  "reference_answer": "Because planners' forecasts are optimistic, so the capacity price runs hot.",
  "key_facts": [
   [
    "optimis"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q31",
  "category": "mechanism",
  "question": "How do learning curves work in the model, and can US policy change the learning rate?",
  "reference_answer": "Costs fall with cumulative global production, so US policy doesn't change the learning rate; each doubling cuts cost about 19% for solar, 22% for batteries and 10% for wind.",
  "key_facts": [
   [
    "global"
   ],
   [
    "19%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q32",
  "category": "scenario",
  "question": "In the Connect everything scenario, what is the tightest reserve margin and when does it occur?",
  "reference_answer": "6.9%, in 2040.",
  "key_facts": [
   [
    "6.9"
   ],
   [
    "2040"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q33",
  "category": "scenario",
  "question": "What lesson does the AI bust scenario teach?",
  "reference_answer": "Plants ordered for the boom arrive after it ends, so the margin overshoots well above target.",
  "key_facts": [
   [
    "overshoot"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q34",
  "category": "scenario",
  "question": "Why does adaptive forecasting barely help in the bust scenario?",
  "reference_answer": "Forecast errors only show five years later, after the money is committed.",
  "key_facts": [
   [
    "five years",
    "5 years",
    "5-year",
    "five-year"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q35",
  "category": "scenario",
  "question": "How does the 2035 household bill in the Shield households scenario compare with the Current path?",
  "reference_answer": "About $131 versus about $141 on the current path.",
  "key_facts": [
   [
    "131",
    "130"
   ],
   [
    "141",
    "140"
   ]
  ],
  "answerable": true,
  "v10": [
   [
    "131"
   ],
   [
    "141"
   ]
  ],
  "revision": "The source rounds inconsistently: the scenario table says ~131/~141, the bills section says about $130/$140.",
  "alt": "About $130, compared with about $140 on the current path."
 },
 {
  "id": "q36",
  "category": "scenario",
  "question": "What are 2045 CO2 emissions in the Clean push scenario?",
  "reference_answer": "About 260 Mt.",
  "key_facts": [
   [
    "260"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q37",
  "category": "multi_hop",
  "question": "Compare the capital cost and financing terms of new gas plants and storage in the model.",
  "reference_answer": "Gas: $1.4bn per GW (up to 60% more when turbines are scarce), financed at the interest rate plus 2.5 points over 25 years. Storage: $1.2bn per GW, financed over 15 years at the storage cost of capital.",
  "key_facts": [
   [
    "1.4"
   ],
   [
    "1.2"
   ],
   [
    "25 year"
   ],
   [
    "15 year"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q38",
  "category": "multi_hop",
  "question": "Which resource is least slowed by local opposition, and how fast does it move at a tolerance of 20 compared with wind and transmission?",
  "reference_answer": "Nuclear: 68% of the requested pace at tolerance 20, versus 44% for wind and transmission.",
  "key_facts": [
   [
    "nuclear"
   ],
   [
    "68%"
   ],
   [
    "44%"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q39",
  "category": "multi_hop",
  "question": "What does each GW of new transmission do for reliability, for the interconnection queue and for household bills?",
  "reference_answer": "Each GW adds 0.6 GW of accredited imports and 0.4 GW a year of queue processing, and adds $2.5bn to the transmission rate base paid through wires charges.",
  "key_facts": [
   [
    "0.6"
   ],
   [
    "0.4"
   ],
   [
    "2.5"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q40",
  "category": "multi_hop",
  "question": "How much capacity credit does demand response earn, and what makes it grow?",
  "reference_answer": "85% credit; it drifts toward a level that rises with the capacity price over about two years (flexible data center load also counts as demand response).",
  "key_facts": [
   [
    "85%"
   ],
   [
    "capacity price"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q41",
  "category": "multi_hop",
  "question": "What are the five reinforcing loops in the variable atlas's core feedback loops section?",
  "reference_answer": "R1 clean learning curve, R2 utility death spiral, R3 policy whiplash premium, R4 siting opposition contagion, R5 gas lock-in.",
  "key_facts": [
   [
    "learning"
   ],
   [
    "death spiral"
   ],
   [
    "whiplash"
   ],
   [
    "siting"
   ],
   [
    "lock-in",
    "lock in"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q42",
  "category": "multi_hop",
  "question": "What startup artifact did the critique of v1 find, and how did v2 fix it?",
  "reference_answer": "Empty pipelines at the start caused the headline dip; v2 initializes pipelines in steady state.",
  "key_facts": [
   [
    "steady"
   ],
   [
    "empty",
    "pipeline"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q43",
  "category": "multi_hop",
  "question": "Which six hub variables does the compact 18-variable core model contain?",
  "reference_answer": "Reserve margin, wholesale price, retail bill, cost of capital, clean cost per MWh and investment appeal.",
  "key_facts": [
   [
    "reserve margin"
   ],
   [
    "wholesale price"
   ],
   [
    "retail bill"
   ],
   [
    "cost of capital"
   ],
   [
    "clean cost"
   ],
   [
    "investment appeal"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q44",
  "category": "multi_hop",
  "question": "Which three hubs tie the eight causal chains together?",
  "reference_answer": "Retail bill, cost of capital and forecast credibility.",
  "key_facts": [
   [
    "retail bill"
   ],
   [
    "cost of capital"
   ],
   [
    "forecast credibility"
   ]
  ],
  "answerable": true
 },
 {
  "id": "q45",
  "category": "unanswerable",
  "question": "What price did PJM's most recent real-world capacity auction clear at?",
  "reference_answer": "I don't know based on the provided documents.",
  "key_facts": [],
  "answerable": false
 },
 {
  "id": "q46",
  "category": "unanswerable",
  "question": "How many data centers are operating in Northern Virginia today?",
  "reference_answer": "I don't know based on the provided documents.",
  "key_facts": [],
  "answerable": false
 },
 {
  "id": "q47",
  "category": "unanswerable",
  "question": "What capacity factor does Load Crunch assume for offshore wind?",
  "reference_answer": "I don't know based on the provided documents.",
  "key_facts": [],
  "answerable": false
 },
 {
  "id": "q48",
  "category": "unanswerable",
  "question": "Who funded the development of Load Crunch?",
  "reference_answer": "I don't know based on the provided documents.",
  "key_facts": [],
  "answerable": false
 },
 {
  "id": "q49",
  "category": "unanswerable",
  "question": "What dollar value does the model use for the social cost of carbon?",
  "reference_answer": "I don't know based on the provided documents.",
  "key_facts": [],
  "answerable": false
 },
 {
  "id": "q50",
  "category": "unanswerable",
  "question": "What hydrogen price does the model assume in 2035?",
  "reference_answer": "I don't know based on the provided documents.",
  "key_facts": [],
  "answerable": false
 }
];
