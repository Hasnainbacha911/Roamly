const PHOTO_HUNZA  = "https://rozefstourism.com/wp-content/uploads/2021/08/hunza-valley-in-cherry-blossom.webp";
const PHOTO_SWAT   = "https://lh3.googleusercontent.com/grass-cs/AABkmLdIX9lRaEsINEVJQnExfYQqdJ84XbDnXEnDIUd-wr8rQ59J-vyll9mpipWmL_MliGv1WK_Cv44AtyJPHE-4V4WOUrdp_2r6vfsnx945CNkaL82C9AMpFnEsMSjK5raxpFkyg4njGw_srsOl=w326-h312-n-k-no";
const PHOTO_SKARDU = "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1";
const PHOTO_FAIRY  = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsKctIX38xx2OFqTbCUG0eH4mHi1slDM94U3mvmrPD0g&s=10";
const PHOTO_MAHODAND = "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TPSQKyvC_mziddkq81T-5zWC_QBplHAEOc3s0baLh35ghpeRfz3BPyTuMYSKUJEkeLvi1Ffg9Z1209vUHGo1tyyiYLlTZ-xRyp9qmZnVTIyiRfd4cYTM2hYKwoGli2ySibnzzupQ=s1360-w1360-h1020-rw";
const PHOTO_LAHORE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk1xbYMktTx7hrgvdejToAyyjfMQQQgt4ioRfDWiQfdQ&s=10";
const PHOTO_ISB = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSben05ZNPim05s2KgLgj-9FbOxOv869xCpUk1s7kLNPv3WM84GAgMCSE4&s=10";
const PHOTO_KUMRAT = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4yA4bquXfRDwKHkQ170bnYtd8IFj0YQMud8zI_SnvvGiqxA-uB4M2U1Y&s=10"
const PHOTO_SAIF = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdOs3i8kpalBtE2hxNwOKEpq3oE4gOT9W6bpEMFI52wFopdpgkpMDRCmIt&s=10";
const PHOTO_NEELUM = "https://res.cloudinary.com/dyiffrkzh/image/upload/c_fill,f_auto,fl_progressive.strip_profile,g_center,h_400,q_auto,w_700/v1718952554/banbanjara/j4gff29jmaljv4bntd3z.jpg";
const PHOTO_HINGOL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7JF-LOQt-zvTRzMY0X-CVcbbeBpOmFClazckp0HF9NVYefL2rgBlxh5Bt&s=10";

