/* ==========================================================================
   AKASH TRAVEL — Destinations Catalog & Interactive Detail Modal
   ========================================================================== */

(function () {
  'use strict';

  const DESTINATIONS_DATA = [
    {
      id: 'doho-awash-park',
      name: 'Doho Lodge Awash Park',
      category: 'Lakes & Rift Valley',
      region: 'Awash National Park · Afar & Oromia Rift',
      duration: '2 to 5 Days',
      difficulty: 'Easy · Safari & Hot Springs',
      image: 'assets/aistudio/photo_2026-12-07_01-07-06_a03d357b.jpg',
      isPoster: true,
      summary:
        'Unwind beside natural hot springs and mineral infinity pools overlooking Awash National Park’s grassy wetlands and dramatic river gorge.',
      fullDescription:
        'Set on the edge of Awash National Park just a few hours east of Addis Ababa, Doho Lodge pairs natural geothermal hot springs with open savannah wildlife viewing. Enjoy morning game drives across acacia plains, dramatic canyon vistas at Awash Falls, and relaxing evenings soaking in warm mineral pools.',
      activities: [
        'Geothermal hot-spring swimming & natural mineral pools',
        'Awash National Park 4x4 game drives (Beisa oryx, kudu & baboons)',
        'Guided canyon excursion to roaring Awash River Falls',
        'Birdwatching across grassy Rift wetlands & acacia bushland',
      ],
      highlights: [
        'Cliffside eco-lodge overlooking natural hot springs and green plains',
        'Easy scenic drive from Addis Ababa along the Rift Valley corridor',
        'Over 450 recorded bird species and East African savannah wildlife',
      ],
    },
    {
      id: 'bale-mountains',
      name: 'Bale Mountains',
      category: 'Mountains & Trekking',
      region: 'Southeastern Highlands · Oromia Region',
      duration: '4 to 5 Days',
      difficulty: 'Moderate Trek & Safari',
      image: 'assets/aistudio/photo_2026-12-07_22-06-05_a8b0bf00.jpg',
      isPoster: true,
      summary:
        'Explore the Afro-alpine Sanetti Plateau and misty Harenna Cloud Forest—home to the endangered Ethiopian wolf and rare mountain nyala.',
      fullDescription:
        'Bale Mountains National Park protects Africa’s largest unbroken Afro-alpine habitat alongside the lush canopy of the Harenna Forest. From wildflower-covered moorlands at 4,000 meters to waterfall trails among bamboo groves, Bale offers unmatched wildlife encounters away from crowded routes.',
      activities: [
        'Ethiopian wolf tracking across the Sanetti Plateau',
        'Guided canopy walks in the Harenna Cloud Forest',
        'Tullu Dimtu summit excursion (4,377m)',
        'Birdwatching in Gaysay Grasslands',
      ],
      highlights: [
        'Highest all-weather road in Africa across Sanetti',
        'Endemic Mountain Nyala and Menelik’s Bushbuck sightings',
        'Cozy eco-lodge stays in Dinsho and Goba',
      ],
    },
    {
      id: 'wenchi-crater-lake',
      name: 'Wenchi Crater Lake',
      category: 'Lakes & Rift Valley',
      region: 'Central Highlands · 155 km West of Addis Ababa',
      duration: '1 to 2 Days',
      difficulty: 'Easy to Moderate Hike',
      image: 'src/assets/images/dest_wenchi_crater_1795945451108.jpg',
      summary:
        'Descend into a lush volcanic caldera to paddle traditional wooden canoes, ride highland horses, and visit an island monastery.',
      fullDescription:
        'Perched at 3,380 meters above sea level, Wenchi Crater Lake is Ethiopia’s premier highland weekend escape. Surrounded by terraced green slopes, hot mineral springs, and quiet footpaths, travelers hike or ride horses down to the lakeshore and cross by dugout canoe to Cherkos Monastery.',
      activities: [
        'Guided descent trek through terraced farmlands',
        'Traditional wooden boat crossing to Cherkos Island Monastery',
        'Horseback riding along crater ridges',
        'Natural hot-spring valley walk & honey tasting',
      ],
      highlights: [
        'Panoramic caldera rim views just 3 hours from Addis Ababa',
        'Community-run eco-tourism cooperative guides',
        'Fresh highland organic coffee ceremony by the lakeshore',
      ],
    },
    {
      id: 'arba-minch',
      name: 'Arba Minch',
      category: 'Lakes & Rift Valley',
      region: 'Southern Rift Valley · South Ethiopia',
      duration: '3 to 4 Days',
      difficulty: 'Easy · Nature & Culture',
      image: 'assets/aistudio/photo_2026-12-07_21-57-54_b38e4f55.jpg',
      isPoster: true,
      summary:
        'Cruise across Lake Chamo’s crocodile market, hike the Bridge of God between twin Rift lakes, and visit highland Dorze weavers.',
      fullDescription:
        'Meaning "Forty Springs," Arba Minch overlooks the vivid blue-and-ochre Twin Lakes of Abaya and Chamo separated by a dramatic volcanic ridge. Your expedition blends boat safaris alongside hippos and giant Nile crocodiles with cultural immersion in the bamboo-and-enset villages of the Dorze highlands.',
      activities: [
        'Boat safari on Lake Chamo to spot hippos and Nile crocodiles',
        'Nechisar National Park savannah game drive',
        'Dorze highland village weaving & false-banana bread demonstration',
        'Forty Springs forest nature walk',
      ],
      highlights: [
        'Sunset panorama overlooking the "Bridge of God" ridge',
        'Up-close wildlife boat excursion at Lake Chamo',
        'Authentic artisan textiles and local honey markets',
      ],
    },
    {
      id: 'harar',
      name: 'Harar',
      category: 'Culture & Heritage',
      region: 'Eastern Highlands · Harari Region',
      duration: '3 Days',
      difficulty: 'Easy · Cultural Immersion',
      image: 'assets/aistudio/photo_2026-12-07_22-08-54_2dd48cbf.jpg',
      isPoster: true,
      summary:
        'Wander the 368 vibrant alleyways of UNESCO-listed Harar Jugol, experience centuries-old basketry, and witness the famed evening hyena tradition.',
      fullDescription:
        'Encircled by 16th-century limestone walls, Harar Jugol is a living museum of Islamic-Ethiopian architecture, spice markets, and renowned single-origin coffee. Visitors step inside brightly painted traditional Adere homes, explore Arthur Rimbaud’s residence, and join the twilight hyena feeding ritual outside the old gates.',
      activities: [
        'Guided walking tour through the five ancient gates of Jugol',
        'Traditional Adere house museum & handwoven basketry visit',
        'Harari coffee roasting & spice market walk',
        'Evening wild hyena feeding ceremony with local keepers',
      ],
      highlights: [
        'UNESCO World Heritage walled city with 82 historic mosques',
        'Tasting world-famous Harar Mocha highland coffee',
        'Vibrant textiles, silversmithing, and architectural color',
      ],
    },
    {
      id: 'lalibela',
      name: 'Lalibela',
      category: 'Culture & Heritage',
      region: 'Lasta Mountains · Amhara Region',
      duration: '3 to 4 Days',
      difficulty: 'Easy to Moderate',
      image: 'src/assets/images/dest_lalibela_churches_1795945450704.jpg',
      summary:
        'Stand in awe before 12th-century monolithic churches carved straight down into living red volcanic stone—one of humanity’s architectural wonders.',
      fullDescription:
        'Carved downward from solid basaltic scoria over 800 years ago, the eleven rock-hewn churches of Lalibela remain active places of pilgrimage and quiet wonder. Beyond the iconic cruciform Bete Giyorgis, Akash Travel takes you up to the cliffside Asheton Maryam monastery for sunrise views across the Lasta peaks.',
      activities: [
        'Full guided circuit of Northern & Southeastern church clusters',
        'Sunrise mule or foot trek to Asheton Maryam cliff monastery',
        'Visit to Yemrehanna Kristos cave church',
        'Saturday highland market & traditional tej tasting',
      ],
      highlights: [
        'Iconic cruciform Bete Giyorgis carved from a single stone block',
        'Dawn chant ceremonies in candlelit rock chambers',
        'Scenic highland ridge views at 2,500 meters',
      ],
    },
    {
      id: 'lake-langano',
      name: 'Lake Langano',
      category: 'Lakes & Rift Valley',
      region: 'Oromia Rift Valley · 200 km South of Addis Ababa',
      duration: '2 to 3 Days',
      difficulty: 'Easy · Relax & Outdoors',
      image: 'assets/aistudio/photo_2026-12-07_22-02-15_bea9e22c.jpg',
      isPoster: true,
      summary:
        'Swim in warm copper-toned waters along sandy acacia beaches, kayak at sunrise, and pair your stay with Abijatta-Shalla National Park.',
      fullDescription:
        'As Ethiopia’s premier bilharzia-free swimming lake, Lake Langano is beloved for golden-amber sunsets, lakeside campfires, and peaceful Rift Valley birdlife. Just 3 hours south of Addis Ababa, it serves as a rejuvenating getaway with kayaking, cycling, and day trips to nearby flamingo-lined soda lakes.',
      activities: [
        'Swimming, kayaking, and lakeside campfire evenings',
        'Morning birdwatching walk beneath flat-top acacia groves',
        'Flamingo & hot-spring excursion to Abijatta-Shalla National Park',
        'Cliffside sunset picnics overlooking the Rift escarpment',
      ],
      highlights: [
        'Safe, warm mineral-rich waters for swimming all year',
        'Easy weekend road trip from Addis Ababa',
        'Over 400 recorded Rift Valley bird species nearby',
      ],
    },
    {
      id: 'danakil-depression',
      name: 'Danakil Depression',
      category: 'Extreme Expeditions',
      region: 'Afar Region · Northern Rift Triangle',
      duration: '3 to 4 Days',
      difficulty: 'Expedition · Hot Desert Terrain',
      image: 'src/assets/images/dest_danakil_depression_1795945450413.jpg',
      summary:
        'Journey 125 meters below sea level to witness surreal neon sulfur springs at Dallol, vast salt flats, and the glowing lava rim of Erta Ale.',
      fullDescription:
        'One of the lowest and most geologically dramatic landscapes on Earth, the Danakil Depression feels like walking on another planet. Traveling in seasoned 4x4 convoys with Afar local guides and armed scouts, Akash Travel leads you safely across Lake Asale’s endless salt mirror, the neon mineral terraces of Dallol, and Erta Ale volcano.',
      activities: [
        'Sunrise trek across Dallol’s hydrothermal acid & sulfur terraces',
        'Sunset reflection walk on Lake Asale salt flats with camel caravans',
        'Overnight desert expedition to Erta Ale volcanic crater rim',
        'Salt-block cutting observation with Afar miners',
      ],
      highlights: [
        'Neon yellow, emerald, and ochre mineral pools at Dallol',
        '4x4 convoy logistics with chilled hydration & desert camp cooks',
        'Sleeping under crystal-clear Afar desert stars',
      ],
    },
  ];

  function getUpcomingEventForDestination(destName) {
    const events = window.AKASH_EVENTS || [];
    return (
      events.find(function (ev) {
        return ev.destination.toLowerCase() === destName.toLowerCase();
      }) || null
    );
  }

  function formatUpcomingRange(trip) {
    if (!trip) return '';
    if (window.AkashDates && typeof window.AkashDates.formatRange === 'function') {
      return window.AkashDates.formatRange(trip.departureDate, trip.returnDate);
    }
    return trip.departureDate + ' to ' + trip.returnDate;
  }

  function createDestinationCardHTML(dest) {
    const upcoming = getUpcomingEventForDestination(dest.name);
    const scheduleText = upcoming
      ? formatUpcomingRange(upcoming)
      : 'See Upcoming Trips';
    const eventAttr = upcoming
      ? 'data-event-id="' +
        upcoming.id +
        '" data-destination="' +
        upcoming.destination +
        '" data-event="' +
        upcoming.title +
        '" data-date="' +
        scheduleText +
        '"'
      : 'data-destination="' + dest.name + '"';

    const frameClass = dest.isPoster ? 'image-frame card-media is-poster' : 'image-frame card-media';

    return (
      '<article class="card reveal is-visible" data-category="' +
      dest.category +
      '">' +
      '<div class="' +
      frameClass +
      '" data-fallback="' +
      dest.name +
      '">' +
      '<img src="' +
      dest.image +
      '" alt="' +
      dest.name +
      '" referrerpolicy="no-referrer" loading="lazy">' +
      '</div>' +
      '<div class="card-body">' +
      '<div class="meta-line">' +
      '<span>' +
      dest.category +
      '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' +
      dest.duration +
      '</span>' +
      '</div>' +
      '<h3 class="card-title">' +
      dest.name +
      '</h3>' +
      '<p class="card-desc">' +
      dest.summary +
      '</p>' +
      '<ul class="card-list">' +
      '<li><span class="card-list-label">Region</span><span>' +
      dest.region.split('·')[0].trim() +
      '</span></li>' +
      '<li><span class="card-list-label">Next Scheduled Trip</span><span>' +
      scheduleText +
      '</span></li>' +
      '</ul>' +
      '<div class="card-actions">' +
      '<button type="button" class="btn btn-outline btn-sm" data-view-destination="' +
      dest.id +
      '">View Details</button>' +
      '<button type="button" class="btn btn-primary btn-sm" data-book-trip ' +
      eventAttr +
      '>Book Upcoming Trip</button>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  function initDestinationsPage() {
    const grid = document.getElementById('destinations-grid');
    if (!grid) return;

    const filterBtns = document.querySelectorAll('[data-dest-filter]');
    const detailModal = document.getElementById('destination-detail-modal');
    const detailClose = document.getElementById('dest-detail-close');

    function renderGrid(category) {
      const items =
        !category || category === 'All'
          ? DESTINATIONS_DATA
          : DESTINATIONS_DATA.filter(function (d) {
              return d.category === category;
            });

      if (!items.length) {
        grid.innerHTML =
          '<div class="empty-state">No destinations found in this category.</div>';
        return;
      }

      grid.innerHTML = items.map(createDestinationCardHTML).join('');
    }

    function openDestinationDetail(destId) {
      const dest = DESTINATIONS_DATA.find(function (d) {
        return d.id === destId;
      });
      if (!dest || !detailModal) return;

      const upcoming = getUpcomingEventForDestination(dest.name);

      document.getElementById('dd-title').textContent = dest.name;
      document.getElementById('dd-meta').textContent =
        dest.region + ' · Recommended: ' + dest.duration + ' · ' + dest.difficulty;
      const img = document.getElementById('dd-image');
      img.src = dest.image;
      img.alt = dest.name;
      const imgFrame = img.closest('.image-frame');
      if (imgFrame) {
        imgFrame.classList.toggle('is-poster', Boolean(dest.isPoster));
      }
      document.getElementById('dd-description').textContent = dest.fullDescription;

      const formattedUpcomingDates = upcoming ? formatUpcomingRange(upcoming) : '';

      const upcomingBox = document.getElementById('dd-upcoming-info');
      if (upcomingBox) {
        upcomingBox.textContent = upcoming
          ? upcoming.title +
            ' · ' +
            formattedUpcomingDates +
            ' (' +
            upcoming.days +
            ' Days · ' +
            upcoming.price +
            ')'
          : 'Check Upcoming Trips for the next organizer-scheduled departure.';
      }

      document.getElementById('dd-activities').innerHTML = dest.activities
        .map(function (a) {
          return '<li>' + a + '</li>';
        })
        .join('');

      document.getElementById('dd-highlights').innerHTML = dest.highlights
        .map(function (h) {
          return '<li>' + h + '</li>';
        })
        .join('');

      const bookBtn = document.getElementById('dd-book-btn');
      if (upcoming) {
        bookBtn.setAttribute('data-event-id', upcoming.id);
        bookBtn.setAttribute('data-destination', upcoming.destination);
        bookBtn.setAttribute('data-event', upcoming.title);
        bookBtn.setAttribute('data-date', formattedUpcomingDates);
      } else {
        bookBtn.setAttribute('data-destination', dest.name);
      }

      const waMsg = window.AkashBooking
        ? window.AkashBooking.buildMessage({
            customerName: 'Interested Traveler',
            destination: upcoming ? upcoming.destination : dest.name,
            eventName: upcoming ? upcoming.title : dest.name + ' Upcoming Trip',
            travelDate: upcoming
              ? formattedUpcomingDates + ' (' + upcoming.days + ' Days)'
              : 'Next Scheduled Departure',
            seats: '1',
          })
        : 'Hello Akash Travel! I want to book ' + dest.name;

      document.getElementById('dd-wa-direct').href =
        'https://wa.me/251717213487?text=' + encodeURIComponent(waMsg);
      document.getElementById('dd-tg-direct').href =
        'https://t.me/+251717213487?text=' + encodeURIComponent(waMsg);

      detailModal.hidden = false;
      document.body.style.overflow = 'hidden';
      detailClose.focus();
    }

    function closeDestinationDetail() {
      if (!detailModal) return;
      detailModal.hidden = true;
      document.body.style.overflow = '';
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        renderGrid(btn.getAttribute('data-dest-filter'));
      });
    });

    grid.addEventListener('click', function (e) {
      const viewBtn = e.target.closest('[data-view-destination]');
      if (viewBtn) {
        openDestinationDetail(viewBtn.getAttribute('data-view-destination'));
      }
    });

    if (detailClose) {
      detailClose.addEventListener('click', closeDestinationDetail);
    }

    if (detailModal) {
      detailModal.addEventListener('click', function (e) {
        if (e.target === detailModal) closeDestinationDetail();
      });

      const modalBookBtn = document.getElementById('dd-book-btn');
      if (modalBookBtn) {
        modalBookBtn.addEventListener('click', function () {
          closeDestinationDetail();
        });
      }
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && detailModal && !detailModal.hidden) {
        closeDestinationDetail();
      }
    });

    renderGrid('All');
  }

  window.AKASH_DESTINATIONS = DESTINATIONS_DATA;
  document.addEventListener('DOMContentLoaded', initDestinationsPage);
})();
