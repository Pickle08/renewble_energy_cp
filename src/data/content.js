// src/data/content.js
import service1 from "../assets/images/services/challenges-renewable.webp";
import service2 from "../assets/images/services/climate-change-mitigation.webp";
import service3 from "../assets/images/services/impacts-renewable-energy.webp";
import service4 from "../assets/images/services/innovative-energy-technologies.webp";
import service5 from "../assets/images/services/renewable-energy-technologies.webp";
import service6 from "../assets/images/services/sustainable-energy-solutions.webp";
import project1 from "../assets/images/projects/project-1.webp";
import project2 from "../assets/images/projects/project-2.webp";
import project3 from "../assets/images/projects/project-3.webp";
import project4 from "../assets/images/projects/project-4.webp";
import gallery1 from "../assets/images/gallery/gallery-1.webp";
import gallery2 from "../assets/images/gallery/gallery-2.webp";
import gallery3 from "../assets/images/gallery/gallery-3.webp";
import gallery4 from "../assets/images/gallery/gallery-4.webp";
import gallery5 from "../assets/images/gallery/gallery-5.webp";
import blog1 from "../assets/images/blog/post-1.webp";
import blog2 from "../assets/images/blog/post-2.webp";
import blog3 from "../assets/images/blog/post-3.webp";

export const services = [
    {
        slug: "challenges-renewable",
        title: "Challenges in Renewable Energy",
        summary:
            "Despite its benefits, the adoption of renewable energy faces challenges such as technological limitations, regulatory barriers, and the need for infrastructure investment.",
        content:
            "Despite its benefits, the adoption of renewable energy faces challenges such as technological limitations, regulatory barriers, and the need for infrastructure investment. Our team works closely with organizations to identify practical pathways through these barriers, from navigating permitting processes to securing financing for large-scale infrastructure upgrades.",
        image: service1,
    },
    {
        slug: "climate-change-mitigation",
        title: "Climate Change Mitigation",
        summary:
            "Mitigating climate change involves implementing strategies to reduce greenhouse gas emissions and enhance carbon sinks, promoting a healthier planet for future generations.",
        content:
            "Mitigating climate change involves implementing strategies to reduce greenhouse gas emissions and enhance carbon sinks, promoting a healthier planet for future generations. We help clients design emissions-reduction roadmaps grounded in measurable targets and industry best practices.",
        image: service2,
    },
    {
        slug: "impacts-renewable-energy",
        title: "Impacts of Renewable Energy",
        summary:
            "The transition to renewable energy has significant impacts on the environment, economy, and society, including reduced greenhouse gas emissions and job creation in green sectors.",
        content:
            "The transition to renewable energy has significant impacts on the environment, economy, and society, including reduced greenhouse gas emissions and job creation in green sectors. We help stakeholders understand and communicate these impacts clearly, from environmental reporting to community engagement.",
        image: service3,
    },
    {
        slug: "innovative-energy-technologies",
        title: "Innovative Energy Technologies",
        summary:
            "Innovative energy technologies are revolutionizing the way we generate, store, and consume energy, utilizing advancements in battery storage, smart grids, and energy efficiency.",
        content:
            "Innovative energy technologies are revolutionizing the way we generate, store, and consume energy, utilizing advancements in battery storage, smart grids, and energy efficiency. Our advisory work helps organizations evaluate and adopt the right technology mix for their specific operational needs.",
        image: service4,
    },
    {
        slug: "renewable-energy-technologies",
        title: "Renewable Energy Technologies",
        summary:
            "Innovations in renewable energy technologies are reshaping the energy landscape, enabling a shift towards sustainable power sources such as solar, wind, and hydroelectric.",
        content:
            "Innovations in renewable energy technologies are reshaping the energy landscape, enabling a shift towards sustainable power sources such as solar, wind, and hydroelectric. We provide end-to-end guidance from feasibility studies through installation and commissioning.",
        image: service5,
    },
    {
        slug: "sustainable-energy-solutions",
        title: "Sustainable Energy Solutions",
        summary:
            "Sustainable energy solutions focus on harnessing natural resources that are continually replenished, such as solar, wind, and hydroelectric power, thus reducing our reliance on fossil fuels.",
        content:
            "Sustainable energy solutions focus on harnessing natural resources that are continually replenished, such as solar, wind, and hydroelectric power, thus reducing our reliance on fossil fuels. Our solutions are tailored to each client's scale, budget, and long-term sustainability goals.",
        image: service6,
    },
];

