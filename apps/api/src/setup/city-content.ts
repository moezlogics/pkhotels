/*
 * Hand-written text for each city page (/hotels/<city>), shown under the
 * hotel list. Written into city.description by the setup job
 * `city-content-v1` wherever that field is empty — an admin's own text in
 * Dashboard → Cities is never replaced. Keys are city slugs.
 *
 *   intro      who stays in the city and why
 *   areas      [area, why stay there]
 *   arrive     airport / station / motorway
 *   season     when to go
 *   tips       what to check before booking
 *   nearby     other city slugs to link (only linked when the city exists)
 */

export interface CityText {
  intro: string;
  areas: [string, string][];
  arrive: string;
  season: string;
  tips: string[];
  nearby: string[];
}

export const CITY_TEXT: Record<string, CityText> = {
  lahore: {
    intro:
      'Lahore fills its hotels all year: wedding guests from November to March, business travellers at the Expo Centre and in Gulberg, families visiting relatives, and tourists here for the Walled City, Badshahi Mosque and the food. Rooms range from small family-run hotels near the railway station to international chains on the Mall and in Gulberg.',
    areas: [
      ['Gulberg', 'the busiest choice — MM Alam Road restaurants, Liberty Market and offices within a short ride, and the widest spread of prices.'],
      ['Mall Road and Upper Mall', 'heritage hotels and big names close to Lahore Museum, Anarkali and the High Court; handy for the old city without staying inside it.'],
      ['Johar Town and Expo Centre', 'newer business hotels and guest houses for exhibitions, hospitals and the Ring Road.'],
      ['DHA and Cantt', 'quieter streets, easy airport access and good options for families and late arrivals.'],
      ['Walled City side', 'budget rooms within walking distance of Delhi Gate, Wazir Khan Mosque and Food Street — best for short sightseeing trips.'],
    ],
    arrive:
      'Allama Iqbal International Airport is on the eastern side of the city, usually 25–45 minutes from Gulberg depending on traffic. Lahore Junction station and the Daewoo and Faisal Movers terminals on Ferozepur Road and Thokar Niaz Baig serve travellers arriving by train and bus; the M-2 and M-3 motorways end at Thokar.',
    season:
      'October to March is the pleasant season and the wedding season, so weekend rooms go early. Summer (May–August) is very hot and cheaper; smog can be heavy in November and December.',
    tips: [
      'During wedding months, book the nights around a function early and check whether the hotel has a hall or parking if you are hosting guests.',
      'Ask whether rates include breakfast and tax — many Lahore hotels quote both separately.',
      'For late flights, a hotel in DHA or Cantt saves a long drive across the city.',
    ],
    nearby: ['islamabad', 'faisalabad', 'sialkot', 'multan'],
  },
  islamabad: {
    intro:
      'Islamabad hotels serve government and embassy visitors, conference delegates, families going on to Murree and the north, and tourists here for Faisal Mosque, Daman-e-Koh and the Margalla Hills. The city is planned in sectors, so where you stay decides how much time you spend in a car.',
    areas: [
      ['Blue Area', 'the commercial spine — business hotels within reach of ministries, banks and Jinnah Avenue offices.'],
      ['F-6 and F-7', 'leafy sectors near Kohsar and Jinnah Super markets, cafés and the Margalla trails; popular with foreign visitors.'],
      ['F-8, F-10 and G-sectors', 'guest houses and mid-range hotels with better rates and quieter nights.'],
      ['E-11 and the Golra side', 'newer apartments and hotels close to the motorway for road trips north.'],
      ['Islamabad Expressway and Bahria Town', 'value stays between Islamabad and Rawalpindi, handy for the airport road.'],
    ],
    arrive:
      'Islamabad International Airport lies west of the city near Fateh Jang; allow 30–50 minutes to the central sectors. The M-1 and M-2 motorways meet at the Islamabad toll plaza, and the Metro Bus runs along Jinnah Avenue to Rawalpindi.',
    season:
      'Spring (March–April) and autumn (October–November) are the best months. Summers are hot with monsoon showers in July and August; winter nights are cold, so ask about heating.',
    tips: [
      'If you are heading to Murree or Naran early, stay in the north-west sectors or near the Murree Road exit.',
      'Conference weeks fill Blue Area quickly — compare guest houses in F-8 and F-10 for the same dates.',
      'Foreign guests should check that the hotel handles police registration.',
    ],
    nearby: ['rawalpindi', 'murree', 'abbottabad', 'lahore'],
  },
  karachi: {
    intro:
      'Karachi is Pakistan’s business capital and largest city, so most hotel stays are for work, trade fairs at the Expo Centre, flights and family visits — with the sea front at Clifton for evenings out. Distances are long and traffic heavy, so choosing the right area matters more here than anywhere else.',
    areas: [
      ['Shahrah-e-Faisal and PECHS', 'the main corridor between the airport and the city centre, with business hotels and easy taxi access.'],
      ['Clifton and Sea View', 'sea-facing hotels, Do Darya restaurants and shopping malls; good for families and longer stays.'],
      ['Saddar', 'older and budget hotels close to Empress Market, the Cantt station and courts.'],
      ['DHA', 'quiet residential streets with guest houses and serviced apartments.'],
      ['Gulshan-e-Iqbal and North Nazimabad', 'value hotels near universities, hospitals and the eastern side of the city.'],
    ],
    arrive:
      'Jinnah International Airport sits on Shahrah-e-Faisal, around 20–40 minutes from Saddar or Clifton outside rush hour. Karachi Cantt and City stations handle trains from the north, and the M-9 motorway links the city with Hyderabad.',
    season:
      'November to February is mild and the most comfortable time to visit. Summers are humid; the monsoon in July–August can flood roads, so leave extra time for airport transfers.',
    tips: [
      'Pick a hotel near where you spend your day — crossing the city at rush hour can take over an hour.',
      'For early flights, Shahrah-e-Faisal hotels are the safest choice.',
      'Ask about generator or UPS backup and secure parking.',
    ],
    nearby: ['hyderabad', 'lahore', 'islamabad'],
  },
  multan: {
    intro:
      'Multan, the city of saints, draws visitors to the shrines of Bahauddin Zakariya and Shah Rukn-e-Alam, traders in mangoes, cotton and handicrafts, and families travelling across southern Punjab. Hotels are concentrated in the cantonment and along the main roads leading into the old city.',
    areas: [
      ['Multan Cantt', 'the best-known hotels, wide roads and a calmer setting for business and family trips.'],
      ['Gulgasht Colony', 'mid-range hotels and guest houses near restaurants and Bosan Road shopping.'],
      ['Bosan Road', 'newer hotels on the way to Bahauddin Zakariya University and the motorway.'],
      ['Old city and Ghanta Ghar', 'simple rooms near Hussain Agahi bazaar, blue-tiled pottery shops and the shrines.'],
    ],
    arrive:
      'Multan International Airport is a short drive west of the Cantt. The M-4 motorway connects to Faisalabad and the M-5 runs south towards Sukkur; Multan Cantt station is on the main Karachi–Lahore line.',
    season:
      'November to February is the time to come — summer temperatures regularly pass 45°C. Mango season in June and July brings traders, and the urs at the shrines fills hotels near the old city.',
    tips: [
      'In summer, make sure the room has working air conditioning and power backup before you book.',
      'For shrine visits, a hotel near the old city saves time in heavy bazaar traffic.',
      'Ask whether the hotel arranges airport pick-up for late arrivals.',
    ],
    nearby: ['bahawalpur', 'lahore', 'faisalabad'],
  },
  rawalpindi: {
    intro:
      'Rawalpindi, Islamabad’s older twin, is where many travellers stay for value: bus terminals, the railway station, Raja Bazaar and the military headquarters are all here, and the Metro Bus reaches Islamabad in under an hour.',
    areas: [
      ['Saddar', 'budget and mid-range hotels close to the railway station, shopping streets and Metro stops.'],
      ['Murree Road and Committee Chowk', 'busy, central and cheap — convenient for bus departures to Murree and the north.'],
      ['Bahria Town and DHA', 'newer hotels and apartments with quieter surroundings and parking.'],
      ['Chaklala and the old airport side', 'hotels used by families visiting the cantonment and hospitals.'],
    ],
    arrive:
      'Rawalpindi shares Islamabad International Airport, roughly 40–60 minutes away. Rawalpindi railway station is in Saddar, and bus companies for Lahore, Peshawar and the north leave from Pir Wadhai and Faizabad.',
    season:
      'Spring and autumn are the most comfortable. Summers are hot; winters are cool and dry, ideal for day trips to Murree.',
    tips: [
      'Check street noise — many Saddar and Murree Road rooms face busy roads.',
      'For bus departures before dawn, stay near the terminal you leave from.',
      'Compare with Islamabad prices on the same dates; the Metro makes either side easy.',
    ],
    nearby: ['islamabad', 'murree', 'abbottabad'],
  },
  peshawar: {
    intro:
      'Peshawar is one of South Asia’s oldest cities, the gateway to the Khyber Pass and the centre of Pashtun culture. Visitors come for business, universities and hospitals, and for Qissa Khwani Bazaar, Mahabat Khan Mosque, the Peshawar Museum and the famous chapli kebab.',
    areas: [
      ['University Road', 'the most hotels in one stretch, near universities, hospitals and the Bus Rapid Transit line.'],
      ['Saddar and Khyber Road', 'the cantonment side with established hotels, clubs and the railway station.'],
      ['Hayatabad', 'modern sector with guest houses and family-run hotels near the motorway exit to Islamabad.'],
    ],
    arrive:
      'Bacha Khan International Airport is close to the cantonment. The M-1 motorway links Peshawar with Islamabad in around two hours, and the BRT runs from Hayatabad to the old city.',
    season:
      'October to March is pleasant; summers are hot and dry. Ramadan evenings bring the city’s food streets to life.',
    tips: [
      'Visitors heading to the old city should wear modest dress and plan trips in daylight.',
      'Foreign guests should confirm the hotel accepts foreign passports and check current travel advice for the area.',
      'Ask about parking — old-city streets are narrow.',
    ],
    nearby: ['islamabad', 'swat', 'rawalpindi'],
  },
  faisalabad: {
    intro:
      'Faisalabad is Pakistan’s textile hub, so most hotel guests are buyers, suppliers and engineers visiting mills, with families attending weddings and students at the Agriculture University. The Clock Tower and its eight bazaars mark the old centre.',
    areas: [
      ['Kohinoor City and Jail Road', 'business hotels near offices, banks and the main shopping areas.'],
      ['D Ground and Peoples Colony', 'restaurants, cafés and mid-range hotels popular with families.'],
      ['Canal Road and Susan Road', 'newer hotels and guest houses with easier parking.'],
    ],
    arrive:
      'Faisalabad International Airport has domestic and Gulf flights. The M-4 motorway connects to Multan and, via the M-3, to Lahore and Islamabad.',
    season:
      'Winter is the best time to visit; summers are hot. Trade fairs and wedding season raise weekend prices.',
    tips: [
      'If you are visiting mills on the outskirts, choose a hotel on the side of the city you will be working on.',
      'Ask whether the hotel has a meeting room or business centre.',
      'Confirm breakfast timings for early factory visits.',
    ],
    nearby: ['lahore', 'multan', 'sialkot'],
  },
  murree: {
    intro:
      'Murree is the closest hill station to Islamabad and the busiest in the country. Families come in summer to escape the heat and in winter for snow, so hotels range from simple rooms off Mall Road to resorts with valley views in Bhurban and the Galiyat.',
    areas: [
      ['Mall Road', 'walk to shops, food and Kashmir Point; lively but crowded on holidays.'],
      ['Bhurban', 'quieter resorts and hotels with views and golf, a short drive from town.'],
      ['Patriata (New Murree)', 'cable car and chairlift, pine forest and calmer stays.'],
      ['Lower Topa and Jhika Gali', 'roadside hotels that avoid the town centre traffic.'],
      ['Ayubia and Nathia Gali', 'the Galiyat beyond Murree — forest walks, cooler nights and fewer crowds.'],
    ],
    arrive:
      'Murree is roughly 60 km from Islamabad along the Murree Expressway — usually around 90 minutes, much longer on snowy weekends. There is no airport or railway; most visitors drive or take a van from Rawalpindi.',
    season:
      'June to August is peak season with the highest prices. December to February brings snow; on heavy-snow days the authorities may restrict entry, so check advisories before driving.',
    tips: [
      'In winter, ask about room heating, hot water and whether the hotel’s road is cleared of snow.',
      'Confirm parking — space on Mall Road is very limited.',
      'Weekend and Eid rates rise sharply; mid-week stays are cheaper and calmer.',
    ],
    nearby: ['islamabad', 'abbottabad', 'rawalpindi'],
  },
  naran: {
    intro:
      'Naran, in the Kaghan Valley, is the base for Lake Saif-ul-Malook, Lalazar and the Babusar Pass. It is a summer town: hotels line the Kunhar River and the main bazaar, and most open only once the snow has cleared.',
    areas: [
      ['Naran bazaar', 'the most choice, steps from food, jeeps for the lake and the river walk.'],
      ['River-side road', 'rooms with water views and a little more quiet just outside the bazaar.'],
      ['Kaghan town', 'cheaper stays lower down the valley, open longer in the season.'],
      ['Batakundi', 'further up towards Babusar — fewer people and big mountain views.'],
    ],
    arrive:
      'Naran is around 260 km from Islamabad via the Hazara Motorway, Mansehra and Balakot — plan on six to eight hours. The Babusar Pass road to Chilas and the Karakoram Highway usually opens in summer only.',
    season:
      'Hotels open from about May to October; July and August are the busiest. Snow can block the road early and late in the season.',
    tips: [
      'Check road status before you leave and keep a spare day — landslides happen.',
      'Ask whether the room has hot water and heaters; nights are cold even in summer.',
      'Jeeps to Saif-ul-Malook leave early; a hotel near the bazaar makes the morning easier.',
    ],
    nearby: ['abbottabad', 'islamabad', 'gilgit'],
  },
  swat: {
    intro:
      'Swat, once called the Switzerland of the East, combines a busy valley town in Mingora with river valleys, Buddhist ruins and the ski slopes of Malam Jabba. Hotels follow the Swat River up towards Bahrain and Kalam.',
    areas: [
      ['Mingora and Saidu Sharif', 'the most practical base, with the Swat Museum, shops and transport.'],
      ['Fizagat', 'river-side hotels just outside Mingora, popular with families.'],
      ['Malam Jabba', 'resort stays for skiing in winter and chairlift views in summer.'],
      ['Bahrain and Kalam', 'higher up the valley — cooler, greener and quieter, for longer trips.'],
    ],
    arrive:
      'The Swat Motorway links the M-1 near Peshawar and Islamabad with the valley, bringing Mingora within about four hours of Islamabad. Roads above Bahrain are slower, especially after rain.',
    season:
      'May to September for the upper valley; December to February for snow at Malam Jabba. Spring brings blossom to the lower valley.',
    tips: [
      'For Kalam and Mahodand Lake, ask the hotel about current road conditions.',
      'Winter visitors should confirm heating and whether the hotel’s access road is open.',
      'Families: check the hotel’s couples and family policy before you go.',
    ],
    nearby: ['peshawar', 'islamabad', 'naran'],
  },
  hunza: {
    intro:
      'Hunza is the heart of Gilgit-Baltistan travel: Rakaposhi and Ultar views, the Baltit and Altit forts, Attabad Lake’s turquoise water and the Passu Cones. Hotels range from guest houses in apricot orchards to lake-side resorts.',
    areas: [
      ['Karimabad', 'the classic base under Baltit Fort, with cafés, craft shops and sunset views.'],
      ['Aliabad', 'the main market town with practical, cheaper rooms.'],
      ['Altit', 'a quiet village around the oldest fort in the valley.'],
      ['Attabad Lake', 'resorts and huts on the water for boating and photographs.'],
      ['Gulmit and Passu', 'Upper Hunza — glaciers, suspension bridges and the Cones.'],
    ],
    arrive:
      'Gilgit airport is about two hours’ drive away, but flights depend on the weather. By road, the Karakoram Highway from Islamabad takes around 16–20 hours, usually split with a night in Chilas or Besham, or via Naran and Babusar in summer.',
    season:
      'April brings cherry and apricot blossom; May to October is the main season and autumn colours peak in late October. Winters are very cold and many hotels close.',
    tips: [
      'Keep a buffer day for flight cancellations or road closures on the KKH.',
      'Ask about power — many hotels rely on solar and generators in the evenings.',
      'Bring cash; card machines and ATMs are limited outside Aliabad.',
    ],
    nearby: ['gilgit', 'skardu', 'naran'],
  },
  skardu: {
    intro:
      'Skardu is the gateway to Baltistan — Shangrila and Upper Kachura lakes, Shigar Fort, the cold desert at Sarfaranga, Deosai plains and the routes to K2 and the Karakoram. Hotels have grown fast since more flights started.',
    areas: [
      ['Skardu city', 'shops, transport and the widest choice of hotels.'],
      ['Kachura', 'lake-side resorts around Shangrila and Upper Kachura, a short drive west.'],
      ['Shigar', 'the restored fort and village stays in a green valley north of the city.'],
      ['Satpara Road', 'quieter hotels on the way to Satpara Lake and Deosai.'],
    ],
    arrive:
      'Skardu airport has flights from Islamabad and some from Lahore and Karachi, subject to weather. By road, the Jaglot–Skardu road from the Karakoram Highway takes most of a day.',
    season:
      'May to October; Deosai opens roughly June to September. Winters are harsh and quiet.',
    tips: [
      'Book flights and hotel together and keep a spare day in case flights are cancelled.',
      'For Deosai or K2 treks, ask the hotel about jeeps and guides.',
      'Check whether rates include meals — options outside the city are few.',
    ],
    nearby: ['gilgit', 'hunza', 'islamabad'],
  },
  gilgit: {
    intro:
      'Gilgit is the administrative centre of Gilgit-Baltistan and a stopover on the Karakoram Highway. Travellers stay a night on the way to Hunza, Naltar, Fairy Meadows or Skardu, and to arrange jeeps, permits and supplies.',
    areas: [
      ['Gilgit city', 'markets, banks and transport stands in one place.'],
      ['Jutial', 'a quieter cantonment area with guest houses and views.'],
      ['Airport Road', 'convenient for early flights back to Islamabad.'],
      ['Danyore', 'across the river, with the Chinese graveyard and road access to Hunza.'],
    ],
    arrive:
      'Gilgit airport has daily flights from Islamabad when the weather allows. By road the Karakoram Highway or, in summer, the Babusar route via Naran reaches the city.',
    season:
      'April to October; spring blossom and autumn colours are the highlights.',
    tips: [
      'Flights are often cancelled in bad weather — book a flexible night.',
      'For Naltar and Fairy Meadows, ask your hotel to arrange the jeep the evening before.',
      'Carry enough cash for the onward trip.',
    ],
    nearby: ['hunza', 'skardu', 'naran'],
  },
  abbottabad: {
    intro:
      'Abbottabad is a green cantonment town on the way north, known for its schools and the Pakistan Military Academy at Kakul. Families stop here for Shimla Hill, Ilyasi Mosque and Harnoi, and it makes a calmer base for the Galiyat than Murree.',
    areas: [
      ['Mandian and Supply', 'central hotels near the main bazaar and restaurants.'],
      ['Jinnahabad', 'residential area with guest houses and quieter nights.'],
      ['Kakul Road', 'hotels for families visiting the academy and schools.'],
      ['Thandiani and the Galiyat road', 'hill views and pine forest within an hour’s drive.'],
    ],
    arrive:
      'The Hazara Motorway brings Abbottabad to about two hours from Islamabad. It is also a stop on the road to Naran and the Karakoram Highway.',
    season:
      'Pleasant from March to October; winters are cold with occasional snow on the hills above town.',
    tips: [
      'Graduation parades at Kakul fill hotels — book early on those dates.',
      'If you are heading to Naran, an overnight here shortens the next day’s drive.',
      'Ask about heating in winter.',
    ],
    nearby: ['murree', 'islamabad', 'naran'],
  },
  quetta: {
    intro:
      'Quetta, the capital of Balochistan, sits in a bowl of mountains at nearly 1,700 metres. Visitors come for government and business work, and for Hanna Lake, Urak Valley’s orchards and the juniper forests of Ziarat a few hours away.',
    areas: [
      ['Jinnah Road', 'the main commercial street with established hotels and restaurants.'],
      ['Quetta Cantt', 'quieter, secure surroundings popular with official visitors.'],
      ['Airport and Samungli Road', 'convenient for flights and the road out of the city.'],
    ],
    arrive:
      'Quetta International Airport has flights from Karachi, Lahore and Islamabad. The N-25 road links the city with Karachi.',
    season:
      'Spring and autumn are lovely; summers are mild compared with the plains, but winters are freezing.',
    tips: [
      'Foreign visitors should check current travel advice and any permit requirements before booking.',
      'Ask about gas heating and hot water in winter.',
      'Confirm airport pick-up with the hotel for late arrivals.',
    ],
    nearby: ['karachi', 'multan'],
  },
  hyderabad: {
    intro:
      'Hyderabad is Sindh’s second city, two hours from Karachi on the motorway. Visitors come for business, family events and universities in Jamshoro, and for the Pakka Qila, the Sindh Museum and the bangle bazaars.',
    areas: [
      ['Auto Bhan Road', 'the newer hotels, restaurants and shops.'],
      ['Latifabad', 'large residential area with guest houses and family hotels.'],
      ['Qasimabad', 'convenient for Jamshoro universities and the Indus bridge.'],
      ['Saddar', 'older hotels near the railway station and markets.'],
    ],
    arrive:
      'The M-9 motorway connects Hyderabad with Karachi; Hyderabad Junction is on the main railway line north to Lahore.',
    season:
      'November to February is comfortable; summers are hot and the city is famous for its evening breeze.',
    tips: [
      'For Karachi flights, allow two to three hours for the drive to the airport.',
      'Ask whether the hotel has power backup in summer.',
      'Check parking if you are attending a wedding with guests.',
    ],
    nearby: ['karachi', 'multan'],
  },
  bahawalpur: {
    intro:
      'Bahawalpur, the former princely state, is known for its palaces — Noor Mahal and Darbar Mahal — and as the gateway to the Cholistan Desert and Derawar Fort. The Cholistan Jeep Rally each February brings thousands of visitors.',
    areas: [
      ['Model Town and the city centre', 'hotels near restaurants and the main roads.'],
      ['Cantt', 'quieter stays close to Noor Mahal.'],
      ['Ahmadpur East road', 'the side of the city closest to Derawar Fort and the desert.'],
    ],
    arrive:
      'Bahawalpur airport has limited domestic flights; most visitors drive from Multan in about two hours or take the train on the main line.',
    season:
      'November to March; the desert is extremely hot in summer. Book early for the Jeep Rally in February.',
    tips: [
      'For desert trips, ask the hotel to arrange a 4x4 and driver.',
      'Check air conditioning and power backup before summer stays.',
      'Rally week prices rise sharply — reserve weeks ahead.',
    ],
    nearby: ['multan', 'lahore'],
  },
  sialkot: {
    intro:
      'Sialkot exports sports goods, surgical instruments and leather to the world, so its hotels are busy with buyers and suppliers year round. It is also the birthplace of Allama Iqbal — Iqbal Manzil is open to visitors.',
    areas: [
      ['Sialkot Cantt', 'the established hotels and quiet streets.'],
      ['Paris Road and Kashmir Road', 'central hotels near offices and markets.'],
      ['Airport side', 'convenient for international flights and the industrial estates.'],
    ],
    arrive:
      'Sialkot International Airport has direct flights to the Gulf and domestic routes. The M-11 motorway links the city with Lahore in about 90 minutes.',
    season:
      'October to March is best; summers are hot and humid during the monsoon.',
    tips: [
      'Buyers visiting factories should ask the hotel about drivers and meeting rooms.',
      'Check whether rates include airport transfers.',
      'Book ahead during trade-fair and export-order seasons.',
    ],
    nearby: ['lahore', 'faisalabad', 'islamabad'],
  },
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The HTML for one city page. `linkable` holds the slugs of cities that exist on the site. */
export function cityHtml(name: string, slug: string, linkable: Set<string>): string | null {
  const t = CITY_TEXT[slug];
  if (!t) return null;
  const nearby = t.nearby.filter((s) => linkable.has(s) && s !== slug);
  const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return [
    `<h2>Staying in ${esc(name)}</h2>`,
    `<p>${esc(t.intro)}</p>`,
    `<h3>Best areas for hotels in ${esc(name)}</h3>`,
    `<ul>${t.areas.map(([a, why]) => `<li><strong>${esc(a)}</strong> — ${esc(why)}</li>`).join('')}</ul>`,
    `<h3>Getting to ${esc(name)}</h3>`,
    `<p>${esc(t.arrive)}</p>`,
    `<h3>When to go</h3>`,
    `<p>${esc(t.season)}</p>`,
    `<h3>Before you book</h3>`,
    `<ul>${t.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
    nearby.length
      ? `<p>Travelling on? Compare ${nearby.map((s) => `<a href="/hotels/${s}">hotels in ${label(s)}</a>`).join(', ')}.</p>`
      : '',
  ].join('');
}
