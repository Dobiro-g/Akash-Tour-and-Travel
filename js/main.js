/* ==========================================================================
   AKASH TRAVEL — Shared JavaScript Utilities
   Mobile navigation, scroll animations, back-to-top, WhatsApp/Telegram booking
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-enhanced');

  const AKASH_CONFIG = {
    whatsappNumber: '251717213487',
    telegramHandle: '+251717213487',
    instagramUrl: 'https://www.instagram.com/akash.travel',
    tiktokUrl: 'https://www.tiktok.com/@akash_adventures',
    whatsappBase: 'https://wa.me/251717213487',
    telegramBase: 'https://t.me/+251717213487',
  };

  function buildBookingMessage(details) {
    const name = (details.customerName || '').trim() || 'Traveler';
    const destination = details.destination || 'Ethiopia Tour';
    const eventName = details.eventName || 'Upcoming Akash Travel Event';
    const travelDate = details.travelDate || 'Scheduled Departure';
    const seats = details.seats || '1';

    return [
      'Hello Akash Travel!',
      'I would like to book a seat for this upcoming trip event:',
      '',
      'Customer Name: ' + name,
      'Upcoming Trip Event: ' + eventName,
      'Destination: ' + destination,
      'Event Travel Dates (Fixed): ' + travelDate,
      'Number of Seats Requested: ' + seats,
      '',
      'Please share availability and next steps. Thank you!',
    ].join('\n');
  }

  function formatDateRangeOnly(trip) {
    if (!trip) return '';
    if (window.AkashDates && typeof window.AkashDates.formatRange === 'function') {
      return window.AkashDates.formatRange(trip.departureDate, trip.returnDate);
    }
    return trip.departureDate + ' to ' + trip.returnDate;
  }

  function formatEventDateRange(trip) {
    if (!trip) return '';
    return formatDateRangeOnly(trip) + ' (' + trip.days + ' Days)';
  }

  function findUpcomingEvent(opts) {
    const events = window.AKASH_EVENTS || [];
    if (!events.length) return null;

    const options = opts || {};
    if (options.eventId) {
      const byId = events.find(function (ev) {
        return ev.id === options.eventId;
      });
      if (byId) return byId;
    }

    if (options.eventName) {
      const targetName = options.eventName.toLowerCase();
      const byTitle = events.find(function (ev) {
        return ev.title.toLowerCase() === targetName;
      });
      if (byTitle) return byTitle;
    }

    if (options.destination) {
      const targetDest = options.destination.toLowerCase();
      const byDest = events.find(function (ev) {
        return ev.destination.toLowerCase() === targetDest;
      });
      if (byDest) return byDest;
    }

    return (
      events.find(function (ev) {
        return ev.availableSeats > 0;
      }) || events[0]
    );
  }

  function getWhatsAppUrl(message) {
    return AKASH_CONFIG.whatsappBase + '?text=' + encodeURIComponent(message);
  }

  function getTelegramUrl(message) {
    return AKASH_CONFIG.telegramBase + '?text=' + encodeURIComponent(message);
  }

  function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener('click', function () {
      const isOpen = drawer.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    function updateVisibility() {
      if (window.scrollY > 380) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initImageFallbacks() {
    document.querySelectorAll('.image-frame img').forEach(function (img) {
      img.addEventListener('error', function () {
        const frame = img.closest('.image-frame');
        if (frame) {
          frame.classList.add('is-broken');
        }
        img.style.display = 'none';
      });
    });
  }

  function initBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('booking-modal-close');
    const nameInput = document.getElementById('bk-name');
    const destInput = document.getElementById('bk-destination');
    const eventSelect = document.getElementById('bk-event');
    const dateInput = document.getElementById('bk-date');
    const seatsInput = document.getElementById('bk-seats');
    const eventMetaEl = document.getElementById('bk-event-meta');
    const previewEl = document.getElementById('bk-preview');
    const whatsappLink = document.getElementById('bk-whatsapp-link');
    const telegramLink = document.getElementById('bk-telegram-link');
    const errorEl = document.getElementById('bk-name-error');

    const events = window.AKASH_EVENTS || [];

    function populateEventSelect() {
      if (!eventSelect || eventSelect.tagName !== 'SELECT') return;
      eventSelect.innerHTML = '';
      events.forEach(function (ev) {
        const opt = document.createElement('option');
        opt.value = ev.id;
        opt.textContent = ev.title + ' — ' + formatDateRangeOnly(ev);
        eventSelect.appendChild(opt);
      });
    }

    function getSelectedEvent() {
      if (!events.length) return null;
      if (eventSelect && eventSelect.value) {
        const found = events.find(function (ev) {
          return ev.id === eventSelect.value;
        });
        if (found) return found;
      }
      return events[0];
    }

    function applySelectedEventDetails() {
      const selected = getSelectedEvent();
      if (!selected) return;

      if (destInput) destInput.value = selected.destination;
      if (dateInput) dateInput.value = formatEventDateRange(selected);

      if (seatsInput) {
        seatsInput.max = '30';
        const currentVal = parseInt(seatsInput.value, 10) || 1;
        if (currentVal > 30) {
          seatsInput.value = '30';
        } else if (currentVal < 1) {
          seatsInput.value = '1';
        }
      }

      if (eventMetaEl) {
        eventMetaEl.textContent = selected.category + ' · ' + selected.price;
      }
    }

    function syncBookingLinks() {
      const selected = getSelectedEvent();
      const msg = buildBookingMessage({
        customerName: nameInput ? nameInput.value : '',
        destination: selected ? selected.destination : destInput ? destInput.value : '',
        eventName: selected ? selected.title : eventSelect ? eventSelect.value : '',
        travelDate: selected ? formatEventDateRange(selected) : dateInput ? dateInput.value : '',
        seats: seatsInput ? seatsInput.value : '1',
      });
      if (previewEl) previewEl.textContent = msg;
      if (whatsappLink) whatsappLink.href = getWhatsAppUrl(msg);
      if (telegramLink) telegramLink.href = getTelegramUrl(msg);
    }

    function openBookingModal(opts) {
      populateEventSelect();
      const matched = findUpcomingEvent(opts);

      if (eventSelect && matched) {
        eventSelect.value = matched.id;
      }

      if (seatsInput) {
        seatsInput.value = (opts && opts.seats) || '1';
      }

      applySelectedEventDetails();
      if (errorEl) errorEl.textContent = '';

      syncBookingLinks();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (nameInput) nameInput.focus();
    }

    function closeBookingModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    if (eventSelect) {
      eventSelect.addEventListener('change', function () {
        applySelectedEventDetails();
        syncBookingLinks();
      });
    }

    [nameInput, seatsInput].forEach(function (field) {
      if (field) {
        field.addEventListener('input', function () {
          if (field === seatsInput) {
            const parsed = parseInt(seatsInput.value, 10);
            if (!isNaN(parsed) && parsed > 30) {
              seatsInput.value = '30';
            }
          }
          syncBookingLinks();
        });
        field.addEventListener('change', syncBookingLinks);
      }
    });

    function validateBeforeSend(e) {
      if (nameInput && !nameInput.value.trim()) {
        e.preventDefault();
        if (errorEl) errorEl.textContent = 'Please enter your full name before opening the booking chat.';
        nameInput.focus();
      } else if (errorEl) {
        errorEl.textContent = '';
      }
    }

    if (whatsappLink) whatsappLink.addEventListener('click', validateBeforeSend);
    if (telegramLink) telegramLink.addEventListener('click', validateBeforeSend);

    if (closeBtn) closeBtn.addEventListener('click', closeBookingModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeBookingModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) {
        closeBookingModal();
      }
    });

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-book-trip]');
      if (!trigger) return;
      e.preventDefault();
      openBookingModal({
        eventId: trigger.getAttribute('data-event-id') || '',
        destination: trigger.getAttribute('data-destination') || '',
        eventName: trigger.getAttribute('data-event') || '',
        travelDate: trigger.getAttribute('data-date') || '',
      });
    });

    populateEventSelect();
    applySelectedEventDetails();

    window.AkashBooking = {
      open: openBookingModal,
      close: closeBookingModal,
      buildMessage: buildBookingMessage,
      findEvent: findUpcomingEvent,
      formatEventDateRange: formatEventDateRange,
      getWhatsAppUrl: getWhatsAppUrl,
      getTelegramUrl: getTelegramUrl,
    };
  }

  function initHomepageEventsPreview() {
    const previewContainer = document.getElementById('home-events-grid');
    if (!previewContainer || !window.AKASH_EVENTS) return;

    const topEvents = window.AKASH_EVENTS.slice(0, 3);
    previewContainer.innerHTML = topEvents
      .map(function (trip) {
        const formattedDates = formatDateRangeOnly(trip);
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
          '<li><span class="card-list-label">Scheduled Dates</span><span>' +
          formattedDates +
          '</span></li>' +
          '<li><span class="card-list-label">Price per traveler</span><strong class="tabular-nums">' +
          trip.price +
          '</strong></li>' +
          '</ul>' +
          '<div class="card-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-book-trip data-event-id="' +
          trip.id +
          '" data-destination="' +
          trip.destination +
          '" data-event="' +
          trip.title +
          '" data-date="' +
          formattedDates +
          '">Book This Trip</button>' +
          '<a href="events.html" class="btn btn-outline btn-sm">Details</a>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameEl = document.getElementById('cf-name');
    const emailEl = document.getElementById('cf-email');
    const phoneEl = document.getElementById('cf-phone');
    const eventSelectEl = document.getElementById('cf-event');
    const destEl = document.getElementById('cf-destination');
    const dateEl = document.getElementById('cf-date');
    const seatsEl = document.getElementById('cf-seats');
    const messageEl = document.getElementById('cf-message');
    const outputBox = document.getElementById('contact-whatsapp-ready');
    const previewText = document.getElementById('cf-generated-text');
    const waBtn = document.getElementById('cf-send-whatsapp');
    const tgBtn = document.getElementById('cf-send-telegram');

    const events = window.AKASH_EVENTS || [];

    function syncContactEventFields() {
      if (!events.length || !eventSelectEl) return;
      const chosen =
        events.find(function (ev) {
          return ev.id === eventSelectEl.value;
        }) || events[0];
      if (destEl) destEl.value = chosen.destination;
      if (dateEl) dateEl.value = formatEventDateRange(chosen);
      if (seatsEl) {
        seatsEl.max = '30';
        const cur = parseInt(seatsEl.value, 10) || 1;
        if (cur > 30) seatsEl.value = '30';
      }
    }

    if (eventSelectEl && events.length) {
      eventSelectEl.innerHTML = '';
      events.forEach(function (ev) {
        const opt = document.createElement('option');
        opt.value = ev.id;
        opt.textContent = ev.title + ' (' + formatDateRangeOnly(ev) + ')';
        eventSelectEl.appendChild(opt);
      });
      eventSelectEl.addEventListener('change', syncContactEventFields);
      syncContactEventFields();
    }

    function setError(id, msg) {
      const err = document.getElementById(id);
      if (err) err.textContent = msg;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const nameVal = nameEl.value.trim();
      const emailVal = emailEl.value.trim();
      const phoneVal = phoneEl.value.trim();
      const msgVal = messageEl.value.trim();

      setError('cf-name-error', '');
      setError('cf-email-error', '');
      setError('cf-phone-error', '');
      setError('cf-message-error', '');
      [nameEl, emailEl, phoneEl, messageEl].forEach(function (el) {
        el.classList.remove('input-invalid');
      });

      if (nameVal.length < 2) {
        setError('cf-name-error', 'Please enter your full name.');
        nameEl.classList.add('input-invalid');
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError('cf-email-error', 'Please enter a valid email address.');
        emailEl.classList.add('input-invalid');
        valid = false;
      }

      if (phoneVal.length < 7) {
        setError('cf-phone-error', 'Please enter a reachable phone or WhatsApp number.');
        phoneEl.classList.add('input-invalid');
        valid = false;
      }

      if (msgVal.length < 10) {
        setError('cf-message-error', 'Please share a few details about your trip plans (min. 10 characters).');
        messageEl.classList.add('input-invalid');
        valid = false;
      }

      if (!valid) return;

      const selectedEvent =
        events.find(function (ev) {
          return eventSelectEl && ev.id === eventSelectEl.value;
        }) || events[0];

      const composed = [
        'Hello Akash Travel!',
        'I am reaching out regarding an upcoming trip event:',
        '',
        'Customer Name: ' + nameVal,
        'Email: ' + emailVal,
        'Phone / WhatsApp: ' + phoneVal,
        'Upcoming Trip Event: ' + (selectedEvent ? selectedEvent.title : 'Upcoming Trip'),
        'Destination: ' + (selectedEvent ? selectedEvent.destination : destEl.value),
        'Event Travel Dates (Fixed): ' +
          (selectedEvent ? formatEventDateRange(selectedEvent) : dateEl.value),
        'Number of Seats Requested: ' + (seatsEl.value || '1'),
        'Notes: ' + msgVal,
      ].join('\n');

      previewText.textContent = composed;
      waBtn.href = getWhatsAppUrl(composed);
      tgBtn.href = getTelegramUrl(composed);
      outputBox.hidden = false;
      outputBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initBackToTop();
    initScrollReveal();
    initImageFallbacks();
    initBookingModal();
    initHomepageEventsPreview();
    initContactForm();
  });

  window.AKASH_CONFIG = AKASH_CONFIG;
})();
