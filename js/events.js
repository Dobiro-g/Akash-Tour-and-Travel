/* ==========================================================================
   AKASH TRAVEL — Upcoming Travel Events Data, Filtering & Detail Modal
   Edit the AKASH_EVENTS array below to update trips, dates, prices, and seats.
   ========================================================================== */

(function () {
  'use strict';

  const MONTH_NAMES = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  function parseDateParts(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return null;
    const match = dateStr.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (!match) return null;
    const year = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const day = parseInt(match[3], 10);
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return {
      year: year,
      month: month,
      day: day,
      monthName: MONTH_NAMES[month - 1],
    };
  }

  function formatWrittenDate(dateStr) {
    const parts = parseDateParts(dateStr);
    if (!parts) return dateStr || '';
    return parts.monthName + ' ' + parts.day + ', ' + parts.year;
  }

  function formatWrittenDateRange(departureStr, returnStr) {
    const start = parseDateParts(departureStr);
    const end = parseDateParts(returnStr);
    if (!start && !end) return '';
    if (start && !end) return formatWrittenDate(departureStr);
    if (!start && end) return formatWrittenDate(returnStr);

    if (start.year === end.year && start.month === end.month) {
      if (start.day === end.day) {
        return start.monthName + ' ' + start.day + ', ' + start.year;
      }
      return start.monthName + ' ' + start.day + '–' + end.day + ', ' + start.year;
    }

    if (start.year === end.year) {
      return (
        start.monthName +
        ' ' +
        start.day +
        ' – ' +
        end.monthName +
        ' ' +
        end.day +
        ', ' +
        start.year
      );
    }

    return (
      start.monthName +
      ' ' +
      start.day +
      ', ' +
      start.year +
      ' – ' +
      end.monthName +
      ' ' +
      end.day +
      ', ' +
      end.year
    );
  }

  const AKASH_EVENTS = [
    {
      id: 'evt-doho-awash-dec',
      title: 'Doho Lodge Awash Park',
      destination: 'Doho Lodge Awash Park',
      category: 'Adventure Trips',
      departureDate: '2026-12-12',
      returnDate: '2026-12-16',
      days: 5,
      price: '12,000 ETB',
      availableSeats: 5,
      image: 'assets/aistudio/photo_2026-12-07_01-07-06_a03d357b.jpg',
      isPoster: true,
      description:
        'Experience natural geothermal hot springs, dramatic Awash Falls gorge views, and savannah wildlife game drives at Doho Lodge in Awash National Park.',
      itinerary: [
        'Day 1: Morning drive from Addis Ababa to Awash National Park & Doho Lodge thermal pool check-in',
        'Day 2: Early morning savannah game drive for Beisa oryx, kudu & birdlife followed by hot spring soak',
        'Day 3: Guided excursion to dramatic Awash Falls gorge & Fantale volcanic crater slopes',
        'Day 4: Kereyu cultural encounter, lakeside relaxation & sunset lodge bonfire dinner',
        'Day 5: Sunrise mineral spring swim, breakfast, and scenic return drive to Addis Ababa',
      ],
      included: 'Round-trip transport from Addis Ababa, Doho Lodge stay, thermal pool access, park entry, game drives & meals',
    },
    {
      id: 'evt-wenchi-weekend',
      title: 'Wenchi Crater Lake Weekend Escape',
      destination: 'Wenchi Crater Lake',
      category: 'Weekend Getaways',
      departureDate: '2026-12-19',
      returnDate: '2026-12-20',
      days: 2,
      price: '6,800 ETB',
      availableSeats: 8,
      image: 'assets/aistudio/photo_2026-12-07_00-31-44_6ae98bea.jpg',
      isPoster: true,
      description:
        'A refreshing two-day escape from Addis Ababa with crater descent hiking, dugout canoe island crossing, lakeside coffee ceremony, and campfire.',
      itinerary: [
        'Day 1: Early departure from Addis Ababa, crater rim briefing & hike down to lakeshore',
        'Day 1 Afternoon: Wooden canoe trip to Cherkos Monastery & sunset campfire dinner',
        'Day 2: Hot springs valley walk, horseback ride option & return to Addis Ababa',
      ],
      included: 'Round-trip minibus from Addis Ababa, eco-lodge tent, local community guides, boat fee, 4 meals',
    },
    {
      id: 'evt-danakil-newyear',
      title: 'Danakil & Erta Ale Lava Expedition',
      destination: 'Danakil Depression',
      category: 'Adventure Trips',
      departureDate: '2026-12-28',
      returnDate: '2026-12-31',
      days: 4,
      price: '34,000 ETB',
      availableSeats: 3,
      image: 'assets/aistudio/1796590461095_d7115361.jpg',
      isPoster: true,
      description:
        'Ring in the new year in Earth’s most extraordinary volcanic desert: Dallol neon salt terraces, Lake Asale salt plains, and Erta Ale crater.',
      itinerary: [
        'Day 1: Semera arrival, 4x4 drive across Afar desert toward Erta Ale base camp',
        'Day 2: Sunrise crater rim views, afternoon transfer to Hamed Ela salt village',
        'Day 3: Dawn exploration of Dallol sulfur pools & Lake Asale sunset reflection',
        'Day 4: Salt caravan observation and return transfer to Semera Airport',
      ],
      included: '4x4 Land Cruisers, Afar local guides & scouts, desert cook, mattresses, bottled water & meals',
    },
    {
      id: 'evt-lalibela-genna',
      title: 'Lalibela Heritage & Highlands Tour',
      destination: 'Lalibela',
      category: 'Cultural Tours',
      departureDate: '2027-01-05',
      returnDate: '2027-01-08',
      days: 4,
      price: '26,400 ETB',
      availableSeats: 2,
      image: 'src/assets/images/dest_lalibela_churches_1795945450704.jpg',
      description:
        'Experience Ethiopian Christmas (Genna) week in Lalibela with guided tours of the eleven rock-hewn churches and Asheton Maryam mountain hike.',
      itinerary: [
        'Day 1: Arrival in Lalibela & Northwestern cluster including Bete Medhane Alem',
        'Day 2: Bete Giyorgis dawn visit & Southeastern monolithic churches',
        'Day 3: Morning trek up to Asheton Maryam cliff monastery & local coffee tasting',
        'Day 4: Yemrehanna Kristos cave church visit and departure transfer',
      ],
      included: 'Boutique highland hotel, certified cultural historian guide, church entrance passes, breakfasts & dinners',
    },
    {
      id: 'evt-harar-group',
      title: 'Harar Walled City & Coffee Trail',
      destination: 'Harar',
      category: 'Group Travel',
      departureDate: '2027-01-15',
      returnDate: '2027-01-17',
      days: 3,
      price: '16,500 ETB',
      availableSeats: 7,
      image: 'assets/aistudio/photo_2026-12-07_01-34-55_fafed504.jpg',
      isPoster: true,
      description:
        'A vibrant small-group cultural journey through UNESCO-listed Harar Jugol, historic spice markets, traditional Adere homes, and evening hyena feeding.',
      itinerary: [
        'Day 1: Dire Dawa arrival, scenic ridge transfer to Harar & evening hyena tradition',
        'Day 2: Jugol old town walking tour, Arthur Rimbaud Museum & basketry workshops',
        'Day 3: Harar Mocha coffee roasting farm visit and afternoon return',
      ],
      included: 'Heritage guesthouse stay, Harari cultural guide, all entry fees, group transport & tasting',
    },
    {
      id: 'evt-bale-wildlife',
      title: 'Bale Wolves & Harenna Cloud Forest',
      destination: 'Bale Mountains',
      category: 'Adventure Trips',
      departureDate: '2027-01-22',
      returnDate: '2027-01-26',
      days: 5,
      price: '29,200 ETB',
      availableSeats: 6,
      image: 'assets/aistudio/photo_2026-12-07_01-21-14_8b215b43.jpg',
      isPoster: true,
      description:
        'Track the rare Ethiopian wolf across the 4,000m Sanetti Plateau and hike beneath giant bamboo and moss-draped trees in Harenna Forest.',
      itinerary: [
        'Day 1: Drive south via Rift Valley to Dinsho Park HQ & Gaysay Valley wildlife walk',
        'Day 2: Sanetti Plateau wolf-tracking excursion & Tullu Dimtu ascent',
        'Day 3: Descend into misty Harenna Cloud Forest waterfall trails',
        'Day 4: Sof Omar limestone caves cultural & geological day trip',
        'Day 5: Return journey through Arsi highlands to Addis Ababa',
      ],
      included: '4x4 expedition vehicle, wildlife specialist guide, eco-lodge stays, park permits & full meals',
    },
    {
      id: 'evt-langano-weekend',
      title: 'Lake Langano & Flamingos Retreat',
      destination: 'Lake Langano',
      category: 'Weekend Getaways',
      departureDate: '2027-01-30',
      returnDate: '2027-02-01',
      days: 3,
      price: '9,400 ETB',
      availableSeats: 10,
      image: 'assets/aistudio/photo_2026-12-07_00-15-44_d62a6c71.jpg',
      isPoster: true,
      description:
        'Unwind along golden Rift Valley shores with kayaking, beach bonfires, and morning wildlife drives through Abijatta-Shalla National Park.',
      itinerary: [
        'Day 1: Addis Ababa departure via Ziway wetlands, lakeside check-in & sunset swim',
        'Day 2: Morning flamingo & hot-springs excursion at Abijatta-Shalla; afternoon kayaking',
        'Day 3: Guided acacia birdwalk, late brunch, and afternoon return to Addis',
      ],
      included: 'Private group coach, lakeside cottage accommodation, kayaking gear, park fees & meals',
    },
    {
      id: 'evt-arbaminch-south',
      title: 'Arba Minch Lakes & Dorze Culture Group',
      destination: 'Arba Minch',
      category: 'Group Travel',
      departureDate: '2027-02-11',
      returnDate: '2027-02-14',
      days: 4,
      price: '21,900 ETB',
      availableSeats: 4,
      image: 'assets/aistudio/photo_2026-12-07_00-52-42_d902705d.jpg',
      isPoster: true,
      description:
        'Combine a Lake Chamo wildlife boat safari, Nechisar savannah walk, and an authentic highland stay among the bamboo huts of the Dorze weavers.',
      itinerary: [
        'Day 1: Arrival in Arba Minch, Bridge of God sunset viewpoint & lodge welcome dinner',
        'Day 2: Lake Chamo morning boat safari & afternoon Nechisar National Park',
        'Day 3: Ascent to Dorze village for weaving demonstrations & traditional music',
        'Day 4: Forty Springs forest morning walk and return transfer',
      ],
      included: 'Lodge accommodation overlooking Twin Lakes, private boat charter, local guide & transport',
    },
  ];

  window.AkashDates = {
    formatDate: formatWrittenDate,
    formatRange: formatWrittenDateRange,
  };
  window.AKASH_EVENTS = AKASH_EVENTS;

  function renderEventsPage() {
    const grid = document.getElementById('events-grid');
    if (!grid) return;

    const categoryBtns = document.querySelectorAll('[data-event-category]');
    const destSelect = document.getElementById('event-destination-filter');
    const countLabel = document.getElementById('events-count-label');
    const detailModal = document.getElementById('event-detail-modal');
    const detailClose = document.getElementById('evt-detail-close');

    let activeCategory = 'All';
    let activeDestination = 'All';

    if (destSelect) {
      const uniqueDestinations = [];
      AKASH_EVENTS.forEach(function (ev) {
        if (uniqueDestinations.indexOf(ev.destination) === -1) {
          uniqueDestinations.push(ev.destination);
        }
      });
      uniqueDestinations.forEach(function (destName) {
        const opt = document.createElement('option');
        opt.value = destName;
        opt.textContent = destName;
        destSelect.appendChild(opt);
      });
    }

    function applyFilters() {
      const filtered = AKASH_EVENTS.filter(function (ev) {
        const matchCat =
          activeCategory === 'All' || ev.category === activeCategory;
        const matchDest =
          activeDestination === 'All' || ev.destination === activeDestination;
        return matchCat && matchDest;
      });

      if (countLabel) {
        countLabel.textContent =
          filtered.length +
          (filtered.length === 1 ? ' upcoming departure' : ' upcoming departures');
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="empty-state">No upcoming departures match this filter combination. Try selecting "All Destinations" or another category.</div>';
        return;
      }

      grid.innerHTML = filtered
        .map(function (trip) {
          const formattedDates = formatWrittenDateRange(trip.departureDate, trip.returnDate);
          const frameClass = trip.isPoster ? 'image-frame card-media is-poster' : 'image-frame card-media';

          return (
            '<article class="card reveal is-visible">' +
            '<div class="' +
            frameClass +
            '" data-fallback="' +
            trip.title +
            '">' +
            '<img src="' +
            trip.image +
            '" alt="' +
            trip.title +
            '" referrerpolicy="no-referrer" loading="lazy">' +
            '</div>' +
            '<div class="card-body">' +
            '<div class="meta-line">' +
            '<span>' +
            trip.category +
            '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' +
            trip.days +
            ' Days</span>' +
            '</div>' +
            '<h3 class="card-title">' +
            trip.title +
            '</h3>' +
            '<p class="card-desc">' +
            trip.description +
            '</p>' +
            '<ul class="card-list">' +
            '<li><span class="card-list-label">Destination</span><span>' +
            trip.destination +
            '</span></li>' +
            '<li><span class="card-list-label">Dates</span><span>' +
            formattedDates +
            '</span></li>' +
            '<li><span class="card-list-label">Trip Price</span><strong class="tabular-nums">' +
            trip.price +
            '</strong></li>' +
            '</ul>' +
            '<div class="card-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-view-event="' +
            trip.id +
            '">Trip Details</button>' +
            '<button type="button" class="btn btn-primary btn-sm" ' +
            'data-book-trip data-event-id="' +
            trip.id +
            '" data-destination="' +
            trip.destination +
            '" data-event="' +
            trip.title +
            '" data-date="' +
            formattedDates +
            '">Book Seat</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    function openEventModal(eventId) {
      const trip = AKASH_EVENTS.find(function (ev) {
        return ev.id === eventId;
      });
      if (!trip || !detailModal) return;

      const formattedDates = formatWrittenDateRange(trip.departureDate, trip.returnDate);

      document.getElementById('ed-title').textContent = trip.title;
      document.getElementById('ed-meta').textContent =
        trip.destination +
        ' · ' +
        trip.category +
        ' · ' +
        formattedDates +
        ' (' +
        trip.days +
        ' Days)';
      const img = document.getElementById('ed-image');
      img.src = trip.image;
      img.alt = trip.title;
      const imgFrame = img.closest('.image-frame');
      if (imgFrame) {
        imgFrame.classList.toggle('is-poster', Boolean(trip.isPoster));
      }
      document.getElementById('ed-desc').textContent = trip.description;
      document.getElementById('ed-price').textContent = trip.price;
      const seatsEl = document.getElementById('ed-seats');
      if (seatsEl && seatsEl.parentElement) {
        seatsEl.parentElement.style.display = 'none';
      }
      document.getElementById('ed-included').textContent = trip.included;
      document.getElementById('ed-itinerary').innerHTML = trip.itinerary
        .map(function (step) {
          return '<li>' + step + '</li>';
        })
        .join('');

      const bookBtn = document.getElementById('ed-book-btn');
      bookBtn.setAttribute('data-event-id', trip.id);
      bookBtn.setAttribute('data-destination', trip.destination);
      bookBtn.setAttribute('data-event', trip.title);
      bookBtn.setAttribute('data-date', formattedDates);

      const waMsg = window.AkashBooking
        ? window.AkashBooking.buildMessage({
            customerName: 'Interested Traveler',
            destination: trip.destination,
            eventName: trip.title,
            travelDate: formattedDates + ' (' + trip.days + ' Days)',
            seats: '1',
          })
        : 'Hello Akash Travel! I want to book ' + trip.title;

      document.getElementById('ed-wa-direct').href =
        'https://wa.me/251717213487?text=' + encodeURIComponent(waMsg);
      document.getElementById('ed-tg-direct').href =
        'https://t.me/+251717213487?text=' + encodeURIComponent(waMsg);

      detailModal.hidden = false;
      document.body.style.overflow = 'hidden';
      detailClose.focus();
    }

    function closeEventModal() {
      if (!detailModal) return;
      detailModal.hidden = true;
      document.body.style.overflow = '';
    }

    categoryBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        categoryBtns.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        activeCategory = btn.getAttribute('data-event-category');
        applyFilters();
      });
    });

    if (destSelect) {
      destSelect.addEventListener('change', function () {
        activeDestination = destSelect.value;
        applyFilters();
      });
    }

    grid.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-view-event]');
      if (btn) {
        openEventModal(btn.getAttribute('data-view-event'));
      }
    });

    if (detailClose) detailClose.addEventListener('click', closeEventModal);
    if (detailModal) {
      detailModal.addEventListener('click', function (e) {
        if (e.target === detailModal) closeEventModal();
      });
      const edBookBtn = document.getElementById('ed-book-btn');
      if (edBookBtn) {
        edBookBtn.addEventListener('click', closeEventModal);
      }
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && detailModal && !detailModal.hidden) {
        closeEventModal();
      }
    });

    applyFilters();
  }

  document.addEventListener('DOMContentLoaded', renderEventsPage);
})();