const destinations = {
    hunza: {
        name: "Hunza Valley",
        location: "Gilgit-Baltistan",
        category: "valley",
        image: PHOTO_HUNZA,
        description: "Hunza is famous for its breathtaking mountain views, peaceful environment, beautiful lakes and welcoming culture. Rakaposhi, Ultar Sar and the Passu Cones frame the valley, while Altit and Baltit Forts tell the story of the old Mir rulers.",
        bestTime: "Best time to visit: April to October. Late April brings apricot blossoms and October brings golden autumn colours.",
        activities: "Activities: Sightseeing, Attabad Lake boating, Passu Suspension Bridge, Khunjerab Pass trip, photography and cultural exploration.",
        tip: "Tip: Hunza is at high altitude, so carry warm clothes even in summer and keep a spare day for weather delays on the Karakoram Highway.",
        culture: "Hunza has a calm mountain culture shaped by the Karakoram and the old Silk Route. People speak Burushaski, Wakhi and Shina along with Urdu. Most residents follow the Ismaili tradition, and the region is known for its focus on education and community work. Traditional wool caps, embroidered dresses, folk music and the Navroz festival are part of local life.",
        people: "Hunzakuts are known as polite, soft-spoken, hospitable and very proud of their literacy and cleanliness. Visitors often notice how helpful and honest local shopkeepers and guides are.",
        food: "Chapshuro (meat-filled bread), walnut cake, dried apricots and apricot oil, Diram Fitti and organic mountain tea.",
        hotels: [
            "Serena Hotel Altit Fort (Karimabad) - luxury stay beside the fort",
            "Hunza Embassy Hotel (Karimabad) - well-known mid-range hotel",
            "Hotel Hunza Darbar (Karimabad) - budget friendly with valley views",
            "Eagle's Nest Hotel (Duikar) - famous sunset viewpoint"
        ],
        restaurants: [
            "Cafe de Hunza (Karimabad) - bakery and walnut cakes",
            "Hunza Food Pavilion (Karimabad) - traditional Hunza dishes",
            "Glacier Breeze Cafe (Passu) - snacks with glacier views"
        ]
    },

    swat: {
        name: "Swat Valley",
        location: "Khyber Pakhtunkhwa",
        category: "valley",
        image: PHOTO_SWAT,
        description: "Swat, often called the Switzerland of Pakistan, is known for its green valleys, rivers, forests and beautiful mountain scenery. Towns like Mingora, Malam Jabba, Madyan, Bahrain and Kalam each offer a different mix of nature, history and Gandhara heritage.",
        bestTime: "Best time to visit: April to October. Winter brings snow in Malam Jabba and Kalam.",
        activities: "Activities: Sightseeing, Malam Jabba chairlift and skiing, Buddhist site visits, riverside dining, nature walks and photography.",
        tip: "Tip: Check road and weather updates before heading to Kalam, as heavy rain can affect the route.",
        culture: "Swat is a land of Pashtun culture with deep traces of Gandhara Buddhism. Pashto is the main language. The tradition of Melmastia (hospitality), Swati embroidery, woodcarving and the local jirga system are very strong. Ancient Buddhist stupas and rock carvings sit side by side with old mosques and bazaars.",
        people: "Swatis are warm hosts, proud of their land and very respectful to guests. Dress is usually shalwar kameez with a woollen cap or pakol.",
        food: "Chapli kebab, fresh river trout, Kabuli pulao, Dumpukht and kehwa (green tea).",
        hotels: [
            "Serena Hotel Swat (Saidu Sharif) - upscale stay near Mingora",
            "Swat Continental Hotel (Mingora) - city comfort and good service",
            "Hotel One Swat (Mingora) - branded chain (please confirm it is open)",
            "Riverside resorts in Madyan, Bahrain and Kalam - mid-range options"
        ],
        restaurants: [
            "Swat Trout Fish Point (Madyan) - fresh river trout",
            "Bahrain riverside restaurants - dining beside the river",
            "Chapli kebab shops (Mingora) - local street flavour"
        ]
    },

    skardu: {
        name: "Skardu",
        location: "Gilgit-Baltistan",
        category: "mountain",
        image: PHOTO_SKARDU,
        description: "Skardu offers dramatic mountain landscapes, beautiful lakes and unforgettable views. It is the gateway to K2, Broad Peak and the Deosai Plains, and has attractions such as Shangrila Lake, Sheosar Lake and the Kachura Lakes.",
        bestTime: "Best time to visit: May to September. Deosai is usually open only in summer.",
        activities: "Activities: Sightseeing, lake visits, Deosai National Park, Shigar Fort, cold desert jeep rides and photography.",
        tip: "Tip: Keep extra days for Deosai and Shigar, because flights to Skardu depend heavily on weather.",
        culture: "Baltistan is called Little Tibet because of its cultural link with Tibet and Central Asia. Balti, a Tibetan-related language, is widely spoken. The region has beautiful wooden mosques such as Chaqchan and Amburik, and old forts like Kharpocho and Shigar.",
        people: "Baltis are strong, patient and resilient, living in a tough mountain climate. They are famous as porters and guides for K2 expeditions and are very welcoming to travellers.",
        food: "Balti Mamtu (dumplings), Khar-Khar, Balay, butter tea (Gur Gur Chai) and apricot oil.",
        hotels: [
            "Serena Shigar Fort (Shigar) - heritage luxury stay",
            "Shangrila Resort (Lower Kachura Lake) - iconic lakeside resort",
            "Serena Khaplu Palace (Khaplu) - restored palace hotel",
            "K2 Motel (Skardu) - budget friendly"
        ],
        restaurants: [
            "Cafe de Skardu - local and continental meals",
            "Shangrila Resort Restaurant - lakeside dining",
            "Balti Food Point (Skardu Bazaar) - traditional Balti cuisine"
        ]
    },

    fairy: {
        name: "Fairy Meadows",
        location: "Gilgit-Baltistan",
        category: "mountain",
        image: PHOTO_FAIRY,
        description: "Fairy Meadows is a beautiful mountain destination known for its green landscape and spectacular views of Nanga Parbat, the ninth highest mountain in the world. You reach it by a famous jeep ride to Tato Village followed by a trek through pine forests.",
        bestTime: "Best time to visit: June to September.",
        activities: "Activities: Guided hiking, camping, Beyal Camp trek, Nanga Parbat views and sightseeing.",
        tip: "Tip: The jeep road is thrilling but narrow. Use experienced local drivers only and travel light.",
        culture: "The area is close to Chilas and Diamer, where Shina-speaking communities live. Life is simple and built around herding, farming and summer tourism. Families often move up to the high meadows during the warm months.",
        people: "Local hosts and porters are hardy, helpful and good with trekkers. Expect basic but sincere hospitality.",
        food: "Daal chawal, chicken karahi, fresh chapati and tea with butter.",
        hotels: [
            "Fairy Meadows Cottages - wooden huts with Nanga Parbat views",
            "Raikot Sarai - popular mountain lodge",
            "PTDC Motel Chilas - stay here the night before the jeep ride"
        ],
        restaurants: [
            "Raikot Sarai dining hall - hot meals after the hike",
            "Tea shops at Tato Village - quick food and chai"
        ]
    },

    kumrat: {
        name: "Kumrat Valley",
        location: "Upper Dir, Khyber Pakhtunkhwa",
        category: "valley",
        image: PHOTO_KUMRAT,
        description: "Kumrat is a green, forested valley on the Panjkora River with deodar forests, meadows, waterfalls and snow-capped peaks. It is known for Jahaz Banda, Katora Lake and riverside campsites.",
        bestTime: "Best time to visit: May to October.",
        activities: "Activities: Camping, bonfire nights, Jahaz Banda hike, Katora Lake trek, riverside walks and photography.",
        tip: "Tip: The road beyond Thal is rough, so a 4x4 jeep is recommended. Mobile signal is weak.",
        culture: "Kumrat lies in Dir Kohistan, where Pashto and Kohistani languages are spoken. Villages follow traditional mountain life with wooden houses, terrace farming and livestock. Respect for guests is central to daily life.",
        people: "People of Dir are simple, religious, strong and very helpful. Many families run small camps and guesthouses for tourists.",
        food: "Roasted trout, chapli kebab, fresh naan and pink tea.",
        hotels: [
            "Kumrat riverside camps and huts - the most common stay",
            "Dir and Thal guesthouses - budget stays on the way",
            "Serena Hotel Swat or Pearl-Continental Peshawar - nearest branded hotels for a city base"
        ],
        restaurants: [
            "Kumrat river camp kitchens - grilled trout and BBQ",
            "Thal bazaar hotels - local meals before the final stretch"
        ]
    },

    saif: {
        name: "Lake Saif-ul-Muluk",
        location: "Kaghan Valley, Khyber Pakhtunkhwa",
        category: "lake",
        image: PHOTO_SAIF,
        description: "Lake Saif-ul-Muluk is a glacial lake at about 3,224 metres, with Malika Parbat reflected on its calm water. It is linked to the folk story of Prince Saif-ul-Muluk and the fairy Badri Jamala.",
        bestTime: "Best time to visit: June to September. The lake can stay partly frozen early in summer.",
        activities: "Activities: Jeep ride from Naran, pony ride, boating and photography.",
        tip: "Tip: Start early in the morning for clear reflections and fewer crowds.",
        culture: "Kaghan is a Hindko, Pashto and Gujjar region. Gujjar herders move with their animals to summer pastures, and their wooden huts are a common sight. The love story of Saif-ul-Muluk, told in Sufi poetry by Mian Muhammad Bakhsh, is part of local identity.",
        people: "People are hardworking and cheerful, depending on tourism and livestock. Gujjar families are known for dairy products and a simple, welcoming way of life.",
        food: "Fresh trout, lamb karahi, makki roti with saag, lassi and butter.",
        hotels: [
            "Hotel One Naran - branded chain (please confirm availability)",
            "PTDC Motel Naran - government-run, good location",
            "Pine Park Hotel (Naran) - mid-range",
            "Hotels in Shogran - alternative base with Siri Paye views"
        ],
        restaurants: [
            "Naran Bazaar Trout Point - fresh trout",
            "Riverside restaurants in Naran - BBQ and karahi",
            "Tea stalls at Babusar Top - chai with a view"
        ]
    },

    mahodand: {
        name: "Mahodand Lake",
        location: "Usho Valley, Swat",
        category: "lake",
        image: PHOTO_MAHODAND,
        description: "Mahodand, the Lake of Fishes, is a beautiful glacial lake surrounded by pine forests and meadows, about 40 km from Kalam. The journey through Usho Valley, with its waterfalls and wild scenery, is as memorable as the lake.",
        bestTime: "Best time to visit: June to September. The road usually closes in winter.",
        activities: "Activities: Jeep safari from Kalam, boating, trout fishing, camping and photography.",
        tip: "Tip: Hire a 4x4 jeep with a local driver in Kalam. The track can be bumpy and sometimes blocked by landslides.",
        culture: "Upper Swat has Pashto and Gawri (Kohistani) speaking communities. People preserve wooden architecture, handmade shawls and embroidered caps. Summer grazing and tourism are the main livelihoods.",
        people: "Local people are friendly, tough and used to cold mountain life. Jeep drivers and guides in Kalam are experienced and knowledgeable.",
        food: "Trout fish, chicken karahi, local bread, walnut sweets and kehwa tea.",
        hotels: [
            "PTDC Motel Kalam - government motel with river views",
            "Riverside hotels in Kalam - local resorts",
            "Serena Hotel Swat or Hotel One Swat - nearest branded hotels (base in Mingora)"
        ],
        restaurants: [
            "Kalam Bazaar restaurants - trout and BBQ",
            "Riverside cafes in Kalam - chai and snacks by the Swat River"
        ]
    },

    neelum: {
        name: "Neelum Valley",
        location: "Azad Kashmir",
        category: "valley",
        image: PHOTO_NEELUM,
        description: "Neelum Valley follows the turquoise Neelum River through Keran, Sharda, Kel and Arang Kel. Waterfalls, pine hills and small villages make it a favourite for peaceful nature trips.",
        bestTime: "Best time to visit: April to October. Autumn brings golden chinar leaves.",
        activities: "Activities: Scenic drives, Arang Kel cable car and hike, Ratti Gali Lake trek, riverside camping and photography.",
        tip: "Tip: Carry your CNIC. Some areas have security checks and weather can change quickly.",
        culture: "Kashmiri culture mixes Kashmiri, Pahari and Hindko traditions. Shawls, woodcarving, papier-mache and embroidered pherans are well known. The ancient Sharda Peeth ruins show the region's old learning heritage.",
        people: "Kashmiris are gentle, polite and hospitable, and take great pride in serving noon chai and meals to guests.",
        food: "Noon chai (pink tea), Gushtaba, Rista, Dum Aloo and fresh river trout.",
        hotels: [
            "Pearl-Continental Muzaffarabad - main branded hotel at the valley entrance",
            "AJK tourism motels at Keran, Sharda and Kel - basic stays",
            "Riverside cottages in Keran and Sharda - mid-range"
        ],
        restaurants: [
            "Keran riverside restaurants - trout and BBQ",
            "Sharda bazaar hotels - local meals",
            "Cafes in Muzaffarabad - good meals before entering the valley"
        ]
    },

    hingol: {
        name: "Hingol National Park",
        location: "Makran Coast, Balochistan",
        category: "park",
        image: PHOTO_HINGOL,
        description: "Hingol is Pakistan's largest national park, stretching along the Makran Coastal Highway. It is famous for rock formations like the Princess of Hope and the Sphinx of Balochistan, Kund Malir beach, mud volcanoes and the Hinglaj Mata temple.",
        bestTime: "Best time to visit: October to March. Summer is extremely hot.",
        activities: "Activities: Makran Coastal Highway road trip, Kund Malir beach, mud volcano visit, wildlife watching and photography.",
        tip: "Tip: Travel in a group with enough fuel, water and snacks, because services are limited. Check security conditions before going.",
        culture: "The area belongs to the Makran region, home to Baloch and Brahui communities. Baloch culture values honour, hospitality (Mehman Nawazi), oral poetry and music. Fishing, date farming and camel rearing are common livelihoods. Hindu pilgrims visit Hinglaj Mata every year.",
        people: "The Baloch are known for loyalty, bravery and generous hospitality, even in remote areas with few resources.",
        food: "Sajji (roasted lamb or chicken), Dampokht, fresh fish, Khaddi kebab and dates.",
        hotels: [
            "Pearl-Continental Gwadar - nearest major branded hotel",
            "Karachi hotels such as Pearl-Continental, Avari Towers and Marriott - common start point",
            "Guesthouses at Kund Malir and Ormara - simple stays"
        ],
        restaurants: [
            "Roadside dhabas at Kund Malir - fresh fish and tea",
            "Seafood restaurants in Ormara and Gwadar - fresh catch",
            "Restaurants in Lasbela town - sajji and BBQ"
        ]
    },

    islamabad: {
        name: "Islamabad",
        location: "Islamabad Capital Territory",
        category: "city",
        image: PHOTO_ISB,

        description: "Islamabad is Pakistan's modern green capital at the foot of the Margalla Hills. Faisal Mosque, Pakistan Monument, Daman-e-Koh, Lok Virsa Museum and Rawal Lake make it a clean and relaxing city to explore.",
        bestTime: "Best time to visit: October to April. July and August bring heavy monsoon rain.",
        activities: "Activities: Faisal Mosque, Margalla Hills hiking, Daman-e-Koh and Monal views, Lok Virsa Museum, Saidpur Village and shopping.",
        tip: "Tip: Visit Monal or Daman-e-Koh around sunset for the best city views.",
        culture: "Islamabad is a planned city where people from all provinces live, so Urdu, Punjabi, Pashto, Sindhi, Balochi and many other languages are heard. The nearby Potohar plateau adds its own traditions, and art galleries, literature festivals and Saidpur Village show the cultural side of the capital.",
        people: "Residents are generally educated, cosmopolitan and polite, with a fast professional lifestyle but an easy love for tea, hills and picnics.",
        food: "Chapli kebab, Peshawari karahi, nihari, BBQ and chai with chaat.",
        hotels: [
            "Islamabad Serena Hotel - five-star luxury near the Diplomatic Enclave",
            "Islamabad Marriott Hotel - well known, Margalla views",
            "Ramada by Wyndham Islamabad - modern business hotel",
            "Envoy Continental Hotel - mid-range alternative"
        ],
        restaurants: [
            "The Monal - hilltop dining with city views",
            "Savour Foods - famous pulao and BBQ",
            "Des Pardes (F-7) - traditional Pakistani cuisine",
            "Chaaye Khana - tea and snacks"
        ]
    },

    lahore: {
        name: "Lahore",
        location: "Punjab",
        category: "city",
        image: PHOTO_LAHORE,
        description: "Lahore is the cultural capital of Pakistan, a city of Mughal grandeur, gardens and food. Badshahi Mosque, Lahore Fort, Shalimar Gardens, Wazir Khan Mosque and the Walled City show centuries of history in one place.",
        bestTime: "Best time to visit: October to March. Summers are very hot.",
        activities: "Activities: Walled City walk, Badshahi Mosque and Lahore Fort, Wagah Border ceremony, Food Street evening and Anarkali shopping.",
        tip: "Tip: Reach Wagah Border early to get good seats for the ceremony.",
        culture: "Lahore is the heart of Punjabi culture, with Sufi music, qawwali, poetry, truck art and festivals like Mela Chiraghan. Mughal and Sikh architecture, colourful bazaars and old havelis give the city a living history. Urdu and Punjabi are the main languages.",
        people: "Lahoris are famous for being lively, humorous, food-loving and generous, and are very proud of their city.",
        food: "Lahori chargha, siri paye, Butt karahi, haleem, lassi, falooda and kulfi.",
        hotels: [
            "Pearl-Continental Lahore - five-star hotel on Mall Road",
            "Avari Lahore - heritage-style luxury hotel",
            "Nishat Hotel - modern luxury hotel",
            "Ramada by Wyndham Lahore Gulberg - business and mid-range stay"
        ],
        restaurants: [
            "Cooco's Den (Fort Road Food Street) - rooftop dining facing Badshahi Mosque",
            "Haveli Restaurant - traditional Punjabi dining",
            "Butt Karahi - famous karahi",
            "Bundu Khan - BBQ and local favourites"
        ]
    }
};