export const featuredProjects = [
    {
        title: "Zero Waste Program",
        description:
            "A company-wide initiative reducing operational waste through circular resource management and sustainable material sourcing.",
        image: project1,
    },
    {
        title: "Solar Grid Expansion",
        description:
            "Large-scale solar installation delivering clean power to underserved communities while reducing regional carbon output.",
        image: project2,
    },
    {
        title: "Community Wind Initiative",
        description:
            "Partnering with local governments to bring wind energy infrastructure to rural areas, creating jobs and clean power access.",
        image: project3,
    },
    {
        title: "Smart Grid Optimization",
        description:
            "Deploying data-driven grid management systems that reduce energy loss and improve distribution efficiency at scale.",
        image: project4,
    },
    {
        title: "Circular Resource Program",
        description:
            "Closing the loop on material flows through recycling partnerships and zero-landfill operational targets.",
        image: project1,
    },
];

export const galleryImages = [
    { src: gallery1, alt: "Renewable energy project 1", ratio: "portrait" },
    { src: gallery2, alt: "Renewable energy project 2", ratio: "square" },
    { src: gallery3, alt: "Renewable energy project 3", ratio: "portrait" },
    { src: gallery4, alt: "Renewable energy project 4", ratio: "square" },
    { src: gallery5, alt: "Renewable energy project 5", ratio: "portrait" },
    { src: gallery2, alt: "Renewable energy project 6", ratio: "square" },
    { src: gallery1, alt: "Renewable energy project 7", ratio: "portrait" },
    { src: gallery4, alt: "Renewable energy project 8", ratio: "square" },
];

export const testimonials = [
    {
        quote: "Their team helped us cut energy costs significantly within the first year while transitioning fully to renewable sources.",
        name: "Elizabeth Mark",
        role: "Operations Director",
        image: gallery1,
    },
    {
        quote: "The transparency in reporting and the practical rollout plan made the shift to clean energy far less daunting than we expected.",
        name: "Robert Brown",
        role: "Sustainability Lead",
        image: gallery2,
    },
    {
        quote: "From initial audit to full grid integration, communication was clear at every step of the process.",
        name: "Maria Kandou",
        role: "Facilities Manager",
        image: gallery3,
    },
    {
        quote: "Our community gained reliable power access while local emissions dropped — a win we can measure and share.",
        name: "John Elkann",
        role: "Regional Partner",
        image: gallery4,
    },
    {
        quote: "The audit-to-implementation support removed every obstacle. Their team is with you the whole way.",
        name: "Emilia Verstappen",
        role: "Project Lead",
        image: gallery5,
    },
    {
        quote: "Clear reporting, honest numbers, and a roadmap we actually follow. Exactly what a partner should offer.",
        name: "Adrian Williams",
        role: "Energy Manager",
        image: gallery2,
    },
    {
        quote: "Switching our facilities to renewables was easier and faster than we ever thought possible.",
        name: "Kevin Gideon",
        role: "Director of Operations",
        image: gallery1,
    },
    {
        quote: "They turned a complex energy transition into a simple, step-by-step plan that our whole team understands.",
        name: "Nadia Kusuma",
        role: "Head of Sustainability",
        image: gallery4,
    },
];

export const impactStats = [
    {
        value: "8.2",
        label: "GW",
        caption: "Clean energy capacity installed across solar and wind projects globally.",
    },
    {
        value: "2.3M",
        label: "Homes",
        caption: "Households powered annually by renewable energy sources.",
    },
    {
        value: "4.5M",
        label: "Tons CO2",
        caption: "Carbon emissions reduced every year through sustainable operations.",
    },
    {
        value: "20M+",
        label: "kWh",
        caption: "Renewable electricity generated and distributed annually.",
    },
];

