# Portfolio content (source of truth)

Use the text in this file exactly. Do not invent facts, numbers, dates or projects. If a section is not in this file, leave it out of the site rather than adding placeholder text.

---

## Site

- Name: Alice Cheng
- Tagline (two lines): Looking closer. / Seeing the bigger picture.
- Email: 4453alice@gmail.com
- LinkedIn: https://linkedin.com/in/alice-chengg
- Never show a phone number or home address.

## Home page entries

| Entry | Link | Description |
| --- | --- | --- |
| About | about.html | My background in business, communication, and analytics. |
| Work | work.html | Experience across product, consulting, and marketing. |
| Projects & Competitions | projects.html | How I've applied research and analysis to business problems. |
| More About Me | more.html | Beyond work and school. |

---

## About (about.html)

### Intro

Hi, I'm Alice.

I'm a graduate student in Business Analytics at the University of Illinois Urbana-Champaign, with an undergraduate background in Business Administration and Advertising. I work where data meets the big picture. I turn numbers into insights, then shape those insights into stories and strategies people can act on.

I'm most excited by the space where marketing meets data, using analytics to understand how products reach the right customers. That interest has taken me from standardizing sales data at Otsuka Pharmaceutical to building market outlooks for senior executives at Deloitte. Today I'm growing into product management as an AI Product Manager at the Gies AI Hub, where I help shape generative AI learning tools from user research to MVP.

Outside of work, I'm usually chasing something new. I compete in judo, train in the gym, and hit the trails whenever I can. Trying new things keeps me curious and gives me a wider lens on the world. I speak English, Mandarin, and Japanese, and I'm always happy to connect with people across industries.

### Education

- University of Illinois Urbana-Champaign, Gies College of Business. Master of Science in Business Analytics (STEM). Expected December 2027.
- National Chengchi University, Taipei, Taiwan. B.B.A. in Business Administration and B.A. in Advertising (Strategic Communication Track). June 2026. GPA 3.87/4.0.

### Coursework timeline (newest first)

**Spring 2027, Illinois MSBA (registered)**
Big Data Analytics in Finance; Topics in Business Intelligence; Data Analytics for Marketing Applications; New Product Development; Revenue Management; Business Practicum

**Fall 2026, Illinois MSBA**
- BADM 554 Enterprise Database Management (links to the BigCurry project page)
- BDI 475 (ACCY 593) Introduction to Data Analytics Applications in Business
- BDI 513 Data Storytelling
- BADM 550 Business Practicum

**2025 to 2026, National Chengchi University**
Marketing Management; Digital Marketing and Creative Technology; Management Science; Information Management; Strategic Management; Operations and Supply Chain Management

**2024 to 2025, National Chengchi University**
Statistics I and II; Fundamental Accounting I and II; Computational Thinking and Introduction to AI; Artificial Intelligence: Methods and Tools; Advertising Strategy and Planning; Brand Strategy and Practice

**2023 to 2024, National Chengchi University**
Information Analysis; Web Analytics; Management

### Languages

English (fluent), Mandarin Chinese (native), Japanese (intermediate, JLPT N3)

---

## Work (work.html)

Show as a timeline, newest first.

### Gies AI Hub, Champaign, IL
AI Product Manager, Part-time. October 2026 to present.
- Drive product roadmapping and MVP scoping for Atrium, a multi-agent generative AI learning platform, working with developers to streamline an 18-agent system into a focused MVP informed by user research.
- Translate stakeholder requirements into a prioritized development backlog for Venture Voice, an AI voice-interaction learning tool, and run usability and conversational AI testing to guide product iteration.

### Deloitte, Taipei, Taiwan
Consulting Intern, Finance Transformation (Enterprise Technology & Performance). June 2026 to July 2026.
- Built a 20-slide outside-in briefing deck projecting a 10-year outlook for Taiwan's property and casualty insurance market, which anchored a strategic planning workshop with 35 senior executives.
- Synthesized underwriting and distribution trends from domestic and international research into recommendations for the client's leadership.
- Authored 3 of 12 sections in a quarterly geopolitical and macroeconomic report for a Japanese financial institution.