const cardContainer = document.getElementById("destinationCards");

if (cardContainer) {


    Object.keys(destinations).forEach(function (key) {

        const place = destinations[key];        // the box for this key

        // Template literal: text inside `backticks`. ${...} inserts a value.
        cardContainer.innerHTML += `
            <div class="card destination-card" data-category="${place.category}">
                <img src="${place.image}?w=800" alt="${place.name}">
                <div class="card-info">
                    <h3>${place.name}</h3>
                    <p>${place.location}</p>
                    <a href="details.html?place=${key}">Explore →</a>
                </div>
            </div>
        `;
    });

    // ---- STEP 2: find the things we need on the page ----
    const searchInput  = document.getElementById("searchInput");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const allCards     = document.querySelectorAll(".destination-card");
    const noResults    = document.getElementById("noResults");

    let selectedCategory = "all";    // remembers which filter button is active

    // ---- STEP 3: one function that decides which cards to show ----
    function filterDestinations() {
        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        allCards.forEach(function (card) {
            // all the text a visitor might search for (name + location)
            const cardText = card.textContent.toLowerCase();
            const category = card.dataset.category;

            const matchesSearch   = cardText.includes(searchText);
            const matchesCategory = (selectedCategory === "all" || category === selectedCategory);

            if (matchesSearch && matchesCategory) {
                card.classList.remove("hidden");   // show
                visibleCount++;
            } else {
                card.classList.add("hidden");      // hide (style.css has .hidden)
            }
        });

        // show the "No destinations found" message only when 0 cards are visible
        noResults.style.display = (visibleCount === 0) ? "block" : "none";
    }

    // ---- STEP 4: run the function when the visitor types or clicks ----
    searchInput.addEventListener("input", filterDestinations);

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            // remove "active" from all buttons, then add it to the clicked one
            filterButtons.forEach(function (btn) { btn.classList.remove("active"); });
            button.classList.add("active");

            selectedCategory = button.dataset.filter;   // e.g. "lake"
            filterDestinations();
        });
    });
}




