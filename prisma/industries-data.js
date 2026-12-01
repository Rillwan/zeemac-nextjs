// Starting content for the six industry pages. Run once with `npm run db:seed`
// (only inserts when the Industry table is empty). Everything here can be edited
// later from Admin > Industries.
//
// List fields: one item per line. "Title | Description" lines are split at the first "|".

module.exports = [
  {
    name: 'Marine & Offshore',
    slug: 'marine-offshore',
    icon: 'Anchor',
    tagline: 'Filtration built for life at sea',
    shortDescription: 'Filtration solutions for marine engines, vessels, pumps and offshore equipment operating in demanding conditions.',
    heroImageAlt: 'Marine and offshore filtration solutions',
    overview:
      'Vessels and offshore platforms run for long hours far from workshops and spare-parts suppliers. Clean fuel, oil, air and hydraulic fluid are essential to keep main engines, generators, auxiliaries and deck machinery running reliably.\n\nZeemac Filters supplies filtration products from established manufacturers for marine engines and onboard systems, with support in identifying the right part for your engine, brand and application.',
    challenges: [
      'Fuel contamination | Water, sediment and microbial growth in marine fuel can block injectors and damage engine components.',
      'Continuous operation | Engines and generators often run for long periods, so filters must hold performance between service intervals.',
      'Harsh environment | Salt-laden air, humidity and vibration put extra load on filters and housings.',
      'Supply urgency | Delays in getting the correct filter can keep a vessel waiting in port.'
    ].join('\n'),
    solutions: [
      'Marine engine filters | Oil, fuel and air filters matched to marine engine brands and models.',
      'Fuel filtration and separation | Filters and water-separating elements that help keep fuel delivery clean.',
      'Hydraulic and lube oil filters | Elements for deck machinery, steering gear and lubrication systems.',
      'Part identification support | Share the engine make, model or part number and our team helps you find a suitable match.'
    ].join('\n'),
    applications: [
      'Main propulsion engines', 'Marine generators', 'Auxiliary engines', 'Deck cranes and winches',
      'Hydraulic steering systems', 'Fuel transfer and purifier systems', 'Offshore support vessels', 'Workboats and tugs'
    ].join('\n'),
    whyZeemac: [
      'Trusted brands | Filtration products from established manufacturers serving marine applications.',
      'Wide product range | Oil, fuel, air, hydraulic and water filtration under one supplier.',
      'Application-focused help | We help you match filters to your engine and operating conditions.',
      'UAE-based support | Convenient access to supply and assistance from the UAE.'
    ].join('\n'),
    faqs: [
      'Can you help me find a filter if I only have the engine model? | Yes. Send us the engine make, model and any part number you have, and our team will help identify a suitable filter.',
      'Do you supply filters for both engines and onboard systems? | Yes. We supply filters for marine engines as well as fuel, lube oil and hydraulic systems.',
      'Can I request a quote for a regular supply requirement? | Yes. Tell us your fleet or vessel requirements and we will prepare a quotation.'
    ].join('\n'),
    relatedCategorySlugs: 'marine-engine-filters,fuel-filters,oil-filters,hydraulic-filters'
  },
  {
    name: 'Construction & Heavy Equipment',
    slug: 'construction-heavy-equipment',
    icon: 'HardHat',
    tagline: 'Keep heavy machinery working',
    shortDescription: 'Filters for excavators, loaders, cranes and other construction machinery working in dust, dirt and heavy loads.',
    heroImageAlt: 'Filtration solutions for construction and heavy equipment',
    overview:
      'Construction machinery works in dusty, high-load environments where downtime is costly. Effective air, fuel, oil and hydraulic filtration helps protect engines and hydraulic systems from contamination and wear.\n\nWe supply replacement filters for a wide range of heavy equipment so contractors and fleet owners can keep machines on site and productive.',
    challenges: [
      'Dust and debris | Fine dust quickly loads air filters and can reach the engine if filtration is poor.',
      'Hydraulic contamination | Dirty hydraulic fluid accelerates wear on pumps, valves and cylinders.',
      'Machine downtime | A stopped machine can hold up an entire project.',
      'Mixed fleets | Different makes and models make it hard to source the right filters quickly.'
    ].join('\n'),
    solutions: [
      'Heavy-duty air filters | Primary and secondary elements built for dusty site conditions.',
      'Hydraulic filters | Elements that help keep hydraulic circuits clean and protect components.',
      'Engine oil and fuel filters | Replacement filters for diesel engines used in construction machinery.',
      'Fleet supply | Help sourcing filters for mixed fleets of equipment brands.'
    ].join('\n'),
    applications: [
      'Excavators', 'Wheel loaders', 'Bulldozers', 'Cranes', 'Dump trucks and haulers',
      'Concrete and paving equipment', 'Drilling rigs', 'Generators on site'
    ].join('\n'),
    whyZeemac: [
      'Multiple brands | Products from a broad selection of established filtration brands.',
      'Quick part matching | Send the machine model or part number and we help find the right filter.',
      'Request-based supply | Single replacements or ongoing requirements, handled on request.',
      'Dependable support | A team that understands the pressure of keeping machines running.'
    ].join('\n'),
    faqs: [
      'Do you supply filters for different equipment brands? | We supply products from many established brands. Share your machine details and we will check availability.',
      'Can I order for a whole fleet? | Yes. Tell us the machines and quantities and we will prepare a quotation.',
      'Do you stock hydraulic filters? | Hydraulic filtration is part of our range. Contact us with the part number or machine model.'
    ].join('\n'),
    relatedCategorySlugs: 'air-filters,hydraulic-filters,oil-filters,fuel-filters'
  },
  {
    name: 'Industrial Plants',
    slug: 'industrial-plants',
    icon: 'Factory',
    tagline: 'Reliable filtration for process industries',
    shortDescription: 'Filtration solutions for industrial machinery, process systems, compressors and water treatment in plants and facilities.',
    heroImageAlt: 'Industrial plant filtration solutions',
    overview:
      'Industrial plants depend on clean air, oil, water and process fluids. Poor filtration leads to unplanned stops, higher energy use and shorter equipment life.\n\nZeemac Filters supplies filtration products for plant machinery, compressed-air systems, hydraulics and water treatment, helping maintenance teams source what they need with less hassle.',
    challenges: [
      'Unplanned shutdowns | Blocked or failed filters can stop production lines.',
      'Compressed-air quality | Contaminated air affects tools, processes and end products.',
      'Water and fluid purity | Process and cooling water must be kept clean to protect equipment.',
      'Maintenance planning | Teams need dependable access to the right replacement elements.'
    ].join('\n'),
    solutions: [
      'Compressor filters | Air, oil and separator elements for industrial compressors.',
      'Hydraulic and lube filters | Elements for hydraulic power units and lubrication systems.',
      'Water and RO filtration | Cartridges and membranes for water treatment and reverse osmosis applications.',
      'Process and industrial filters | A broad range for general industrial and process needs.'
    ].join('\n'),
    applications: [
      'Air compressors', 'Hydraulic power units', 'Process water systems', 'Reverse osmosis plants',
      'Cooling systems', 'Lubrication systems', 'Dust and air handling', 'General plant machinery'
    ].join('\n'),
    whyZeemac: [
      'Broad range | Air, oil, fuel, hydraulic, water and compressor filtration in one place.',
      'Established brands | Products from respected filtration manufacturers.',
      'Application focus | We help you identify products suited to your equipment.',
      'Responsive team | Send a part number or equipment detail and get a prompt reply.'
    ].join('\n'),
    faqs: [
      'Do you supply compressor filter elements? | Yes. Compressor air, oil and separator elements are part of our range.',
      'Can you help if I only have the old filter part number? | Yes. Send us the number and we will look for the matching or equivalent product.',
      'Do you handle water treatment filters? | Yes, including water and RO filtration products.'
    ].join('\n'),
    relatedCategorySlugs: 'industrial-filters,compressor-filters,hydraulic-filters,water-ro-filters'
  },
  {
    name: 'Power Generation',
    slug: 'power-generation',
    icon: 'Zap',
    tagline: 'Clean filtration for dependable power',
    shortDescription: 'Filtration products for generators, power plants and standby power systems that must start and run when needed.',
    heroImageAlt: 'Filtration solutions for power generation equipment',
    overview:
      'Generators and power plants need to start on demand and run reliably for long periods. Clean fuel, lube oil and intake air are key to protecting engines and turbines.\n\nWe supply filtration products for power-generation equipment, from standby generator sets to larger plants, with support in matching the right filter to your engine.',
    challenges: [
      'Reliability on demand | Standby sets must start every time, even after long idle periods.',
      'Fuel quality | Stored fuel can pick up water and sediment that block filters and injectors.',
      'Long running hours | Prime and continuous-duty engines need filters that last between services.',
      'Planned maintenance | Having the right filters on hand keeps service schedules on track.'
    ].join('\n'),
    solutions: [
      'Fuel filters and separators | Protect injectors and fuel systems from contamination.',
      'Engine oil filters | Help maintain clean lubrication in generator engines.',
      'Air intake filters | Protect engines and turbines from dust and airborne particles.',
      'Service kits | Help sourcing complete filter sets for scheduled maintenance.'
    ].join('\n'),
    applications: [
      'Standby generator sets', 'Prime power generators', 'Diesel power plants', 'Gas engine generators',
      'Cogeneration systems', 'Backup power for facilities', 'Remote and site power', 'Marine generators'
    ].join('\n'),
    whyZeemac: [
      'Trusted brands | Genuine and established filtration brands for engines and generators.',
      'Maintenance support | Help planning filter requirements for service schedules.',
      'Part matching | Share the engine or generator model and we help find the right filters.',
      'Local availability | UAE-based access to filtration products.'
    ].join('\n'),
    faqs: [
      'Can you supply service filters for my generator model? | Send us the generator and engine details and we will help identify the correct filters.',
      'Do you supply fuel water separators? | Fuel filtration and separation products are part of our range.',
      'Can I get a quote for several generators? | Yes. Share the list of units and we will prepare a quotation.'
    ].join('\n'),
    relatedCategorySlugs: 'fuel-filters,oil-filters,air-filters,industrial-filters'
  },
  {
    name: 'Manufacturing',
    slug: 'manufacturing',
    icon: 'Cog',
    tagline: 'Filtration that supports production uptime',
    shortDescription: 'Filtration solutions supporting manufacturing and production equipment, from hydraulics to compressed air.',
    heroImageAlt: 'Filtration solutions for manufacturing equipment',
    overview:
      'Manufacturing lines rely on machines that need clean air, oil and fluids to hold tolerances and avoid stoppages. Reliable filtration reduces wear, protects precision components and helps keep output steady.\n\nZeemac Filters supplies replacement filters and elements for production equipment so maintenance teams can plan and restock with confidence.',
    challenges: [
      'Precision equipment | Contamination can affect accuracy and shorten component life.',
      'Line stoppages | Filter failures can interrupt production.',
      'Many machine types | Different equipment on one site needs different filters.',
      'Cost control | Teams want dependable products at predictable lead times.'
    ].join('\n'),
    solutions: [
      'Hydraulic filtration | Elements for presses, machine tools and hydraulic systems.',
      'Compressed-air filters | Protect tools and processes from oil, water and particles.',
      'Lubrication and coolant filters | Help keep machine fluids clean.',
      'Industrial filter range | Support for the wider range of production equipment.'
    ].join('\n'),
    applications: [
      'Hydraulic presses', 'CNC and machine tools', 'Injection moulding machines', 'Compressed-air networks',
      'Packaging lines', 'Cooling and lubrication systems', 'Dust extraction', 'General production equipment'
    ].join('\n'),
    whyZeemac: [
      'Wide range | One supplier for several filtration needs across a plant.',
      'Established brands | Products from manufacturers trusted in industry.',
      'Request-based supply | Tell us the part or equipment and we respond with options.',
      'Support | Help to cross-reference and identify suitable filters.'
    ].join('\n'),
    faqs: [
      'Can you cross-reference a part number? | Send us the number and our team will look for a matching or equivalent filter.',
      'Do you supply filters for compressed-air lines? | Yes, compressor and compressed-air filtration products are available.',
      'Can you support regular supply? | Yes. Tell us your recurring requirements and we will assist.'
    ].join('\n'),
    relatedCategorySlugs: 'hydraulic-filters,compressor-filters,industrial-filters,oil-filters'
  },
  {
    name: 'Rental Equipment',
    slug: 'rental-equipment',
    icon: 'Truck',
    tagline: 'Fast replacements for rental fleets',
    shortDescription: 'Reliable replacement filters for rental and heavy equipment fleets that need to stay on hire and out of the workshop.',
    heroImageAlt: 'Replacement filters for rental equipment fleets',
    overview:
      'Rental fleets earn money when machines are working. Quick turnaround on routine servicing and dependable replacement filters help rental companies return equipment to the yard ready for the next hire.\n\nWe supply filters across a range of equipment brands, helping fleet managers source service parts without chasing multiple suppliers.',
    challenges: [
      'Fast turnaround | Machines need to be serviced and back on hire quickly.',
      'Many brands and models | Fleets include different makes, each with its own filter needs.',
      'Predictable servicing | Service kits and routine filters need to be ready when required.',
      'Supplier coordination | Using multiple suppliers adds time and admin.'
    ].join('\n'),
    solutions: [
      'Service filter sets | Oil, fuel, air and hydraulic filters for routine servicing.',
      'Mixed-fleet sourcing | One point of contact for filters across different brands.',
      'Repeat supply | Support for recurring orders as the fleet is serviced.',
      'Part identification | Send machine details and we help match filters.'
    ].join('\n'),
    applications: [
      'Rental excavators and loaders', 'Aerial work platforms', 'Generators and light towers', 'Compressors',
      'Forklifts and material handling', 'Trucks and trailers', 'Pumps', 'Site and utility equipment'
    ].join('\n'),
    whyZeemac: [
      'One supplier | Oil, fuel, air, hydraulic and water filtration from a single source.',
      'Multiple brands | Products from a broad selection of established brands.',
      'Request-based support | Send a list of parts and quantities for a quote.',
      'Responsive team | Practical help to keep servicing on schedule.'
    ].join('\n'),
    faqs: [
      'Can you supply filters for several equipment brands? | Yes. Share your fleet list and we will help source the filters you need.',
      'Do you offer repeat or scheduled supply? | We can support recurring requirements. Contact us with your needs.',
      'How do I request a quote? | Use the quote button on this page or message us on WhatsApp with part numbers or machine models.'
    ].join('\n'),
    relatedCategorySlugs: 'oil-filters,fuel-filters,air-filters,hydraulic-filters'
  }
];