### Otsuka Pharmaceutical, Taipei, Taiwan
Sales & Marketing Intern. July 2025 to August 2025.
- Built an internal inventory-tracking tool for pharmaceutical brochures with AI-assisted development (Claude), cutting manual stocktaking time by 30%.
- Standardized sales data from 3 business units into one structure in Excel, making previously incompatible reports comparable in a single view.
- Led a 3-intern team to produce a corporate branding video, setting the creative direction and clearing 3 rounds of compliance review before its premiere at a 50-person physician roundtable.
- Conducted field research across 5 hospitals, interviewing 15+ physicians and sales reps about sales incentive priorities.

### National Center of Photography and Images, Taipei, Taiwan
Marketing Intern. June 2024 to December 2024.
- Owned end-to-end marketing for the center's booth at Kuso Fair, Taiwan's largest creative-arts market with 15,000 to 30,000 visitors over three days, driving a 42% increase in social media engagement.

---

## Projects & Competitions (projects.html)

Two sections on the page, Projects and Competitions. Each item is a card that opens its own page. Only BigCurry is ready now; more items will be added in later sessions.

### Project: BigCurry: Where Does U.S. Grain Move? (projects/bigcurry.html)

**Card text:** A four-person team built a star-schema data warehouse from four public datasets to see where U.S. corn and wheat leave the country. I built the rail tariff pipeline and deployed the warehouse to BigQuery.

**Header:** Team project · BADM 554 Enterprise Database Management · University of Illinois · Fall 2026

**The question**
Do grain-producing states move corn and wheat differently than they move freight overall, and how much of that grain reaches export markets? We answered it for a logistics analyst, using 2022 data.

**What we found**
Four states ship 81% of assigned port grain. Of the 80.4 million metric tons of corn and wheat assigned to a state in 2022, 81% left through Louisiana, Washington, Illinois and Missouri, and Louisiana alone handled 42%. On the export side, 85% of $23.1 billion in cereal exports were recorded in Louisiana, Texas and Oregon. Another 17.9 million metric tons could not be assigned to a single state and are kept out of these totals.

Chart (horizontal bar chart, sorted): Corn + wheat shipped out through ports, 2022 (million metric tons)
LA 33.6, WA 15.8, IL 10.8, MO 5.3, TX 3.6, OR 2.0

**How we built it**
Each of us owned one public source and its pipeline. Freight came from the Census 2022 Commodity Flow Survey (Yufan Xi), rail tariffs from USDA AgTransport (Pin-Chia Cheng), water shipments from USACE Waterborne Commerce (Waleed Almahamood), and exports from USITC DataWeb (Hsuan-Yu Shih). We combined them into a DuckDB star schema with one row per state, commodity and year. The hardest part was the state field. The sources wrote states three different ways, so one crosswalk maps every value to a single state key, and an unknown value stops the build instead of disappearing.

Diagram: four sources (Freight, Rail tariff, Water, Export) flow through one state crosswalk into dim_state (50 rows), dim_commodity (Corn, Wheat), fact_state_year_commodity (100 rows) and fact_water_unassigned (2 rows). Highlight the Rail tariff lane as mine.

**What I built**
Rail tariff pipeline. I took 6,802 raw tariff rows, kept 2022 (456 rows) and corn and wheat (324 rows), and averaged them into 22 state and commodity rows, 13 of them with tariffs across 11 origin states. The source has no shipment volume, so the averages are unweighted, and missing tariffs stay NULL rather than zero.
(Show this as a funnel: 6,802 → 456 → 324 → 22.)

BigQuery deployment. I loaded the warehouse into BigQuery, checked that every row count matched, and showed that selecting only the 7 needed columns instead of SELECT * cut bytes processed by 33%.

