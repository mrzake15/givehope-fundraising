/* GiveHope seed data — modelled on the InfyFunding template's seeded content themes, rewritten in original copy. All amounts in USD. */
window.GH_SEED = {
  categories: ["Medical", "Education", "Water", "Food", "Animals", "Community", "Emergency"],
  campaigns: [
    {id:"c1", title:"Help Baby Ayan Get Heart Surgery", category:"Medical", type:"charity", goal:15000, raised:11340, supporters:412, charityId:"ch1", owner:"user@infyfund.com", img:"https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&q=80", story:"Eight-month-old Ayan was born with a congenital heart condition. His doctors say a corrective operation in the next few weeks gives him an excellent chance of a normal, healthy childhood. His parents work daily-wage jobs and cannot cover the hospital bill alone — every dollar donated here goes directly toward the surgery, medication and post-operative care.", deadline:"2027-01-20", status:"active"},
    {id:"c2", title:"Emergency Response and School Food Programme", category:"Food", type:"emergency", goal:5000, raised:4310, supporters:268, charityId:"ch2", owner:"user@infyfund.com", img:"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&q=80", story:"When families are hit by floods, job losses or illness, children are often the first to miss meals — and miss school. This programme delivers emergency food parcels to households in crisis and funds daily school lunches, so children stay fed, healthy and in the classroom while their families get back on their feet.", deadline:"2026-12-31", status:"active"},
    {id:"c3", title:"Because Everyone Deserves Clean Water", category:"Water", type:"charity", goal:12000, raised:7860, supporters:301, charityId:"ch3", owner:"sara@example.com", img:"https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=900&q=80", story:"Three villages currently walk several kilometres each day to reach water that is not even safe to drink. This campaign funds three drilled wells with hand pumps, plus hygiene training for local caretakers, giving more than 2,000 people clean water close to home — and giving children their school hours back.", deadline:"2027-02-15", status:"active"},
    {id:"c4", title:"Build a Library for 400 School Kids", category:"Education", type:"charity", goal:8000, raised:5240, supporters:189, charityId:"ch2", owner:"sara@example.com", img:"https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=900&q=80", story:"A single room, 3,000 donated and new books, shelves, reading tables and a part-time librarian: that is all it takes to give 400 primary-school children a library of their own. Reading levels at the school have already jumped wherever classroom book corners were piloted — a full library will change results for a generation of pupils.", deadline:"2027-03-01", status:"active"},
    {id:"c5", title:"Scholarships for Girls in STEM", category:"Education", type:"charity", goal:10000, raised:2980, supporters:97, charityId:"ch4", owner:"user@infyfund.com", img:"https://images.unsplash.com/photo-1577896851231-70ef18881754?w=900&q=80", story:"Talented girls from low-income families are dropping out of science and technology courses because of fees, laptops and transport costs. This fund awards full-year scholarships — tuition, equipment and mentoring included — to 25 students, chosen on merit and need by an independent panel of teachers.", deadline:"2027-04-10", status:"active"},
    {id:"c6", title:"Take Care of the Elderly Without a Home", category:"Community", type:"personal", goal:3500, raised:1715, supporters:76, charityId:"ch5", owner:"omar@example.com", img:"https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=900&q=80", story:"Our volunteer team visits elderly people who live alone with no family nearby — delivering groceries, arranging medical check-ups, helping with paperwork and, just as importantly, spending time with them. Your gift keeps the weekly visits, winter blankets and emergency medicine fund running for the next six months.", deadline:"2027-01-31", status:"active"},
    {id:"c7", title:"Shelter and Care for Rescued Street Dogs", category:"Animals", type:"personal", goal:3500, raised:1715, supporters:64, charityId:"ch5", owner:"omar@example.com", img:"https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900&q=80", story:"The shelter currently cares for 60 rescued dogs: food, vaccinations, spay/neuter operations and rehoming. Funds raised here cover two months of running costs and a new isolation kennel for sick arrivals, so every rescue gets treatment the day it arrives.", deadline:"2027-02-28", status:"active"}
  ],
  charities: [
    {id:"ch1", name:"Little Hearts Foundation", category:"Medical", raised:48200, campaigns:12, img:"https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=900&q=80", about:"Little Hearts Foundation funds life-saving paediatric surgery for children whose families cannot afford treatment, working with partner hospitals that publish every bill and outcome."},
    {id:"ch2", name:"Bright Futures Trust", category:"Education", raised:36500, campaigns:18, img:"https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=900&q=80", about:"Bright Futures Trust builds libraries, funds school meals and awards scholarships so that poverty never decides whether a child learns."},
    {id:"ch3", name:"Pure Wells International", category:"Water", raised:29800, campaigns:9, img:"https://images.unsplash.com/photo-1538300342682-cf57afb97285?w=900&q=80", about:"Pure Wells International drills and maintains clean-water wells in rural communities and trains local caretakers to keep them running for decades."},
    {id:"ch4", name:"STEM Sisters Fund", category:"Education", raised:15400, campaigns:6, img:"https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=900&q=80", about:"STEM Sisters Fund removes the financial barriers that push girls out of science and technology education, pairing scholarships with one-to-one mentoring."},
    {id:"ch5", name:"Kind Neighbours Network", category:"Community", raised:12100, campaigns:11, img:"https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900&q=80", about:"Kind Neighbours Network mobilises local volunteers to support elderly residents and rescued animals in their own neighbourhoods."}
  ],
  events: [
    {id:"e1", title:"City Charity Fun Run 5K", category:"Sport", date:"2027-01-18", place:"Riverside Park", price:25, seats:300, booked:212, img:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=900&q=80", about:"A friendly, timed 5K along the river. Entry fees go to the community fund, and every runner gets a medal, a t-shirt and a fundraising page to share."},
    {id:"e2", title:"Slate & Crystal Charity Gala Dinner", category:"Gala", date:"2027-02-06", place:"Grand Hotel Ballroom", price:120, seats:150, booked:96, img:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80", about:"An evening of dinner, live music and a charity auction in support of children's surgery. Black tie optional, generosity essential."},
    {id:"e3", title:"Community Bake Sale & Craft Fair", category:"Community", date:"2026-12-20", place:"Central Market Square", price:0, seats:500, booked:341, img:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=900&q=80", about:"Local bakers and makers sell their best work, with stall fees and a share of sales donated to the school food programme. Free entry — reserve a place so we can plan space."}
  ],
  news: [
    {id:"n1", title:"Water and Climate Change: Why Wells Matter More Than Ever", category:"Water", date:"2026-12-02", author:"Pure Wells Team", img:"https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?w=900&q=80", body:"As rainfall patterns shift, shallow wells that families relied on for generations are running dry earlier each year. Drilled deep wells, maintained by trained local caretakers, are proving to be one of the most cost-effective climate adaptations a village can make. Our latest field report looks at three communities where new wells cut water-collection time by 80% and school attendance rose within a single term."},
    {id:"n2", title:"Fighting Child Malnutrition: What Actually Works", category:"Health", date:"2026-11-24", author:"Bright Futures Trust", img:"https://images.unsplash.com/photo-1493770348161-369560ae357d?w=900&q=80", body:"Community health workers keep reaching the same conclusion: the interventions that work are simple, regular and local. Weekly nutrition screening, school lunches and take-home rations for the youngest children have cut severe malnutrition cases in our partner districts by a third in two years. This article breaks down the numbers — and the costs — behind the programme."},
    {id:"n3", title:"Back to the Future: Quality Education Through Libraries", category:"Education", date:"2026-11-15", author:"Editorial Team", img:"https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=80", body:"It sounds old-fashioned, but few investments beat a well-stocked school library. Schools in our library programme report reading-age gains of up to 14 months in a single year. We visited three of them to see what changed: timetabled library periods, student librarians, and books children actually choose for themselves."}
  ],
  faqs: [
    {q:"How does GiveHope make money?", a:"GiveHope charges a small platform fee of 5% on donations, shown clearly before you pay. An optional tip from donors also helps keep the service running. Charities receive the rest in full."},
    {q:"Is there a fee to start a fundraiser?", a:"No. Starting a fundraising page is completely free, whether you are raising for a registered charity or for a personal cause."},
    {q:"How do charities receive the money?", a:"Donations are held securely and paid out to the charity's verified bank account on a weekly cycle, minus the platform fee shown at checkout."},
    {q:"Can I donate anonymously?", a:"Yes. Tick 'Donate anonymously' at checkout and your name will not appear on the public donor wall."},
    {q:"How do withdrawals work for fundraisers?", a:"Fundraisers with a verified payout account can request a withdrawal from their dashboard. Requests are reviewed within 2 business days."},
    {q:"Can I get a refund?", a:"If a campaign is cancelled or cannot use the funds for its stated purpose, donations to it are refunded to the original payment method."}
  ],
  team: [
    {name:"Amelia Hart", role:"Chief Executive", img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"},
    {name:"Daniel Osei", role:"Head of Charity Partnerships", img:"https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"},
    {name:"Priya Nair", role:"Head of Product", img:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80"},
    {name:"Marco Ruiz", role:"Community Manager", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"}
  ],
  gifts: [
    {id:"g1", name:"School Kit Gift", price:30, desc:"Notebooks, pens, bag and shoes for one child for a full term."},
    {id:"g2", name:"Week of School Lunches", price:45, desc:"Five hot lunches plus fruit for one pupil."},
    {id:"g3", name:"Well Maintenance Fund Gift", price:75, desc:"Spare parts and a caretaker visit for one village well."},
    {id:"g4", name:"Warm Blanket Set", price:20, desc:"Two winter blankets for an elderly person living alone."}
  ],
  donations: [
    {id:"d1", campaignId:"c1", donor:"Emma W.", amount:250, anon:false, date:"2026-12-08", method:"Card", msg:"Stay strong, little one."},
    {id:"d2", campaignId:"c1", donor:"Anonymous", amount:100, anon:true, date:"2026-12-07", method:"Card", msg:""},
    {id:"d3", campaignId:"c3", donor:"Liam K.", amount:75, anon:false, date:"2026-12-06", method:"PayPal", msg:"Clean water changes everything."},
    {id:"d4", campaignId:"c2", donor:"Sofia R.", amount:50, anon:false, date:"2026-12-05", method:"Card", msg:""}
  ],
  users: [
    {name:"Admin", email:"admin@infyfund.com", pass:"Admin@Infy#7391", role:"admin", status:"active", joined:"2025-01-10"},
    {name:"Demo Fundraiser", email:"user@infyfund.com", pass:"User@Infy#7391", role:"user", status:"active", joined:"2025-03-14"},
    {name:"Sara Ahmed", email:"sara@example.com", pass:"demo1234", role:"user", status:"active", joined:"2025-06-02"},
    {name:"Omar Farouk", email:"omar@example.com", pass:"demo1234", role:"user", status:"active", joined:"2025-08-21"}
  ],
  withdrawals: [
    {id:"w1", email:"user@infyfund.com", campaignId:"c1", amount:2000, status:"pending", date:"2026-12-05"},
    {id:"w2", email:"sara@example.com", campaignId:"c3", amount:1200, status:"approved", date:"2026-11-28"}
  ],
  bookings: [], comments: [], inquiries: [], subscribers: ["reader@example.com"],
  brands: [
    {name:"GlobalAid", icon:"globe"}, {name:"HopeWorks", icon:"heart"},
    {name:"BrightFuture", icon:"sun"}, {name:"CareBridge", icon:"bridge"},
    {name:"UnityHealth", icon:"health"}, {name:"EduReach", icon:"book"}
  ],
  gateways: [
    {id:"stripe", name:"Stripe (Card)", enabled:true, detailLabel:"Stripe publishable key", detail:"", instructions:"Pay securely by debit or credit card through Stripe."},
    {id:"paypal", name:"PayPal", enabled:true, detailLabel:"PayPal client ID", detail:"", instructions:"Pay with your PayPal balance or a linked card."},
    {id:"bank", name:"Bank Transfer", enabled:true, detailLabel:"IBAN / account details", detail:"PK00 XXXX 0000 0000 0000 0000 (replace in admin)", instructions:"Transfer to this bank account and use your name as the payment reference."}
  ],
  settings: {siteName:"GiveHope", tagline:"Fundraising that brings people together", currency:"USD", feePercent:5, email:"support@givehope.example", stripeKey:"", paypalId:"", heroTitle:"Fundraising that brings people together", heroText:"Start a page for a charity or a cause close to your heart, share it with friends, and watch the support roll in — every dollar tracked, every donor thanked.", heroImage:"https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1000&q=80", announcement:"", footerText:"", theme:"blue", showCharities:true, showEvents:true, showGifts:true, showNews:true, showBrands:true, showEmergency:true, showIdeas:true, giftAidEnabled:true,
    pageContent: {
      home: {heading:"Fundraising that brings people together", text:"Start a page for a charity or a cause close to your heart, share it with friends, and watch the support roll in — every dollar tracked, every donor thanked.", image:"https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1000&q=80"},
      about: {heading:"About GiveHope", text:"GiveHope exists for one simple reason: when something matters — a child's operation, a village well, a classroom library — the people who care should be able to help in minutes, not weeks.", image:""},
      forCharities: {heading:"Fundraising tools built for charities", text:"Give your supporters beautiful campaign pages, event ticketing, gift catalogues and real-time reporting — with payouts every week and a single, transparent platform fee.", image:"https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1000&q=80"},
      forBusinesses: {heading:"Good for business, great for causes", text:"Rally your team around a cause: company fundraising pages, payroll giving, matched donations and sponsored places at our charity events.", image:"https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80"},
      fees: {heading:"Fees, explained simply", text:"There are no setup fees and no monthly charges. Use the calculator to see a real example in US dollars.", image:""},
      help: {heading:"Help centre", text:"Search the answers below, or browse by topic.", image:""},
      contact: {heading:"Contact us", text:"Questions about a donation, a campaign or a payout? Send a message and we will get back to you.", image:""},
      startFundraising: {heading:"Start your fundraiser", text:"Tell your story, set a goal in US dollars, and share your page with the world. Creating a page is free.", image:""},
      privacy: {heading:"Privacy policy", text:"How we collect, use and protect your information when you fundraise or donate with us.", image:""},
      crowdfunding: {heading:"Crowdfunding for the moments that matter", text:"Raise money for a personal cause, a community project or someone you love — with a page that is simple to share and easy for supporters to trust.", image:"https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1000&q=80"},
      fundraisingIdeas: {heading:"Fundraising ideas for every kind of hero", text:"From a birthday page to a sponsored challenge, find an idea that fits your time, your team and the cause you care about.", image:"https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1000&q=80"},
      inMemory: {heading:"In memory fundraising", text:"Create a lasting tribute to someone special and turn remembrance into help for the causes they cared about.", image:"https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1000&q=80"},
      emergencyAppeals: {heading:"Emergency appeals", text:"When crisis strikes, speed matters. Support urgent appeals helping people affected by disaster, conflict, illness and sudden hardship.", image:"https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1000&q=80"},
      careers: {heading:"Careers at GiveHope", text:"Join a small team building kinder, clearer ways for people to support the causes they love.", image:"https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80"},
      press: {heading:"Press and media", text:"Stories, facts and contacts for journalists covering fundraising, generosity and community action.", image:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1000&q=80"},
      cookies: {heading:"Cookie policy", text:"How GiveHope uses cookies and similar technologies to keep the site secure, remember preferences and understand what helps supporters.", image:""},
      terms: {heading:"Terms & conditions", text:"The rules that keep fundraising honest and safe for donors, fundraisers and charities.", image:""}
    }},
  campaignFaqs: [
    {campaignId:"c1", q:"How will my donation be used?", a:"Every dollar goes to the surgical team and hospital costs for Ayan's heart operation. Receipts are shared in the Updates section."},
    {campaignId:"c1", q:"What happens if the goal is exceeded?", a:"Any extra amount stays with Little Hearts Foundation for the next child's surgery waiting list."},
    {campaignId:"c3", q:"Who maintains the wells?", a:"Trained local caretakers maintain each well, funded by a small community contribution matched by Pure Wells International."},
    {campaignId:"c3", q:"Can I visit a well site?", a:"Yes - contact Pure Wells International through the charity profile to join a field visit."},
    {campaignId:"c2", q:"Which schools receive the books?", a:"The library opens at three partner schools listed in the campaign updates; shelves are catalogued by student librarians."},
    {campaignId:"c2", q:"Can I donate books instead of money?", a:"Yes, book donations are accepted at the Bright Futures Trust office - see the charity profile for details."}
  ],
  campaignUpdates: [
    {campaignId:"c1", title:"Surgery date confirmed", date:"2026-12-05", body:"The hospital has confirmed Ayan's surgery slot. Thank you to every supporter who helped us reach this point - we will post the outcome here first."},
    {campaignId:"c1", title:"Pre-op tests complete", date:"2026-11-28", body:"All pre-operation tests are done and the doctors are happy with the results. Fundraising continues for the post-care medicines."},
    {campaignId:"c3", title:"Second well drilled", date:"2026-12-01", body:"The second of the three wells is drilled and pumping clean water. Photos and the caretaker training schedule are available from Pure Wells International."},
    {campaignId:"c2", title:"First 800 books catalogued", date:"2026-11-20", body:"Volunteers have catalogued the first 800 donated books. The reading corner opens to students next week."}
  ]
};
