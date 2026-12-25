// Blog posts data - shared between pages
export interface BlogPost {
  id: number | string
  slug: string
  title: string
  excerpt: string
  image: string
  imageAlt?: string
  category: string
  author: string
  date: string
  dateLabel?: string
  readTime: string
  content: string
  metaTitle?: string
  metaDescription?: string
  keywords?: string[]
  htmlContent?: boolean
}

const newBlogPosts: BlogPost[] = [
  {
    id: 8,
    slug: 'why-is-my-fridge-not-cooling',
    title: 'Why Is My Fridge Not Cooling? 8 Common Causes and Fixes',
    excerpt: 'Fridge not cooling? Learn eight common causes, safe checks you can try at home, and when to call an appliance technician in Kenya.',
    metaDescription: 'Fridge not cooling? Learn the 8 most common causes, what you can check yourself, and when to call a technician in Nairobi, Nakuru or Eldoret.',
    keywords: ['fridge not cooling Kenya', 'refrigerator repair Nairobi', 'fridge troubleshooting', 'fridge repair Nakuru'],
    image: '/image9.jpeg',
    imageAlt: 'Refrigerator compressor and cooling components being inspected',
    category: 'Repair Guides',
    author: 'Applicare Team',
    date: '2026-12-09',
    readTime: '6 min read',
    content: `
      <p class="lead">You open the fridge and it feels warm. The milk smells off, vegetables are wilting and the freezer is softening. A fridge that is not cooling does not always need replacing: several common causes are simple to check, while others need a qualified technician.</p>
      <p>Work through these checks in order. If food has been warm for an extended period, follow safe food-storage guidance and do not taste food to decide whether it is safe.</p>

      <h2>1. Check the temperature setting</h2>
      <p>A dial can be bumped or a control changed accidentally. As a general guide, set the fresh-food section to about 3-5°C and the freezer to about -18°C, then allow up to 24 hours for temperatures to stabilize. Use an appliance thermometer if you have one.</p>

      <h2>2. Make sure the door is sealing</h2>
      <p>A dirty, loose or damaged rubber gasket lets warm air enter and makes the compressor work harder. Clean the seal with warm soapy water and dry it. Close the door on a piece of paper: if it slides out with almost no resistance, the seal may need adjustment or replacement. Do not pull or stretch the gasket.</p>

      <h2>3. Clear dust from accessible condenser coils</h2>
      <p>Coils at the back or underneath release heat. Dust can reduce cooling efficiency. First unplug the fridge. If the coils are safely accessible, use a soft brush or vacuum gently, following the appliance manual. Do not remove electrical covers or touch wiring. In a dusty environment, check the coils a couple of times a year.</p>

      <h2>4. Leave space around the air vents</h2>
      <p>Cold air needs to circulate between compartments. Avoid packing food against the vents or rear wall. Leave a little space around the appliance as recommended by its manufacturer, and avoid placing it beside a strong heat source.</p>

      <h2>5. Listen for a fan that has stopped</h2>
      <p>Many frost-free models use an evaporator fan to move cold air from the freezer into the fridge. If the freezer stays cold while the fresh-food section warms up, or you hear an unusual buzzing or scraping sound, a fan or airflow fault may be involved. The fan is an internal component; arrange a technician rather than removing panels.</p>

      <h2>6. Look for heavy frost build-up</h2>
      <p>A thick layer of frost on the inside back wall of a frost-free freezer can point to a defrost-system or airflow problem. Switching the fridge off may melt the ice temporarily, but it will not repair the failed component. Protect stored food and follow the manual before defrosting; do not chip ice with a knife or sharp tool.</p>

      <h2>7. Notice repeated clicking or a silent compressor</h2>
      <p>Repeated clicking, a compressor that will not start, or a fridge that stays silent can indicate a start component, compressor, control or power-supply fault. These parts involve electricity and, in some cases, sealed refrigerant circuits. Do not open the system or attempt an electrical repair yourself.</p>

      <h2>8. Consider power interruptions and voltage changes</h2>
      <p>After an outage, check that the socket is working and that the plug is firmly connected. Repeated surges or unstable voltage can stress electronic controls and compressors. Use only a correctly rated protective device recommended for your appliance, and ask an electrician if the outlet itself appears damaged or overheats.</p>

      <h2>Safe checks you can do at home</h2>
      <ul>
        <li>Confirm the fridge has power and check the setting.</li>
        <li>Clean the door gasket and clear blocked air vents.</li>
        <li>Clean accessible coils only after unplugging the appliance.</li>
        <li>Keep the door closed while waiting for the temperature to recover.</li>
      </ul>

      <h2>When to call a fridge technician</h2>
      <p>Get professional help if the compressor repeatedly clicks, there is heavy frost or water leakage, the fridge still will not cool after basic checks, or you suspect an electrical or refrigerant fault. Never puncture pipes or open sealed cooling components.</p>
      <p>Applicare serves customers in Nairobi, Nakuru, Eldoret and surrounding areas. A technician can inspect the appliance, explain the likely fault and provide a quote before repair work is approved. <a href="/services/repair">Learn about appliance repair</a> or request a service assessment.</p>
      <p><strong>Call or WhatsApp Applicare on 0704 118 177 to discuss a fridge repair.</strong></p>
    `,
  },
  {
    id: 9,
    slug: 'washing-machine-error-codes-samsung-lg',
    title: 'Samsung and LG Washing Machine Error Codes: What They Mean',
    excerpt: 'Understand common Samsung and LG washing machine codes such as 4E, 5E, UE, OE and dE, plus safe checks to try before booking a repair.',
    metaDescription: 'Decode common Samsung and LG washing machine error codes such as 5E, 4E, UE, OE and dE, with simple fixes you can try before calling a technician.',
    keywords: ['Samsung washing machine error codes Kenya', 'LG washer error codes', 'washing machine repair Kenya', 'Samsung 4E error'],
    image: '/image10.jpeg',
    imageAlt: 'Washing machine opened for a repair inspection',
    category: 'Repair Guides',
    author: 'Applicare Team',
    date: '2026-12-09',
    readTime: '7 min read',
    content: `
      <p class="lead">When a washing machine stops mid-cycle and displays a code, it is reporting a condition that needs attention. Some codes relate to water supply, drainage or an unbalanced load and can be checked safely. Other codes point to components that should be diagnosed by a technician.</p>
      <p>Error names differ between models and model years. Check the manual for your exact machine before taking action; the descriptions below are common examples, not a substitute for the manufacturer’s instructions.</p>

      <h2>Common Samsung washing machine codes</h2>
      <h3>4E, 4C or nF: water is not entering correctly</h3>
      <p>Check that the water tap is fully open, the inlet hose is not kinked and the household supply is available. If you know how to do so safely, turn off the tap before inspecting the hose connection. A blocked inlet filter or low water pressure can also cause this code. Do not dismantle the inlet valve.</p>

      <h3>5E, 5C or SE: the machine is not draining</h3>
      <p>Check that the drain hose is not kinked or positioned in a way that prevents drainage. If the manual identifies an accessible pump-filter door, follow its instructions and prepare for water to spill. Unplug the machine first. Coins, buttons and lint can collect in the filter; do not reach into moving parts.</p>

      <h3>UE or UB: the load is unbalanced</h3>
      <p>Pause the cycle and redistribute the clothes evenly around the drum. A single heavy item can make balancing difficult. Check that the machine is level and stable. If the code repeats with a normal load, the suspension or balance system may need inspection.</p>

      <h3>DE, dC or dE: door or lock issue</h3>
      <p>Check that no clothing is caught between the door and seal, then close the door firmly. If the door remains locked or the code returns, do not force it; the latch or lock may need repair.</p>

      <h3>LE or LC: possible leak detection</h3>
      <p>Stop the cycle and look for visible water around the hoses and appliance. If water is present, turn off the water supply and disconnect power only if it is safe to do so. If you cannot identify a simple loose hose or the floor is wet near electrical connections, keep clear and call a technician.</p>

      <h3>HE or HC: water-heating problem</h3>
      <p>This can indicate a heating element, temperature sensor or control issue. Avoid opening the appliance; electrical testing and component replacement should be handled by a qualified repairer.</p>

      <h2>Common LG washing machine codes</h2>
      <h3>IE: water inlet problem</h3>
      <p>Confirm the tap is open, check for a kinked inlet hose and consider whether water pressure is unusually low. A blocked filter may need cleaning according to the manual.</p>

      <h3>OE: drainage problem</h3>
      <p>Check the drain hose for kinks and clean an accessible drain filter only as described in the user manual. A blocked pump or drain fault needs professional diagnosis.</p>

      <h3>UE: unbalanced load</h3>
      <p>Pause the cycle, spread the clothes around the drum and try a spin cycle again. Avoid washing one heavy blanket or towel on its own if the manual advises against it.</p>

      <h3>dE or dE1: door not closing or locking</h3>
      <p>Remove any clothing caught in the seal and close the door gently. If the code remains, the door lock may need servicing; do not bypass the lock.</p>

      <h3>FE, PE or LE: water-level or motor-related fault</h3>
      <p>These codes can involve an inlet valve, pressure sensor, water-level system or motor, depending on model. For FE, turn off the water if the drum appears to be overfilling. Stop using the machine and arrange a diagnosis rather than opening the cabinet.</p>

      <h3>CL: child lock is active</h3>
      <p>On many models this is a setting, not a fault. Use the button combination shown in the manual to turn it off; the combination varies by model.</p>

      <h2>A safe reset to try</h2>
      <p>If there is no leak, burning smell or unusual mechanical noise, switch the machine off and follow the manual’s reset instructions. Waiting a few minutes before restarting may clear a temporary control error. A reset does not fix a recurring mechanical or electrical fault.</p>

      <h2>Habits that help prevent washer faults</h2>
      <ul>
        <li>Check pockets and close zips before loading clothes.</li>
        <li>Follow the manufacturer’s load limits and use the recommended detergent amount.</li>
        <li>Clean the drain filter at the interval stated in the manual.</li>
        <li>Leave the door slightly open after a wash if the manual allows it, to help the drum dry.</li>
      </ul>

      <h2>When to stop and call a technician</h2>
      <p>Stop the cycle if a code returns after basic checks, water is leaking, you smell burning, or the machine makes a loud grinding noise. Continuing to run a faulty appliance can increase damage. Applicare technicians service Samsung, LG, Hisense, Bosch, Siemens, Electrolux, Whirlpool and other major brands in Nairobi, Nakuru, Eldoret and nearby areas. <a href="/services/repair">Request appliance repair</a> or call/WhatsApp 0704 118 177.</p>
    `,
  },
  {
    id: 10,
    slug: 'how-much-does-fridge-repair-cost-in-kenya',
    title: 'How Much Does Fridge Repair Cost in Kenya? A Practical Guide',
    excerpt: 'Explore the factors that affect fridge repair costs in Kenya, common repair price estimates and how to compare repair with replacement.',
    metaDescription: 'What does fridge repair cost in Kenya? See what affects the price, typical repair types, and how to tell when repair beats replacement.',
    keywords: ['fridge repair cost Kenya', 'refrigerator repair prices Nairobi', 'fridge compressor replacement cost', 'fridge repair quote'],
    image: '/image9.jpeg',
    imageAlt: 'Refrigerator compressor area inspected during a repair',
    category: 'Buying Guides',
    author: 'Applicare Team',
    date: '2026-12-09',
    readTime: '6 min read',
    content: `
      <p class="lead">When a fridge breaks down, one of the first questions is, “How much will the repair cost?” The honest answer depends on the fault, appliance model, parts availability and where the service is needed. This guide explains common cost factors and shares indicative 2026 Nairobi-market estimates from the supplied draft.</p>
      <p><strong>These figures are estimates, not Applicare’s current price list or a service quote.</strong> Prices can change and vary by brand, model, diagnosis, location, parts and labour. Ask for a written quote for your specific fridge before approving work.</p>

      <h2>What affects fridge repair cost?</h2>
      <ul>
        <li><strong>The fault:</strong> A door gasket or thermostat is usually a different job from a compressor or electronic control-board repair.</li>
        <li><strong>Brand and model:</strong> Common models may have easier-to-source parts; less common or premium models can take longer.</li>
        <li><strong>Part quality:</strong> Ask whether the replacement is genuine or quality-tested and what warranty applies.</li>
        <li><strong>Fridge design:</strong> A basic single-door model is generally simpler than a frost-free, double-door or side-by-side unit with electronic controls.</li>
        <li><strong>Location and urgency:</strong> Travel distance, access and after-hours service can affect the final quote.</li>
      </ul>

      <h2>Indicative fridge repair estimates</h2>
      <div class="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Repair type</th><th scope="col">Indicative estimate (KES)</th></tr></thead>
          <tbody>
            <tr><td>Diagnosis / call-out</td><td>500-2,000</td></tr>
            <tr><td>Door gasket replacement</td><td>1,500-3,500</td></tr>
            <tr><td>Thermostat or temperature sensor</td><td>2,000-4,500</td></tr>
            <tr><td>Start relay / overload protector</td><td>1,500-4,500</td></tr>
            <tr><td>Evaporator or condenser fan motor</td><td>2,500-7,000</td></tr>
            <tr><td>Defrost heater, timer or thermistor</td><td>2,000-4,500</td></tr>
            <tr><td>Main control board</td><td>4,500-18,000</td></tr>
            <tr><td>Gas leak diagnosis and repair</td><td>3,000-7,000</td></tr>
            <tr><td>Compressor replacement</td><td>8,000-25,000</td></tr>
          </tbody>
        </table>
      </div>
      <p>These ranges are broad market estimates supplied for planning only. They may not include every part, labour or transport charge, and a technician may quote outside them after inspecting a particular model. Sealed-system work should include leak diagnosis and a clear explanation of the repair.</p>

      <h2>Repair or replace the fridge?</h2>
      <p>Compare the full written repair quote with the cost of a similar replacement, the fridge’s age and its overall condition. If a repair is a large share of the replacement cost, or an older fridge needs a major component, replacement may be worth considering. A newer fridge with a minor fault is often a stronger repair candidate. A good diagnosis should explain both options without pressure.</p>

      <h2>Questions to ask before approving a repair</h2>
      <ul>
        <li>What fault did the diagnosis confirm, and what tests support it?</li>
        <li>Does the quote include parts, labour, transport and any follow-up visit?</li>
        <li>What part will be installed, and what warranty covers the repair?</li>
        <li>Will work start only after I approve the quoted amount?</li>
      </ul>

      <h2>Ways to reduce future repair costs</h2>
      <ul>
        <li>Keep accessible condenser coils clean and allow the recommended ventilation space.</li>
        <li>Check door seals and avoid blocking internal air vents.</li>
        <li>Use a correctly rated surge protector if recommended for your model.</li>
        <li>Arrange maintenance when performance changes instead of waiting for a complete breakdown.</li>
      </ul>

      <h2>Get a clear fridge repair assessment</h2>
      <p>Applicare serves Nairobi, Nakuru, Eldoret and surrounding areas. A technician can inspect the fridge and provide a quote before any repair is approved. <a href="/services/repair">Learn about our repair service</a>, or call/WhatsApp 0704 118 177 to request an assessment.</p>
    `,
  },
  {
    id: 11,
    slug: 'reduce-kplc-bill-appliance-maintenance',
    title: 'How to Reduce Your KPLC Bill with Simple Appliance Habits',
    excerpt: 'Practical appliance maintenance and everyday habits that can help Kenyan households manage electricity use without replacing every appliance.',
    metaDescription: 'Cut your KPLC bill with simple appliance maintenance and habits. Practical tips for fridges, washing machines, cookers, water heaters and more.',
    keywords: ['reduce electricity bill Kenya appliances', 'lower KPLC bill', 'energy saving appliance maintenance Kenya', 'fridge electricity consumption'],
    image: '/image11.jpeg',
    imageAlt: 'Cooker inspected during appliance maintenance',
    category: 'Energy Efficiency',
    author: 'Applicare Team',
    date: '2026-12-09',
    readTime: '6 min read',
    content: `
      <p class="lead">Electricity use depends on household size, appliance type, tariffs and daily habits, so no single tip can promise a particular saving. But regular maintenance and sensible settings can help appliances run as intended and may reduce avoidable energy use.</p>

      <h2>Refrigerators and freezers</h2>
      <p>A fridge runs throughout the day, so airflow and door sealing matter.</p>
      <ul>
        <li>Clean accessible condenser coils as directed in the manual; unplug the appliance first.</li>
        <li>Check that the door gasket is clean and seals evenly.</li>
        <li>Use the manufacturer’s recommended settings. A common starting point is about 3-5°C for the fridge and -18°C for the freezer.</li>
        <li>Let hot food cool before storing it, while following food-safety advice.</li>
        <li>Keep food organized without blocking air vents, and defrost manual-defrost freezers when ice builds up.</li>
      </ul>

      <h2>Washing machines and dryers</h2>
      <ul>
        <li>Run loads that fit the manufacturer’s capacity guidance instead of repeatedly washing very small loads.</li>
        <li>Use a lower-temperature cycle when suitable for the fabric and detergent.</li>
        <li>Use the recommended detergent quantity and clean the drain filter as directed.</li>
        <li>When practical, line-dry clothes rather than using a powered dryer.</li>
      </ul>

      <h2>Cookers, ovens and microwaves</h2>
      <ul>
        <li>Match the pot size to the hotplate and use a lid when it is safe to do so.</li>
        <li>Avoid opening the oven door repeatedly while food is cooking.</li>
        <li>Use a microwave for suitable small portions instead of heating a large oven.</li>
        <li>Have damaged oven seals or faulty controls checked rather than attempting an electrical repair.</li>
      </ul>

      <h2>Water heaters and showers</h2>
      <p>Water heating can be a significant household electricity load. Fix dripping hot taps, insulate accessible hot-water pipes where appropriate and use a timer or switch-off schedule only if the manufacturer recommends it. A faulty thermostat can be unsafe as well as inefficient; have it checked by a qualified technician. Consider solar water heating only after comparing installation costs, household needs and expected use.</p>

      <h2>Air conditioners and fans</h2>
      <ul>
        <li>Clean or replace filters according to the manual, especially during periods of frequent use.</li>
        <li>Keep doors and windows closed while cooling a room.</li>
        <li>Arrange periodic servicing so airflow and controls can be checked.</li>
        <li>Use a moderate setting that remains comfortable rather than setting the unit colder than needed.</li>
      </ul>

      <h2>Small habits that add up</h2>
      <ul>
        <li>Switch off lights and devices when they are not being used.</li>
        <li>Use LED bulbs where suitable and batch ironing when practical.</li>
        <li>Use a correctly rated surge protector where recommended to help protect electronics from voltage fluctuations.</li>
      </ul>

      <h2>Why maintenance is worth considering</h2>
      <p>Dusty coils, blocked filters, leaking door seals and repeated cycles can make appliances work harder. Regular checks can identify wear earlier and help you decide whether a repair is worthwhile. The exact effect on your bill depends on the appliance and household, so treat savings estimates cautiously.</p>

      <h2>Book an appliance maintenance assessment</h2>
      <p>Applicare provides repair and maintenance services for homes and businesses in Nairobi, Nakuru, Eldoret and nearby areas. Ask about an inspection for the appliances you rely on most. <a href="/services/maintenance">Explore appliance maintenance</a> or call/WhatsApp 0704 118 177.</p>
    `,
  },
  {
    id: 12,
    slug: 'solar-installation-in-kenya-2026',
    title: 'Solar Installation in Kenya (2026): Costs, System Sizes and How to Choose a Licensed Installer',
    metaTitle: 'Solar Installation in Kenya 2026: Costs & System Sizes | Applicare',
    excerpt: 'A practical guide to solar system costs in Kenya in 2026, system sizing, battery options and choosing an EPRA-licensed installer.',
    metaDescription: 'Discover solar installation costs in Kenya in 2026, system sizes, battery options and how to choose an EPRA-licensed solar installer.',
    keywords: ['solar installation Kenya 2026', 'solar system cost Kenya', 'EPRA-licensed solar installer', 'solar system sizing Kenya'],
    image: '/bifacial-solar-modules-explained.jpg',
    imageAlt: 'Bifacial solar modules illuminated by sunlight',
    category: 'Solar Energy',
    author: 'Applicare Team',
    date: '2026-12',
    dateLabel: 'December 2026',
    readTime: '9 min read',
    content: `
      <p class="lead">Blackouts that spoil food, bills that keep climbing, and a roof that gets hours of free sunshine every day. It is easy to see why so many Kenyan homes, shops, schools and farms are asking the same question: is solar worth it, and how do I install it properly?</p>
      <p>This guide gives you straight answers. You will learn how much a <a href="/services/solar">solar system in Kenya in 2026</a> costs, what size you actually need, the difference between grid-tied, hybrid and off-grid systems, how to spot a bad installer, and what to ask before you pay anyone.</p>

      <nav aria-label="Table of contents" class="not-prose my-8 rounded-xl border border-blue-100 bg-blue-50 p-5 sm:p-7">
        <h2 class="mb-4 text-xl font-bold text-gray-800">In this article</h2>
        <ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
          <li><a href="#quick-answer">The quick answer</a></li>
          <li><a href="#is-solar-worth-it">Is solar worth it in Kenya?</a></li>
          <li><a href="#types-of-solar-systems">Types of solar systems</a></li>
          <li><a href="#size-a-solar-system">How to size a solar system</a></li>
          <li><a href="#typical-appliance-loads">Typical appliance loads</a></li>
          <li><a href="#solar-cost-kenya-2026">How much does solar cost?</a></li>
          <li><a href="#solar-payback">How long until it pays back?</a></li>
          <li><a href="#solar-system-components">What is in a solar system?</a></li>
          <li><a href="#choose-solar-installer">How to choose a solar installer</a></li>
          <li><a href="#installation-process">What happens during installation</a></li>
          <li><a href="#solar-maintenance">Maintenance</a></li>
          <li><a href="#solar-mistakes">Common solar mistakes to avoid</a></li>
          <li><a href="#solar-faqs">Frequently asked questions</a></li>
          <li><a href="#solar-quote">Get a solar quote from Applicare</a></li>
        </ul>
      </nav>

      <h2 id="quick-answer">The quick answer</h2>
      <aside class="not-prose my-6 rounded-xl border-l-4 border-orange-500 bg-orange-50 p-5 text-gray-700">
        <ul class="m-0 space-y-3 pl-5">
          <li><strong>Cost:</strong> a small backup system starts around KSh 120,000. A 3 kW hybrid home system and a 5 kW hybrid with lithium battery cost several hundred thousand shillings each. Larger business systems run into the millions. Exact prices depend on your site survey (see the cost table below).</li>
          <li><strong>Size:</strong> most Kenyan homes need between 1 kW and 5 kW, depending on how much electricity they use.</li>
          <li><strong>Time:</strong> a typical home installation takes one to three days on site.</li>
          <li><strong>Licence:</strong> solar PV work in Kenya must be done by technicians and contractors licensed by EPRA, the energy regulator. Always ask to see the licence numbers.</li>
          <li><strong>Best first step:</strong> send your KPLC bill to an installer and ask for a site survey and a <a href="/services/solar">written, itemised quote</a>.</li>
        </ul>
      </aside>

      <h2 id="is-solar-worth-it">Is solar worth it in Kenya?</h2>
      <p>For most homes and businesses, yes, but only if the system is sized and installed properly. Kenya gets strong sunshine through most of the year, so well-installed panels produce reliably. Solar pays off in three ways:</p>
      <ol>
        <li><strong>Lower KPLC bills.</strong> Every unit your panels produce is a unit you don&apos;t buy.</li>
        <li><strong>Backup during outages.</strong> A hybrid system with batteries keeps your fridge, lights, Wi-Fi and TV running when the grid goes down.</li>
        <li><strong>Protection from rising costs.</strong> Once installed, your sunshine is free for the life of the panels.</li>
      </ol>
      <p>Solar is not a good idea when it is badly designed. An undersized system disappoints you. An oversized one wastes your money. A poorly wired one is a fire risk. That is why the installer matters as much as the equipment.</p>

      <h2 id="types-of-solar-systems">Types of solar systems: which one do you need?</h2>
      <div class="not-prose my-6 overflow-x-auto rounded-lg border border-gray-200">
        <table class="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead class="bg-blue-50 text-gray-800">
            <tr><th scope="col" class="px-4 py-3 font-semibold">System type</th><th scope="col" class="px-4 py-3 font-semibold">How it works</th><th scope="col" class="px-4 py-3 font-semibold">Works during a blackout?</th><th scope="col" class="px-4 py-3 font-semibold">Best for</th></tr>
          </thead>
          <tbody class="divide-y divide-gray-200 text-gray-600">
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Grid-tied (no battery)</th><td class="px-4 py-3">Panels feed your home and reduce what you buy from KPLC</td><td class="px-4 py-3">No. It switches off during an outage for safety</td><td class="px-4 py-3">Homes and businesses that mainly want lower bills and have few outages</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Hybrid (with battery)</th><td class="px-4 py-3">Panels, battery and grid work together</td><td class="px-4 py-3">Yes, for the loads you choose</td><td class="px-4 py-3">Most homes and shops in Kenya</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Off-grid</th><td class="px-4 py-3">Fully independent of KPLC, with batteries (and sometimes a generator)</td><td class="px-4 py-3">Yes</td><td class="px-4 py-3">Farms, rural homes and places with no reliable grid</td></tr>
          </tbody>
        </table>
      </div>
      <aside class="not-prose my-6 rounded-xl border-l-4 border-orange-500 bg-orange-50 p-5 text-gray-700"><strong>Tip:</strong> many people are surprised that a plain grid-tied system goes dark in a blackout. If backup power matters to you, ask for a hybrid system.</aside>

      <h2 id="size-a-solar-system">How to size a solar system (a simple method)</h2>
      <p>Getting the size right is the single most important decision. Here is the method installers use, simplified.</p>
      <p><strong>Step 1: Find your daily energy use.</strong> Look at your KPLC bill for the units (kWh) used in a month, then divide by 30.</p>
      <p><strong>Step 2: Decide how much to cover.</strong> Do you want to cover 50%, 80% or 100% of your usage? Many homes choose around 80%.</p>
      <p><strong>Step 3: Divide by your real daily solar output.</strong> A rough rule: each kW of panels produces about 3.5 to 4 kWh a day in much of Kenya, after real-world losses from heat, dust, cables and the inverter.</p>
      <h3>Worked example</h3>
      <p>A household uses 400 kWh a month.</p>
      <ul>
        <li>Daily use: 400 ÷ 30 ≈ 13 kWh</li>
        <li>To cover all of it: 13 ÷ 3.75 ≈ 3.5 kW of panels, so a 3.5 to 4 kW system</li>
        <li>To cover about 80%: roughly 2.8 to 3 kW</li>
      </ul>
      <p>Batteries are a separate decision. They depend on how many hours of backup you want and which appliances must stay on.</p>

      <h2 id="typical-appliance-loads">Typical appliance loads</h2>
      <p>These are typical figures. Check the label on your own appliances.</p>
      <div class="not-prose my-6 overflow-x-auto rounded-lg border border-gray-200">
        <table class="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead class="bg-blue-50 text-gray-800"><tr><th scope="col" class="px-4 py-3 font-semibold">Appliance</th><th scope="col" class="px-4 py-3 font-semibold">Typical power while running</th></tr></thead>
          <tbody class="divide-y divide-gray-200 text-gray-600">
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">LED bulb</th><td class="px-4 py-3">5–15 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Wi-Fi router</th><td class="px-4 py-3">10–20 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">TV</th><td class="px-4 py-3">50–150 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Fridge or freezer</th><td class="px-4 py-3">100–250 W (it cycles on and off)</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Laptop</th><td class="px-4 py-3">40–80 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Washing machine</th><td class="px-4 py-3">400–800 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Water pump</th><td class="px-4 py-3">500–1,000 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Microwave</th><td class="px-4 py-3">1,000–1,500 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Iron</th><td class="px-4 py-3">1,000–1,200 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Electric kettle</th><td class="px-4 py-3">1,500–2,000 W</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Electric cooker or water heater</th><td class="px-4 py-3">2,000 W and above</td></tr>
          </tbody>
        </table>
      </div>
      <p>Heavy heating loads such as electric cookers and water heaters drain batteries quickly. A better answer is usually a solar water heater for hot water and gas for cooking.</p>

      <h2 id="solar-cost-kenya-2026">How much does solar cost in Kenya (2026)?</h2>
      <p>Prices vary between installers because of equipment quality, battery size, roof type and distance from your main board. The figures below are indicative starting points from published 2026 installer price guides, and your own quote may be higher or lower.</p>
      <div class="not-prose my-6 overflow-x-auto rounded-lg border border-gray-200">
        <table class="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead class="bg-blue-50 text-gray-800"><tr><th scope="col" class="px-4 py-3 font-semibold">System</th><th scope="col" class="px-4 py-3 font-semibold">Typical fully installed price (from)</th><th scope="col" class="px-4 py-3 font-semibold">What it usually runs</th></tr></thead>
          <tbody class="divide-y divide-gray-200 text-gray-600">
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">1 kW backup</th><td class="px-4 py-3">about KSh 120,000</td><td class="px-4 py-3">Lights, TV, router, phone charging</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">3 kW hybrid with battery</th><td class="px-4 py-3">about KSh 350,000</td><td class="px-4 py-3">Lights, TV, fridge, small appliances</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">5 kW hybrid with lithium battery</th><td class="px-4 py-3">about KSh 650,000</td><td class="px-4 py-3">Fridge, pump, TV, light cooking, larger homes</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">10 kW hybrid</th><td class="px-4 py-3">about KSh 1,200,000</td><td class="px-4 py-3">Large homes, shops, small businesses</td></tr>
            <tr><th scope="row" class="px-4 py-3 font-medium text-gray-800">Grid-tied without battery</th><td class="px-4 py-3">roughly KSh 80,000–100,000 per kW</td><td class="px-4 py-3">Lowering bills when the grid is stable</td></tr>
          </tbody>
        </table>
      </div>

      <h3>What changes the price</h3>
      <ul>
        <li><strong>Battery type and size.</strong> The battery is often the largest single cost. Lithium (LiFePO4) costs more upfront but usually lasts far longer than lead-acid.</li>
        <li><strong>Inverter quality.</strong> A good hybrid inverter protects your appliances and handles surges.</li>
        <li><strong>Panel quality.</strong> Well-known manufacturers&apos; panels come with proper performance warranties, usually around 25 years.</li>
        <li><strong>Roof and cabling.</strong> Tiled, iron-sheet and flat roofs need different mounting, and long cable runs add cost.</li>
        <li><strong>Protection and earthing.</strong> Surge protection, breakers and proper earthing are not optional extras.</li>
      </ul>

      <h2 id="solar-payback">How long until it pays back?</h2>
      <p>Simple formula: system cost ÷ yearly savings.</p>
      <p>Illustration only: a home with a KSh 10,000 monthly bill whose system covers 80% saves about KSh 8,000 a month, or KSh 96,000 a year. At that rate, a grid-tied system costing about KSh 270,000 pays back in under three years, and a hybrid system costing about KSh 350,000 in a little over three and a half years. Real results vary with your daytime usage, electricity prices and battery replacement costs, so ask your installer to show the calculation using your bill.</p>

      <h2 id="solar-system-components">What is in a solar system?</h2>
      <ol>
        <li>Solar panels turn sunlight into DC electricity.</li>
        <li>Inverter converts DC to the AC your appliances use. A hybrid inverter also manages the battery and the grid.</li>
        <li>Battery stores energy for the evening and for blackouts.</li>
        <li>Mounting structure and cabling hold the panels securely and carry the current safely.</li>
        <li>Protection: breakers, DC isolators, surge protection and earthing keep the system safe.</li>
      </ol>
      <p>Brands you will commonly find on the Kenyan market include Victron, Deye, Growatt, Jinko and others. A good installer will explain why they chose a specific model for your needs, not just quote a price.</p>

      <h2 id="choose-solar-installer">How to choose a solar installer in Kenya</h2>
      <p>This is where most people go wrong. Ask every installer these questions.</p>
      <h3>Licensing and people</h3>
      <ul>
        <li>Can I see your EPRA licence numbers, for both the company and the technicians who will do the work?</li>
        <li>Who will be on site, and what is their experience?</li>
      </ul>
      <h3>The quotation</h3>
      <ul>
        <li>Is the quote itemised, with panel brand and wattage, inverter model, battery type and capacity, cabling, protection and labour?</li>
        <li>Does it include a site survey before the final price?</li>
        <li>What is not included (for example, roof repairs, upgrades to your electrical board, or KPLC approvals)?</li>
      </ul>
      <h3>Warranties and aftercare</h3>
      <ul>
        <li>What is the warranty on panels, inverter, battery and workmanship, in writing?</li>
        <li>Who do I call if something fails, and how fast do you respond?</li>
        <li>Do you offer maintenance plans?</li>
      </ul>
      <h3>Proof</h3>
      <ul><li>Can I see photos or visit past installations and speak to a past customer?</li></ul>
      <h3>Red flags</h3>
      <ul>
        <li>No licence numbers, or a refusal to show them.</li>
        <li>A price far lower than every other quote.</li>
        <li>A quote that only says &quot;3kW solar system&quot; with no brands or details.</li>
        <li>Pressure to pay everything in cash with no receipt.</li>
        <li>No site visit before quoting.</li>
        <li>Promises like &quot;your KPLC bill will be zero&quot; without looking at your usage.</li>
      </ul>

      <h2 id="installation-process">What happens during installation</h2>
      <ol>
        <li><strong>Enquiry and bill review.</strong> You share your bill or appliance list.</li>
        <li><strong>Site survey.</strong> A technician checks your roof, shading, wiring and loads.</li>
        <li><strong>Written quotation.</strong> You review equipment, warranties and timelines.</li>
        <li><strong>Installation.</strong> Panels are mounted, cables run, and the inverter and battery are connected. A typical home takes one to three days.</li>
        <li><strong>Testing and commissioning.</strong> The system is tested, labelled and checked for safety.</li>
        <li><strong>Handover.</strong> You are shown how to read the system, what each switch does and what to do if it trips.</li>
        <li><strong>Grid connection, where relevant.</strong> If you want to connect to or export power to the grid, KPLC and regulatory approval is required. Your installer should guide you through it.</li>
      </ol>

      <h2 id="solar-maintenance">Maintenance: keeping your system performing</h2>
      <ul>
        <li>Clean panels when they get dusty. Dirt cuts output, especially near dusty roads or construction sites.</li>
        <li>Check for shading. A new tree or building can quietly reduce output.</li>
        <li>Inspect connections and protection devices at least once a year.</li>
        <li>Watch your battery. Follow the maker&apos;s guidance on depth of discharge and temperature.</li>
        <li>Check monitoring regularly if your inverter has an app, so you notice a drop in output early.</li>
      </ul>

      <h2 id="solar-mistakes">Common solar mistakes to avoid</h2>
      <ol>
        <li>Choosing on price alone. The cheapest quote often leaves out protection, earthing or quality parts.</li>
        <li>Guessing the size. Size from your bill and loads, not from a neighbour&apos;s system.</li>
        <li>Running heavy heating appliances such as kettles and electric cookers on batteries.</li>
        <li>Hiring an unlicensed fundi to save money, then paying twice to fix the work.</li>
        <li>Ignoring shading when choosing where to place panels.</li>
        <li>Skipping surge protection, which puts your fridge and electronics at risk.</li>
        <li>Mixing old and new batteries, which shortens the life of both.</li>
      </ol>

      <h2 id="solar-faqs">Frequently asked questions</h2>
      <h3>How much is a 5 kW solar system in Kenya?</h3>
      <p>A complete 5 kW hybrid system with a lithium battery typically starts from around KSh 650,000 fully installed, according to published 2026 price guides. Your exact price depends on the site survey, the battery size and the brands chosen.</p>
      <h3>Can solar run my fridge during a blackout?</h3>
      <p>Yes, if you have a hybrid system with a battery sized for it. A grid-tied system without a battery will switch off during a blackout.</p>
      <h3>Do solar panels work on cloudy days?</h3>
      <p>Yes, but they produce less. A good design allows for cloudy spells.</p>
      <h3>How long do solar panels last?</h3>
      <p>Quality panels often carry performance warranties of about 25 years. Inverters and batteries have shorter lifespans, so check each warranty.</p>
      <h3>Can I add batteries later?</h3>
      <p>Often yes, if the inverter is hybrid-ready. Ask your installer to design for future expansion.</p>
      <h3>Do I need an EPRA-licensed installer?</h3>
      <p>Yes. Solar PV installation in Kenya must be done by EPRA-licensed technicians and contractors. The licence classes and rules are updated from time to time, so always ask to see current licence numbers.</p>
      <h3>How long does installation take?</h3>
      <p>Most home systems take one to three days. Larger commercial systems take longer.</p>
      <h3>Is solar worth it for a small business?</h3>
      <p>Often yes, especially for shops, salons, cold rooms and offices that use power during the day. Your installer should work out the payback using your actual bills.</p>

      <h2 id="solar-quote">Get a solar quote from Applicare</h2>
      <p>Applicare designs and installs solar systems for homes, businesses and farms, and we also repair and maintain systems that others installed badly.</p>
      <p>Not sure what size you need? Send us your KPLC bill and location on <a href="https://wa.me/254704118177">WhatsApp</a>, and we will tell you the size to expect. Use our free solar calculator for a quick estimate, then request a site survey and a written quote.</p>
      <ul>
        <li>WhatsApp: <a href="https://wa.me/254704118177">0704 118 177</a></li>
        <li>Call: <a href="tel:+254704118177">0704 118 177</a> / <a href="tel:+254716029811">0716 029 811</a></li>
        <li>Request a quote: <a href="/services/solar">Solar installation services</a></li>
      </ul>
      <p>Want to build a career in solar? See our <a href="/training">technician training</a>.</p>
    `,
  },
]

const existingBlogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'appliance-repair-services-kenya-training',
    title: 'Appliance Repair Services in Kenya: Appliance Repair Near Me & Training | Applicare',
    excerpt: 'Looking for professional appliance repair services in Kenya? Discover Applicare\'s fast, reliable repair solutions for washing machines, fridges, cookers, and more. Plus, learn about our hands-on appliance repair training programs.',
    image: '/image5.jpeg',
    category: 'Services',
    author: 'Applicare Team',
    date: '2026-01-29',
    readTime: '8 min read',
    content: `
      <p class="lead">In today's fast-paced homes and businesses, appliances are no longer a luxury — they are a necessity. When a washing machine breaks down, a fridge stops cooling, or a cooker fails, daily life comes to a standstill. That's where Applicare Appliance Repair Services comes in — your trusted solution for appliance repair near me, professional servicing, and hands-on appliance repair training in Kenya.</p>

      <h2>Professional Appliance Repair Services You Can Trust</h2>
      <p>Applicare is a leading provider of appliance repair services in Kenya, offering fast, affordable, and professional solutions for both home and commercial appliances. Our goal is simple: help you repair instead of replace, saving you time and money.</p>

      <h3>We repair all major appliances, including:</h3>
      <ul>
        <li>Washing machines</li>
        <li>Refrigerators & freezers</li>
        <li>Cookers & ovens</li>
        <li>Microwaves</li>
        <li>Dishwashers</li>
        <li>Commercial kitchen equipment</li>
      </ul>
      <p>Whether it's a minor fault or a major breakdown, our trained technicians diagnose the issue accurately and fix it using quality parts.</p>

      <h2>Appliance Repair Near Me – Fast Response, Anywhere You Are</h2>
      <p>Searching for appliance repair near me? Applicare is built for convenience and speed. We understand how urgent appliance breakdowns can be, which is why we offer quick response times and reliable customer support.</p>

      <h3>Why customers choose Applicare:</h3>
      <ul>
        <li>Fast same-day or next-day service</li>
        <li>Experienced and certified technicians</li>
        <li>Transparent pricing with no hidden costs</li>
        <li>Repairs done at home or on-site for businesses</li>
      </ul>
      <p>No matter where you are, Applicare brings professional appliance repair near you.</p>

      <h2>Washing Machine, Fridge & Cooker Repair Experts</h2>
      <p>Some appliances fail more often than others due to daily use. At Applicare, we specialize in the most common household breakdowns:</p>

      <h3>Washing Machine Repair Services</h3>
      <p>From machines that won't spin, drain, or power on, our washing machine repair services restore performance and extend appliance life.</p>

      <h3>Refrigerator & Freezer Repair</h3>
      <p>If your fridge is not cooling, leaking water, or making unusual noise, our fridge repair experts fix the problem before food spoilage occurs.</p>

      <h3>Cooker, Oven & Microwave Repair</h3>
      <p>Gas and electric cookers, ovens, and microwaves require expert handling. Applicare ensures safe and professional cooker repairs for homes and businesses.</p>

      <h2>Commercial Appliance Repair Services</h2>
      <p>Businesses depend heavily on functional equipment. Applicare provides commercial appliance repair services for restaurants, hotels, offices, and institutions.</p>

      <h3>We help businesses:</h3>
      <ul>
        <li>Reduce downtime</li>
        <li>Lower maintenance costs</li>
        <li>Maintain safety and efficiency</li>
        <li>Extend appliance lifespan</li>
      </ul>
      <p>Our technicians understand the urgency of commercial repairs and prioritize fast turnaround times.</p>

      <h2>Appliance Repair Training – Learn a Skill That Pays</h2>
      <p>Beyond repairs, Applicare is committed to empowering the next generation of technicians through appliance repair training.</p>

      <h3>Our training programs cover:</h3>
      <ul>
        <li>Washing machine repair training</li>
        <li>Fridge and freezer repair training</li>
        <li>Cooker and microwave repair</li>
        <li>Appliance diagnostics and safety</li>
        <li>Hands-on practical experience</li>
      </ul>
      <p>Whether you are a beginner, a technician upgrading skills, or someone looking for a profitable technical trade, our appliance repair training in Kenya equips you with real-world skills.</p>

      <h2>Why Choose Applicare Appliance Repair Services?</h2>
      <ul>
        <li>✔ Trusted appliance repair experts</li>
        <li>✔ Fast and reliable service</li>
        <li>✔ Affordable and transparent pricing</li>
        <li>✔ Home & commercial solutions</li>
        <li>✔ Appliance repair training available</li>
      </ul>
      <p>At Applicare, we don't just fix appliances — we restore comfort, productivity, and peace of mind.</p>

      <h2>Book Appliance Repair Services Today</h2>
      <p>If you're searching for appliance repair near me, need urgent repairs, or want to enroll in appliance repair training, Applicare is ready to help.</p>
      <p><strong>Call or WhatsApp Applicare today for fast, professional appliance repair services you can trust.</strong></p>
      <p>We serve homes, businesses, and institutions with quality workmanship and dependable support.</p>
      <p class="text-lg font-semibold mt-6">Applicare – Repair Don't Replace.</p>
    `,
  },
  {
    id: 2,
    slug: 'appliance-consultancy-services-kenya',
    title: 'Appliance Consultancy Services in Kenya | Professional Appliance Consultants – Applicare',
    excerpt: 'Make smart appliance decisions with expert guidance. Applicare offers professional appliance consultancy services for homes and businesses in Kenya — helping you choose, install, and maintain appliances efficiently.',
    image: '/image6.jpeg',
    category: 'Consultancy',
    author: 'Applicare Team',
    date: '2026-01-28',
    readTime: '7 min read',
    content: `
      <p class="lead">Choosing the right appliances for your home or business can be confusing, expensive, and risky if done incorrectly. From energy consumption to capacity, brand reliability, and long-term maintenance costs, one wrong decision can cost you thousands. Applicare Appliance Consultancy Services exist to help you make the right appliance decisions from the start.</p>

      <p>If you're searching for appliance consultancy services, appliance consultants near me, or expert advice before buying or installing appliances, Applicare is your trusted partner in Kenya.</p>

      <h2>What Are Appliance Consultancy Services?</h2>
      <p>Appliance consultancy services involve professional guidance on selecting, installing, maintaining, and managing appliances for homes, businesses, and institutions. At Applicare, we help clients avoid costly mistakes by offering expert, experience-based recommendations tailored to real needs.</p>

      <h3>Our appliance consultancy focuses on:</h3>
      <ul>
        <li>Appliance selection & sizing</li>
        <li>Energy efficiency & power requirements</li>
        <li>Brand and model recommendations</li>
        <li>Installation planning</li>
        <li>Maintenance planning & cost control</li>
      </ul>

      <h2>Professional Appliance Consultants You Can Trust</h2>
      <p>Applicare provides professional appliance consultants in Kenya with hands-on repair and installation experience. Unlike sales-driven advice, our consultancy is independent, practical, and technical.</p>

      <h3>We assess:</h3>
      <ul>
        <li>Your space and usage needs</li>
        <li>Electrical and gas safety requirements</li>
        <li>Appliance durability and spare parts availability</li>
        <li>Long-term maintenance and repair costs</li>
      </ul>
      <p>This ensures you invest in appliances that perform reliably and last longer.</p>

      <h2>Appliance Consultancy for Homes</h2>
      <p>Buying home appliances without expert guidance often leads to overspending or underperformance. Our home appliance consultancy services help homeowners choose appliances that match lifestyle, budget, and space.</p>

      <h3>We offer guidance on:</h3>
      <ul>
        <li>Washing machines & dryers</li>
        <li>Refrigerators & freezers</li>
        <li>Cookers, ovens & microwaves</li>
        <li>Dishwashers</li>
        <li>Energy-saving appliance options</li>
      </ul>
      <p>With Applicare, you get appliances that work efficiently without unnecessary repair costs.</p>

      <h2>Commercial Appliance Consultancy Services</h2>
      <p>Businesses require appliances that can handle heavy usage while maintaining efficiency and safety. Applicare provides commercial appliance consultancy services for:</p>
      <ul>
        <li>Restaurants & hotels</li>
        <li>Hospitals & institutions</li>
        <li>Offices & apartments</li>
        <li>Schools & hostels</li>
      </ul>

      <h3>We help businesses:</h3>
      <ul>
        <li>Choose commercial-grade appliances</li>
        <li>Reduce energy and operational costs</li>
        <li>Plan installations correctly</li>
        <li>Avoid frequent breakdowns</li>
        <li>Comply with safety standards</li>
      </ul>

      <h2>Appliance Installation & System Planning</h2>
      <p>Poor installation is one of the biggest causes of appliance failure. As part of our appliance consultancy services, Applicare advises on:</p>
      <ul>
        <li>Proper installation requirements</li>
        <li>Electrical load planning</li>
        <li>Gas line and ventilation planning</li>
        <li>Water inlet and drainage systems</li>
        <li>Appliance positioning for safety and performance</li>
      </ul>
      <p>This proactive approach prevents early breakdowns and extends appliance lifespan.</p>

      <h2>Appliance Maintenance & Lifecycle Consultancy</h2>
      <p>Applicare doesn't stop at installation. We offer appliance maintenance consultancy to help clients plan preventive servicing and reduce emergency repair costs.</p>

      <h3>Our maintenance consultancy includes:</h3>
      <ul>
        <li>Appliance servicing schedules</li>
        <li>Early fault detection advice</li>
        <li>Spare parts planning</li>
        <li>Cost-effective repair vs replacement analysis</li>
      </ul>

      <h2>Why Choose Applicare Appliance Consultancy Services?</h2>
      <ul>
        <li>✔ Experienced appliance consultants</li>
        <li>✔ Independent, non-sales advice</li>
        <li>✔ Home & commercial consultancy</li>
        <li>✔ Cost-saving recommendations</li>
        <li>✔ Backed by real repair experience</li>
      </ul>
      <p>Applicare combines consultancy, installation, repair, maintenance, and training — giving you a complete appliance support ecosystem.</p>

      <h2>Book Appliance Consultancy Services Today</h2>
      <p>Looking for appliance consultancy services in Kenya or appliance consultants near me? Applicare is ready to guide you.</p>
      <p><strong>Call or WhatsApp Applicare today for expert appliance consultancy and professional advice you can trust.</strong></p>
      <p class="text-lg font-semibold mt-6">Applicare – Smart Decisions. Reliable Appliances.</p>
    `,
  },
  {
    id: 3,
    slug: 'top-10-washing-machines-kenya-2026',
    title: 'Top 10 Washing Machines in Kenya — Best Picks for 2026',
    excerpt: 'Buying a washing machine in Kenya means balancing price, performance, durability, versatility, and after-sales support. Here are the top 10 models for Kenyan households.',
    image: '/image5.jpeg',
    category: 'Buying Guides',
    author: 'Applicare Team',
    date: '2026-01-20',
    readTime: '10 min read',
    content: `
      <p class="lead">Buying a washing machine in Kenya means balancing price, performance, durability, versatility, and after-sales support. Kenyan households and buyers tend to choose models that are energy efficient, reliable in fluctuating power conditions, easy to service, and have good washing performance.</p>
      
      <p>Below is a curated list of the top 10 washing machine models that are popular in Kenya — spanning front-load, top-load, fully-automatic, and semi-automatic options.</p>

      <h2>1. LG 8.0 kg Front Load Washing Machine</h2>
      <p><strong>Why it's great:</strong> LG is one of Kenya's most trusted washing machine brands — known for durability, inverter technology, and water-efficient performance. This 8 kg front-loader is ideal for small to medium households, offering features like TurboWash, Smart Diagnosis, and steam wash options for deeper cleaning.</p>
      <ul>
        <li>✔ Advanced cleaning tech</li>
        <li>✔ Smart features with app diagnostics</li>
        <li>✔ Energy and water efficient</li>
      </ul>
      <p><strong>Suitable for:</strong> Families, sharers, and busy homes</p>

      <h2>2. Samsung 8 kg Front Load with Digital Inverter</h2>
      <p>Samsung washing machines are among the best selling models in Kenya due to their robustness and smart wash features. Many units include EcoBubble technology for better detergent penetration and strong cleaning performance.</p>
      <ul>
        <li>✔ Digital inverter motor</li>
        <li>✔ Multiple wash programs</li>
        <li>✔ Stylish design</li>
      </ul>
      <p><strong>Suitable for:</strong> Tech-savvy buyers and modern households</p>

      <h2>3. Hisense 7.5 kg Top Load Washing Machine</h2>
      <p>If you want great value with solid performance, this Hisense top load washer is a common choice among Kenyan buyers. It offers energy-efficient wash cycles, balanced drum systems, and user-friendly controls.</p>
      <ul>
        <li>✔ Affordable and efficient</li>
        <li>✔ Good water use design</li>
        <li>✔ Strong wash performance</li>
      </ul>
      <p><strong>Suitable for:</strong> Mid-range budgets and standard laundry needs</p>

      <h2>4. Whirlpool 7 kg Top Load Washer</h2>
      <p>A long-standing favorite in Kenya, Whirlpool combines 6th Sense technology for smart wash adjustments with reliable performance. The 7 kg top loader is versatile and ideal for everyday laundry.</p>
      <ul>
        <li>✔ Smart wash tech</li>
        <li>✔ Good stain removal</li>
        <li>✔ Great energy balance</li>
      </ul>
      <p><strong>Suitable for:</strong> Regular family use</p>

      <h2>5. Beko Front Load Washing Machine</h2>
      <p>Beko's front load washers are popular for gentle wash actions, AquaTech technology, and quiet operation — making them a good choice for busy households that value efficiency and fabric care.</p>
      <ul>
        <li>✔ Energy-efficient cycles</li>
        <li>✔ Gentle on clothes</li>
        <li>✔ Good medium-sized capacity</li>
      </ul>
      <p><strong>Suitable for:</strong> Families who wash delicate fabrics</p>

      <h2>6. Von Hotpoint Front Load 10 kg Washer</h2>
      <p>Von has grown in popularity in Kenya thanks to its value-for-money machines with strong wash action and simple interfaces. This 10 kg model gives larger capacity without overly high costs.</p>
      <ul>
        <li>✔ Larger capacity</li>
        <li>✔ Budget-friendly</li>
        <li>✔ Bubble Wash tech</li>
      </ul>
      <p><strong>Suitable for:</strong> Larger families and frequent laundry use</p>

      <h2>7. Haier Thermocool 7.5 kg Top Load Washer</h2>
      <p>Haier is a well-liked brand in Kenya for budget-friendly machines with reliable performance and versatile wash programs. Its 7.5 kg top load model balances features and affordability.</p>
      <ul>
        <li>✔ Multi-function wash</li>
        <li>✔ Affordable pricing</li>
        <li>✔ Easy to maintain</li>
      </ul>
      <p><strong>Suitable for:</strong> First-time buyers or cost-conscious shoppers</p>

      <h2>8. Skyworth Compact Front Load Washing Machine</h2>
      <p>Skyworth machines are common among Kenyan buyers who want a good performing compact washer with easy operation. They're especially good for apartments or smaller laundry spaces.</p>
      <ul>
        <li>✔ Space-saving design</li>
        <li>✔ Easy controls</li>
        <li>✔ Good wash efficiency</li>
      </ul>
      <p><strong>Suitable for:</strong> Smaller homes and apartments</p>

      <h2>9. TCL 8 kg Front Load Washer</h2>
      <p>TCL is an emerging brand in Kenya that offers modern features with inverter motors, steam wash, and delay start functions — all at a competitive price point.</p>
      <ul>
        <li>✔ Inverter motor</li>
        <li>✔ Steam wash option</li>
        <li>✔ Driver protection</li>
      </ul>
      <p><strong>Suitable for:</strong> Tech-minded buyers and medium households</p>

      <h2>10. Midea 8 kg Semi-Automatic Twin Tub Washer</h2>
      <p>For buyers on a tighter budget or those who favor traditional designs, the Midea twin-tub wash option is a strong contender. It's simple, reliable, and easier to repair locally, which appeals to many Kenyan homes.</p>
      <ul>
        <li>✔ Affordable</li>
        <li>✔ High spin speeds</li>
        <li>✔ Low running costs</li>
      </ul>
      <p><strong>Suitable for:</strong> Small households or secondary use</p>

      <h2>How to Choose the Best Washing Machine in Kenya</h2>
      <p>When choosing your washing machine, consider these factors:</p>

      <h3>Capacity</h3>
      <ul>
        <li><strong>Small household:</strong> 6–8 kg</li>
        <li><strong>Medium household:</strong> 8–10 kg</li>
        <li><strong>Large or shared family:</strong> 10 kg+</li>
      </ul>

      <h3>Type</h3>
      <ul>
        <li><strong>Front load:</strong> More water and energy efficient, gentler on clothes</li>
        <li><strong>Top load:</strong> Easier to use, often better for low-pressure water</li>
        <li><strong>Semi-automatic:</strong> Budget-friendly and easier to repair</li>
      </ul>

      <h3>Features to Look For</h3>
      <ul>
        <li>Inverter motor (saves electricity)</li>
        <li>Multiple wash programs</li>
        <li>Delay start and quick wash</li>
        <li>Hygiene and steam options</li>
      </ul>

      <h3>🛠 Service & Parts</h3>
      <p>Choose brands with good local spare parts and service centers, especially in Nairobi, Mombasa, Kisumu, and other major cities.</p>

      <h2>Popular Places to Buy in Kenya</h2>
      <p>You can find most of these models at major Kenyan retailers and online marketplaces such as:</p>
      <ul>
        <li>Jumia Kenya</li>
        <li>Kilimall</li>
        <li>Local electronics stores (e.g., Naivas, Carrefour)</li>
        <li>Dedicated appliance shops in Nairobi and other cities</li>
      </ul>

      <h2>Final Thoughts</h2>
      <p>From premium smart-feature front loaders like LG and Samsung, to budget-friendly options like Haier and Hisense, Kenya's washing machine market offers a wide range of reliable choices. Whether you're upgrading or buying your first machine, this list highlights models with good performance, strong after-sales support, and real-world reliability in Kenyan households.</p>
      
      <p><strong>Need help installing or servicing your washing machine?</strong> Contact Applicare today for professional installation, maintenance, and repair services across Nairobi, Nakuru, and surrounding regions!</p>
    `,
  },
  {
    id: 5,
    slug: 'factors-to-consider-buying-home-appliances-kenya',
    title: 'Factors to Consider When Buying Home Appliances in Kenya',
    excerpt: 'Buying home appliances is a long-term investment. Learn what factors like power reliability, water quality, and spare-part availability mean for your purchase decision.',
    image: '/image6.jpeg',
    category: 'Buying Guides',
    author: 'Applicare Team',
    date: '2026-01-18',
    readTime: '12 min read',
    content: `
      <p class="lead">Buying home appliances is a long-term investment. In Kenya, factors such as power reliability, water quality, household size, spare-part availability, and local support greatly affect how well appliances perform and how long they last.</p>
      
      <p>As professional appliance repair technicians in Kenya, we see many appliances fail early—not because they are bad brands, but because they were not suitable for local conditions. This guide will help you choose appliances that offer real value and reliability.</p>

      <h2>1. Power Stability & Energy Efficiency</h2>
      <p>Electricity fluctuations are common in many parts of Kenya and can damage appliances.</p>
      <h3>What to look for:</h3>
      <ul>
        <li>Inverter or energy-efficient technology</li>
        <li>Low power consumption ratings</li>
        <li>Compatibility with surge protectors</li>
      </ul>
      <h3>Energy-efficient appliances:</h3>
      <ul>
        <li>Reduce electricity bills</li>
        <li>Handle voltage fluctuations better</li>
        <li>Experience fewer electrical failures</li>
      </ul>

      <h2>2. Availability of Spare Parts in Kenya</h2>
      <p>One of the most overlooked factors when buying appliances.</p>
      <h3>Always check:</h3>
      <ul>
        <li>Are spare parts available locally?</li>
        <li>Is the brand supported in Kenya?</li>
        <li>Are repairs affordable?</li>
      </ul>
      <p>Brands with limited spare parts often lead to long downtimes and high repair costs.</p>

      <h2>3. Water Quality & Pressure Considerations</h2>
      <p>Many Kenyan homes use borehole or coastal water, which may be salty or hard.</p>
      <h3>Important features:</h3>
      <ul>
        <li>Corrosion-resistant components</li>
        <li>Stainless steel drums or interiors</li>
        <li>Filters and strainers</li>
      </ul>
      <p>Poor water quality is a major cause of appliance damage, especially for:</p>
      <ul>
        <li>Washing machines</li>
        <li>Dishwashers</li>
        <li>Water heaters</li>
      </ul>

      <h2>4. Size, Capacity & Household Needs</h2>
      <p>Choose appliances based on your actual usage.</p>
      <table class="w-full border-collapse my-4">
        <thead>
          <tr class="bg-gray-100">
            <th class="border p-2 text-left">Household Size</th>
            <th class="border p-2 text-left">Appliance Recommendation</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="border p-2">1–2 people</td><td class="border p-2">Compact appliances</td></tr>
          <tr><td class="border p-2">3–4 people</td><td class="border p-2">Medium-capacity models</td></tr>
          <tr><td class="border p-2">Large families</td><td class="border p-2">High-capacity appliances</td></tr>
        </tbody>
      </table>
      <p>Oversized appliances waste power, while undersized ones wear out faster.</p>

      <h2>5. Ease of Repair & Maintenance</h2>
      <p>From a technician's perspective, simpler appliances often last longer.</p>
      <h3>Prefer appliances with:</h3>
      <ul>
        <li>Mechanical or semi-digital controls</li>
        <li>Easily accessible components</li>
        <li>Clear maintenance instructions</li>
      </ul>
      <h3>Avoid overly complex models with:</h3>
      <ul>
        <li>Fully touch-screen panels</li>
        <li>Rare proprietary parts</li>
        <li>Heavy reliance on electronics</li>
      </ul>

      <h2>6. Brand Reliability & Local Support</h2>
      <p>Popular and reliable brands commonly supported in Kenya include:</p>
      <ul>
        <li>LG</li>
        <li>Samsung</li>
        <li>Bosch</li>
        <li>Whirlpool</li>
        <li>Hisense</li>
        <li>Ramtons</li>
        <li>Mika</li>
      </ul>
      <h3>Choose brands with:</h3>
      <ul>
        <li>Service centres in Kenya</li>
        <li>Clear warranty policies</li>
        <li>Proven local performance</li>
      </ul>

      <h2>7. Warranty & After-Sales Service</h2>
      <p>A warranty is only valuable if it is honoured locally.</p>
      <h3>Check:</h3>
      <ul>
        <li>Warranty length</li>
        <li>What is covered (parts vs labour)</li>
        <li>Local service agents</li>
        <li>Response time for repairs</li>
      </ul>

      <h2>8. Installation Requirements & Home Setup</h2>
      <p>Improper installation causes many early failures.</p>
      <h3>Consider:</h3>
      <ul>
        <li>Space availability</li>
        <li>Plumbing and drainage</li>
        <li>Electrical socket positioning</li>
        <li>Ventilation (for refrigerators and ovens)</li>
      </ul>
      <p><strong>Professional installation reduces breakdown risk significantly.</strong></p>

      <h2>9. Total Cost of Ownership (Not Just Purchase Price)</h2>
      <p>Cheap appliances often cost more in the long run.</p>
      <h3>Include:</h3>
      <ul>
        <li>Power and water usage</li>
        <li>Maintenance frequency</li>
        <li>Repair costs</li>
        <li>Expected lifespan</li>
      </ul>
      <p>A slightly higher upfront cost may save thousands over time.</p>

      <h2>10. Safety Features & Build Quality</h2>
      <p>Safety is critical, especially for families.</p>
      <h3>Look for:</h3>
      <ul>
        <li>Child locks</li>
        <li>Thermal protection</li>
        <li>Overload protection</li>
        <li>Proper earthing requirements</li>
      </ul>
      <p>Solid build quality improves durability in Kenyan conditions.</p>

      <h2>11. Residential vs Commercial Use</h2>
      <p>Do not use residential appliances for heavy commercial work.</p>
      <p>Commercial settings (salons, Airbnb, restaurants, offices) require:</p>
      <ul>
        <li>Higher-duty appliances</li>
        <li>Shorter service intervals</li>
        <li>Stronger components</li>
      </ul>
      <p>Using the wrong appliance type leads to frequent breakdowns.</p>

      <h2>Common Mistakes Kenyan Buyers Make</h2>
      <ul>
        <li>Choosing price over durability</li>
        <li>Ignoring water and power conditions</li>
        <li>Buying unsupported brands</li>
        <li>Skipping professional installation</li>
        <li>Overloading appliances</li>
      </ul>

      <h2>When to Consult an Appliance Professional</h2>
      <p>Before or after purchase, professional advice can:</p>
      <ul>
        <li>Prevent wrong purchases</li>
        <li>Improve appliance lifespan</li>
        <li>Reduce repair costs</li>
        <li>Ensure proper setup</li>
      </ul>

      <h2>Need Help Choosing, Installing, or Repairing Home Appliances in Kenya?</h2>
      <p>If you need expert guidance, installation, or repair services, our professional appliance technicians in Kenya are ready to help.</p>
      <ul>
        <li>✔ Home & commercial appliance repair</li>
        <li>✔ Genuine spare parts</li>
        <li>✔ Fast response across Kenya</li>
        <li>✔ Honest, expert advice</li>
      </ul>
    `,
  },
  {
    id: 6,
    slug: 'why-salty-water-bad-for-washing-machine',
    title: 'Why Salty Water Is Not Good for Your Washing Machine',
    excerpt: 'Salty water can cause serious damage to your washing machine over time. Learn how salt affects your appliance and what you can do about it.',
    image: '/image7.jpeg',
    category: 'Maintenance Tips',
    author: 'Applicare Team',
    date: '2026-01-15',
    readTime: '8 min read',
    content: `
      <p class="lead">Salty water can cause serious damage to your washing machine over time. In parts of Kenya—especially coastal areas like Mombasa, Diani, Kilifi, and Malindi, or regions with saline borehole water like Nakuru and parts of Nairobi—salt in water is a major but often overlooked cause of washing machine breakdowns.</p>
      
      <p>As appliance repair technicians, we frequently see washing machines fail prematurely due to corrosion and mineral buildup caused by salty water.</p>

      <h2>How Salty Water Damages Your Washing Machine</h2>

      <h3>1. Corrosion of Metal Parts</h3>
      <p>Salt accelerates rust and corrosion on:</p>
      <ul>
        <li>Drum bearings</li>
        <li>Shafts</li>
        <li>Heating elements</li>
        <li>Internal frames</li>
        <li>Screws and fasteners</li>
      </ul>
      <p>Once corrosion begins, parts weaken and eventually fail.</p>

      <h3>2. Damage to Bearings and Seals</h3>
      <p>Salty water:</p>
      <ul>
        <li>Eats away rubber seals</li>
        <li>Allows water to reach bearings</li>
        <li>Causes loud grinding or knocking noises</li>
      </ul>
      <p><strong>Bearing replacement is one of the most expensive washing machine repairs.</strong></p>

      <h3>3. Reduced Heating Element Lifespan</h3>
      <p>For machines with water heaters:</p>
      <ul>
        <li>Salt causes scale buildup</li>
        <li>Heating elements overheat and burn out</li>
        <li>Wash cycles take longer or stop heating altogether</li>
      </ul>

      <h3>4. Electrical and Control Board Problems</h3>
      <p>Moisture combined with salt:</p>
      <ul>
        <li>Causes short circuits</li>
        <li>Corrodes wiring</li>
        <li>Damages control boards and sensors</li>
      </ul>
      <p>This often results in error codes or machines that fail to start.</p>

      <h3>5. Blocked Valves and Hoses</h3>
      <p>Salt crystals and mineral deposits:</p>
      <ul>
        <li>Block water inlet valves</li>
        <li>Reduce water flow</li>
        <li>Cause filling errors</li>
      </ul>
      <p>This leads to poor wash performance and repeated faults.</p>

      <h2>Areas in Kenya Commonly Affected by Salty Water</h2>
      <p>Salinity issues are more common in:</p>
      <ul>
        <li>Mombasa</li>
        <li>Nairobi (some areas)</li>
        <li>Nakuru</li>
        <li>Diani</li>
        <li>Kilifi</li>
        <li>Malindi</li>
        <li>Watamu</li>
        <li>Coastal borehole-dependent homes</li>
        <li>Some arid and semi-arid regions</li>
      </ul>
      <p>Homes using borehole or well water are at higher risk.</p>

      <h2>Signs Salty Water Is Affecting Your Washing Machine</h2>
      <p>Watch out for:</p>
      <ul>
        <li>Rust stains inside the drum</li>
        <li>Frequent bearing noise</li>
        <li>Shortened machine lifespan</li>
        <li>Repeated heating element failures</li>
        <li>Poor washing results despite normal detergent use</li>
      </ul>

      <h2>Repair vs Replacement in Salty Water Areas</h2>
      <h3>Repair is recommended if:</h3>
      <ul>
        <li>Damage is detected early</li>
        <li>Bearings and electronics are still intact</li>
      </ul>
      <h3>Replacement may be better if:</h3>
      <ul>
        <li>Severe corrosion is present</li>
        <li>Multiple major parts have failed</li>
      </ul>
      <p>A professional inspection can help you decide.</p>

      <h2>When to Call a Washing Machine Repair Expert</h2>
      <p>Call a technician if your washer:</p>
      <ul>
        <li>Makes grinding or screeching noises</li>
        <li>Leaks rusty water</li>
        <li>Shows repeated electrical faults</li>
        <li>Fails frequently despite normal use</li>
      </ul>
      <p><strong>Early intervention saves money.</strong></p>

      <h2>Washing Machine Repair in Coastal Kenya</h2>
      <p>If you live in a salty-water area and your washing machine is giving you trouble, our experienced appliance repair technicians in Kenya can help.</p>
      <ul>
        <li>✔ Washing machine repair & maintenance</li>
        <li>✔ Coastal and inland service coverage</li>
        <li>✔ Genuine spare parts</li>
        <li>✔ Honest advice and fair pricing</li>
      </ul>
    `,
  },
  {
    id: 7,
    slug: 'best-appliance-repair-services-nakuru',
    title: 'Best Appliance Repair Services in Nakuru – Why Applicare Is the Trusted Choice',
    excerpt: 'When appliances break down in Nakuru, you need fast, reliable, and professional repair services. Learn why Applicare is the trusted choice for homes and businesses.',
    image: '/image8.jpeg',
    category: 'Services',
    author: 'Applicare Team',
    date: '2026-01-14',
    readTime: '7 min read',
    content: `
      <p class="lead">Home and commercial appliances play a critical role in daily life and business operations in Nakuru. When appliances break down, you need fast, reliable, and professional repair services to avoid inconvenience, losses, and additional damage.</p>
      
      <p>If you're looking for the best appliance repair services in Nakuru, <strong>Applicare</strong> stands out as a trusted name for quality workmanship, genuine spare parts, and customer-focused service.</p>

      <h2>Why Professional Appliance Repair Matters in Nakuru</h2>
      <p>Nakuru's growing population, expanding residential estates, hotels, and businesses rely heavily on appliances such as:</p>
      <ul>
        <li>Washing machines</li>
        <li>Refrigerators and freezers</li>
        <li>Cookers and ovens</li>
        <li>Microwaves</li>
        <li>Dishwashers</li>
        <li>Commercial kitchen equipment</li>
      </ul>
      <p>Due to factors like power fluctuations, hard or borehole water, and heavy appliance usage, professional repair is essential to ensure appliances last longer and operate safely.</p>

      <h2>Applicare – Leading Appliance Repair Experts in Nakuru</h2>
      <p>Applicare is a professional appliance repair service provider in Nakuru, known for reliable diagnostics, honest pricing, and long-lasting repairs.</p>

      <h2>What Makes Applicare the Best Appliance Repair Service in Nakuru?</h2>

      <h3>1. Experienced & Skilled Technicians</h3>
      <p>Applicare technicians are trained to handle both home and commercial appliances, across multiple brands and models.</p>

      <h3>2. Wide Range of Appliance Repair Services</h3>
      <p>Applicare repairs:</p>
      <ul>
        <li>Washing machines (front-load & top-load)</li>
        <li>Refrigerators & deep freezers</li>
        <li>Electric and gas cookers</li>
        <li>Microwaves</li>
        <li>Dishwashers</li>
        <li>Commercial kitchen appliances etc</li>
      </ul>
      <p>Whether it's a minor fault or a major breakdown, Applicare delivers dependable solutions.</p>

      <h3>3. Genuine Spare Parts</h3>
      <p>Using original and compatible spare parts:</p>
      <ul>
        <li>Improves appliance performance</li>
        <li>Extends lifespan</li>
        <li>Prevents repeat breakdowns</li>
      </ul>
      <p>This is a key reason customers in Nakuru trust Applicare.</p>

      <h3>4. Fast Response Time in Nakuru</h3>
      <p>Applicare understands that appliance breakdowns are urgent.</p>
      <ul>
        <li>Same-day or next-day service (where possible)</li>
        <li>Prompt diagnostics</li>
        <li>Minimal downtime for homes and businesses</li>
      </ul>

      <h3>5. Honest Pricing & Transparent Quotes</h3>
      <p>No hidden charges.</p>
      <ul>
        <li>Clear diagnosis</li>
        <li>Fair repair costs</li>
        <li>Repair vs replacement advice based on what saves you money</li>
      </ul>

      <h2>Residential & Commercial Appliance Repair in Nakuru</h2>
      <p>Applicare serves:</p>
      <ul>
        <li>Homes & apartments</li>
        <li>Hotels & lodges</li>
        <li>Restaurants & cafés</li>
        <li>Airbnb units</li>
        <li>Offices & institutions</li>
      </ul>
      <p>Commercial clients benefit from preventive maintenance to reduce downtime and operating costs.</p>

      <h2>Why Nakuru Residents Choose Applicare</h2>
      <ul>
        <li>✔ Local Nakuru-based service</li>
        <li>✔ Experienced technicians</li>
        <li>✔ Genuine spare parts</li>
        <li>✔ Reliable turnaround time</li>
        <li>✔ Excellent customer support</li>
      </ul>
      <p>Applicare is built on trust, professionalism, and consistent results.</p>

      <h2>Tips to Avoid Frequent Appliance Breakdowns</h2>
      <ul>
        <li>Use surge protectors</li>
        <li>Avoid overloading appliances</li>
        <li>Do professional installation</li>
        <li>Service appliances regularly</li>
        <li>Address small issues early</li>
        <li>Use appliances according to manufacturer guidelines</li>
      </ul>
      <p>Applicare also offers maintenance advice and servicing plans.</p>

      <h2>Looking for the Best Appliance Repair in Nakuru?</h2>
      <p>If your appliance is faulty or not performing as it should, Applicare is ready to help.</p>

      <h3>Applicare Appliance Repair Services – Nakuru</h3>
      <ul>
        <li>✔ Home & commercial appliance repair</li>
        <li>✔ Fast and reliable service</li>
        <li>✔ Genuine spare parts</li>
        <li>✔ Professional technicians</li>
      </ul>
      <p><strong>Call Applicare today for trusted appliance repair in Nakuru!</strong></p>
      <p><em>Proudly serving Nairobi, Nakuru and surrounding areas.</em></p>
    `,
  },
]

export const blogPosts: BlogPost[] = [...newBlogPosts, ...existingBlogPosts]

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug)
}

export function getRelatedPosts(category: string, excludeId: number | string) {
  return blogPosts
    .filter((p) => p.category === category && p.id !== excludeId)
    .slice(0, 2)
}

export function getAllBlogSlugs() {
  return blogPosts.map((post) => post.slug)
}