Validation. I designed a source coverage check that confirms each source reaches the warehouse with the expected number of states.

**A check that failed**
A peer review found 104 fact rows where we expected 100. Puerto Rico and DC had been counted as states. The build now sets them aside and lists them, bringing the warehouse to 50 states and 100 rows.

**Limitations**
The analysis covers a single year, and coverage is uneven: freight covers all 50 states, while water covers 28, exports 27 and rail tariffs 11. Rail tariffs are unweighted averages, and some come from a single route. Exports are reported in dollars for all cereals, so they cannot be compared ton for ton with port shipments. Each source defines state differently, from shipment origin to customs district.

**Data sources** (collapsible section)
| Source | Owner | What we kept |
| --- | --- | --- |
| U.S. Census Bureau, 2022 Commodity Flow Survey, CF2200A05 (https://data.census.gov/table/CFSAREA2022.CF2200A05?q=cf2200) | Yufan Xi | All-mode, rail and water tons and shares by state |
| USDA AgTransport, Historical U.S. Rail Tariff Rates for Grain and Soybeans (https://agtransport.usda.gov) | Pin-Chia Cheng | Corn and wheat in 2022; unweighted average tariff per metric ton and mileage by origin state |
| U.S. Army Corps of Engineers, Waterborne Commerce, 2022 cargo, all regions (https://www.iwr.usace.army.mil/About/Technical-Centers/WCSC-Waterborne-Commerce-Statistics-Center/WCSC-Waterborne-Commerce/) | Waleed Almahamood | Outbound corn and wheat at ports |
| USITC DataWeb exports by HTS chapter and customs district (https://dataweb.usitc.gov/) | Hsuan-Yu Shih | HTS 10 (cereals) export value by state |

**Team and credits**
Waleed Almahamood, Pin-Chia Cheng, Yufan Xi and Hsuan-Yu Shih (AN1 Team 02). Built with Python (pandas, pyarrow), DuckDB, SQL and BigQuery. Claude and GitHub Copilot helped with integration, reconciliation and BigQuery cost analysis, and the team checked every suggestion.

---

## More About Me (more.html)

Four sections: Judo, Training, Trails, Volunteering in France. Photos will be added later; do not add empty photo boxes yet.

### Judo
I compete in the women's 52 kg division.
- 2025 National Judo Championships, Kata (Kodokan Goshin Jutsu): Gold
- 2025 National Judo Championships, Women's 52 kg, Open Division: Silver
- 2025 National Intercollegiate Athletic Games, Women's 52 kg, Open Division: 5th Place

### Training
I started strength training to get back to sport, then trained to build the best body composition I could for judo weigh-ins. Lifting keeps me strong physically and gives my mind a rest. Most of all, I love it.

Body composition data is in data/inbody.csv. Use only the four InBody270 rows for the trend line (2025-02-10, 2025-04-27, 2026-03-01, 2026-05-01). If the Fitdays row is shown, label it "different device".
Headline: From February 2025 to May 2026, my weight changed by only 0.3 kg, while skeletal muscle rose 1.8 kg and body fat fell 2.6 kg. Body fat percentage went from 19.1% to 14.2%.
(The interactive body figure will be built in a later session.)

### Trails
- Trolltunga, Norway. A 28 km day hike with my friend Stefania.
- Alum Cave Bluffs, Great Smoky Mountains National Park. 7.4 km, during fall break with Stefania.

### Volunteering in France
In July 2023, I spent a month in Saint-Jean-Bonnefonds, a small town in France, at an international work camp run by Jeunesse et Reconstruction. Working alongside volunteers from around the world, I helped bring the "Walking Bus" initiative to life, designing and building safe pedestrian routes and signage so local schoolchildren could get to school more safely. Living in a small French town, talking with residents and spending time with the children opened up my view of the world.