const placeNameElement = document.getElementById("placeName");

if (placeNameElement) {

    // 1) Read "hunza" from the link
    const params = new URLSearchParams(window.location.search);
    const key = params.get("place");

    // 2) Find that box in our data
    const p = destinations[key];

    // A small helper: put text into the element with the given id
    function setText(id, text) {
        document.getElementById(id).textContent = text;
    }

    // A small helper: turn a list into <li> items
    // .map() makes one <li> for each item, .join("") glues them together
    function setList(id, items) {
        document.getElementById(id).innerHTML =
            items.map(function (item) { return "<li>" + item + "</li>"; }).join("");
    }

    if (p) {
        document.title = p.name + " | Roamly";   // browser tab title

        setText("placeName", p.name);
        setText("placeLocation", p.location + ", Pakistan");
        setText("placeDescription", p.description);
        setText("bestTime", p.bestTime);
        setText("activities", p.activities);
        setText("tip", p.tip);
        setText("culture", p.culture);
        setText("people", p.people);
        setText("food", p.food);

        setList("hotels", p.hotels);
        setList("restaurants", p.restaurants);

        const image = document.getElementById("placeImage");
        image.src = p.image + "?w=1200";
        image.alt = p.name;

    } else {
        // the link had a wrong or missing place name
        setText("placeName", "Destination not found");
        setText("placeLocation", "");
        setText("placeDescription", "Please return to the destinations page and select a place.");
    }
}