export const blogPosts = [
    {
        slug: "renewable-energy-trends-2026",
        title: "Renewable Energy Trends to Watch in 2026",
        excerpt:
            "From battery storage breakthroughs to grid modernization, here are the shifts shaping the renewable energy sector this year.",
        content: `The transition to clean energy stopped being an argument somewhere in 2025. The IEA now expects global renewable capacity to grow by nearly 4,600 GW between 2025 and 2030 — roughly double what was added in the previous five years [1]. Nobody sane argues with those numbers anymore; the debate has moved on to how fast and who pays. Here's what we're watching in 2026, and what it means if you're the one planning energy spend.

## Battery storage is scaling faster than ever

We used to talk about storage as the missing piece of the puzzle. That's no longer true. Grid-scale deployments keep surprising even the optimists, and four-hour-plus systems are becoming the norm instead of the exception. For a business, the practical effect is simple: a solar or wind asset backed by storage can be treated as firm capacity, not a fair-weather resource. That changes how projects get financed, how contracts get written, and what you can honestly promise your own customers.

## Grid modernization is finally getting real

For years, "grid modernization" lived in utility strategy decks. Now the sensors, AI forecasting, and automated demand response are actually being deployed. It matters to commercial buyers because it unlocks time-of-use pricing that rewards flexibility. If your facility can automatically shift load to cheaper, cleaner hours, that's not an ESG talking point — it's a line on the P&L.

## Corporate PPAs are going mainstream

Power purchase agreements keep getting bigger and longer, and the buyer pool has widened well beyond the tech giants. Mid-sized manufacturers and logistics firms are signing their first deals now, often through aggregated structures that didn't exist five years ago. The appeal hasn't changed: fix a decade of clean power at a predictable price while directly financing new capacity.

## Green hydrogen is at the awkward stage

Let's be honest — green hydrogen still isn't cheap, and 2026 won't be the year that magically changes. But the shift from pilot to pipeline is real in heavy industry, and the cost curve is bending as electrolyzer manufacturing scales. If you're in steel, chemicals, or long-haul transport, this is the year to understand the supply picture. Not because you'll buy hydrogen tomorrow, but because the contracts you sign today will shape your options later.

## Financing has never been easier to find

Institutional money is pouring into clean energy infrastructure, and Lazard's latest analysis still ranks renewables among the most cost-competitive sources of new generation on an unsubsidized basis [2]. Green bonds, tax-credit transferability, and specialist lenders have all widened the funnel. The result is that projects which make sense keep making sense, even with interest rates higher than a few years ago.

None of this means the transition is frictionless. Interconnection queues, permitting, and supply chains remain real bottlenecks. But the direction of travel is unmistakable, and 2026 looks like the year the businesses that planned ahead start pulling away from the ones still waiting for certainty.

## Sources

1. [International Energy Agency, "Renewables 2025"](https://www.iea.org/reports/renewables-2025)
2. [Lazard, "Levelized Cost of Energy+"](https://www.lazard.com/research-insights/levelized-cost-of-energyplus-lcoeplus/)`, 
        date: "2026-01-15",
        category: "Industry Insights",
        image: blog1,
    },
    {
        slug: "why-businesses-are-switching-to-solar",
        title: "Why More Businesses Are Switching to Solar",
        excerpt:
            "Falling costs and rising incentives are making solar adoption an easier decision for companies of every size.",
        content: `We hear some version of this question constantly: is solar actually worth it for us, or are we just doing it for the optics? Ten years ago, the honest answer was "it depends." Today the honest answer is usually "yes — but let's look at your numbers first." Here's why the decision has gotten so much easier.

## The economics have flipped

Panel prices have fallen more than 80% in a decade, and Berkeley Lab's long-running Tracking the Sun series shows installed prices for distributed solar still drifting down even as systems get bigger and smarter [1]. Meanwhile, retail electricity rates have climbed in most markets. When the cost of buying power keeps rising and the cost of making it keeps falling, the crossover point arrives faster than most finance teams expect.

## Incentives do a lot of the heavy lifting

The investment tax credit, accelerated depreciation, and various state programs can take a meaningful slice off the upfront cost. And you don't have to buy the system at all: power purchase agreements and leases let a developer own the array while you buy the power at a fixed, discounted rate. More than a few companies have gone from "we could never fund this" to "when can we start" once they saw the zero-capital option.

## Predictability beats volatility

Utility rates are hard to forecast and easy to resent. A solar system doesn't just cut the bill — it fixes a big chunk of it for two decades. Add batteries and you're also buying resilience against outages, which for a cold-storage operator or a data center is worth more than the energy savings themselves.

## Customers and employees are watching

Sustainability reports are fine, but a visible array on the roof says something different. B2B buyers increasingly screen suppliers on verifiable climate action, and on-site generation is about as verifiable as it gets. It also helps with hiring: energy-and-climate-minded talent notices which employers walk the talk.

## The process is more predictable than people think

A typical commercial project runs from audit to interconnection in three to six months. The audit tells you what size makes sense, the financing conversation decides ownership versus PPA, and the installation itself is usually measured in weeks. The hardest part for most companies is deciding — the rest is process.

Solar has stopped being a statement and started being a spreadsheet decision. If your site has decent roof or ground space, the numbers are probably better than you think.

## Sources

1. [Berkeley Lab, "Tracking the Sun"](https://emp.lbl.gov/tracking-the-sun)
2. [Lazard, "Levelized Cost of Energy+"](https://www.lazard.com/research-insights/levelized-cost-of-energyplus-lcoeplus/)`, 
        date: "2026-02-03",
        category: "Sustainability",
        image: blog2,
    },
    {
        slug: "understanding-carbon-offset-programs",
        title: "Understanding Carbon Offset Programs",
        excerpt:
            "A practical breakdown of how carbon offset programs work and what to look for before committing to one.",
        content: `Carbon offsets are one of those topics where everyone has an opinion and almost nobody has read the methodology documents. That's fair — the methodology documents are brutal. But offsets are too easy to get wrong to leave to vibes, so here's a practical walkthrough: how they work, what to watch for, and where they actually fit in a climate strategy.

## The basics, quickly

One credit equals one metric ton of CO2-equivalent that was either avoided or pulled out of the atmosphere. Credits come from projects: a wind farm displacing coal, a landfill capturing methane, a forest that wasn't cut down, a direct-air-capture plant scrubbing the sky. Buyers purchase them to cover emissions they can't eliminate yet, either to meet regulatory requirements or voluntarily.

## Not all credits are created equal

This is where it gets messy. The most important test is additionality: would this project exist without the money from selling credits? If yes, you're paying for something that would have happened anyway — no climate benefit, and a terrible headline waiting to happen. Next is permanence: will the carbon stay locked up, or could a wildfire release it next year? And then verification: an independent auditor under a recognized standard, with credits retired in a public registry so no one else can claim them.

## The standards to know

Verra's Verified Carbon Standard is the most widely used crediting program in the world [1]. The Gold Standard, which grew out of the Kyoto Protocol's Clean Development Mechanism, puts extra emphasis on sustainable development co-benefits [2]. The American Carbon Registry (ACR) is another long-established, internationally recognized option [3]. Which one is "best" depends on the project type and your priorities — but anything without third-party verification under a recognized standard should be a hard pass.

## Common ways this goes wrong

The classic failure modes: buying unverified or over-credited credits, choosing projects that were never at risk in the first place, ignoring the vintage and retirement status of credits, or treating offsets as a substitute for real reductions. Regulators and plaintiffs' lawyers are paying attention now, and the reputational damage from a sloppy offset purchase can dwarf whatever you spent on it.

## Where offsets actually fit

Offsets are a bridge, not a destination. The right order of operations: measure your footprint, cut emissions directly through efficiency and clean energy, and use offsets only for the residual that's genuinely hard to abate. Done that way — with transparent reporting and a public ledger — offsets can be a legitimate part of a credible strategy. Done as a shortcut, they're a liability.

## Sources

1. [Verra, "Verified Carbon Standard"](https://verra.org/programs/verified-carbon-standard/)
2. [Gold Standard](https://goldstandard.org/)
3. [American Carbon Registry](https://acrcarbon.org/)`, 
        date: "2026-02-20",
        category: "Guides",
        image: blog3,
    },
];
