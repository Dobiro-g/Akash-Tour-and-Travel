/* ==========================================================================
   AKASH TRAVEL — Travelers' Photo Gallery, Lightbox & LocalStorage Manager
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'akash_travel_gallery_v1';

  const DEFAULT_GALLERY_ITEMS = [
    {
      id: 'gal-1',
      title: 'Hot Springs & Waterfall Gorge at Doho Lodge',
      category: 'Doho Lodge Awash Park',
      traveler: 'Akash Travelers · Awash National Park',
      src: 'assets/aistudio/photo_2026-12-07_01-07-06_a03d357b.jpg',
      isPoster: true,
      isCustom: false,
    },
    {
      id: 'gal-doho-1',
      title: 'Cliffside Lodge Balcony Overlooking Awash Falls',
      category: 'Doho Lodge Awash Park',
      traveler: 'Akash Travelers · Doho Lodge',
      src: 'assets/aistudio/photo_2026-12-07_21-22-02_ea48d746.jpg',
      isCustom: false,
    },
    {
      id: 'gal-doho-2',
      title: 'Handwoven Bamboo Lounge in Doho Gardens',
      category: 'Doho Lodge Awash Park',
      traveler: 'Akash Travelers · Doho Lodge',
      src: 'assets/aistudio/photo_2026-12-07_21-22-06_14e87353.jpg',
      isCustom: false,
    },
    {
      id: 'gal-doho-3',
      title: 'Golden Sunset & Hanging Swing by the Hot Springs',
      category: 'Doho Lodge Awash Park',
      traveler: 'Akash Travelers · Doho Lodge',
      src: 'assets/aistudio/photo_2026-12-07_21-22-05_2afda347.jpg',
      isCustom: false,
    },
    {
      id: 'gal-doho-4',
      title: 'Thermal Infinity Pool Overlooking Awash Wetlands',
      category: 'Doho Lodge Awash Park',
      traveler: 'Akash Travelers · Doho Lodge',
      src: 'assets/aistudio/photo_2026-12-07_21-22-04_937be953.jpg',
      isCustom: false,
    },
    {
      id: 'gal-2',
      title: 'Morning Light Over Bete Giyorgis',
      category: 'Lalibela',
      traveler: 'Hanna Bekele · Heritage Tour',
      src: 'src/assets/images/dest_lalibela_churches_1795945450704.jpg',
      isCustom: false,
    },
    {
      id: 'gal-danakil-1',
      title: 'Dallol Sulfur Terraces Aerial Portrait',
      category: 'Danakil Depression',
      traveler: 'Akash Travelers · Danakil Expedition',
      src: 'assets/aistudio/image_2026-12-06_13-52-45_6a470aaf.png',
      isCustom: false,
    },
    {
      id: 'gal-danakil-2',
      title: 'Floating in the Emerald Salt Pool',
      category: 'Danakil Depression',
      traveler: 'Akash Travelers · Danakil Expedition',
      src: 'assets/aistudio/image_2026-12-06_13-52-19_6cc0c463.png',
      isCustom: false,
    },
    {
      id: 'gal-danakil-3',
      title: '4x4 Convoy on Lake Asale Salt Flats',
      category: 'Danakil Depression',
      traveler: 'Akash Travelers · Danakil Expedition',
      src: 'assets/aistudio/image_2026-12-06_13-53-42_3945a5d0.png',
      isCustom: false,
    },
    {
      id: 'gal-danakil-4',
      title: 'Crossing the Basalt Lava Fields at Erta Ale',
      category: 'Danakil Depression',
      traveler: 'Akash Travelers · Danakil Expedition',
      src: 'assets/aistudio/image_2026-12-06_13-54-03_fb384563.png',
      isCustom: false,
    },
    {
      id: 'gal-danakil-5',
      title: '360° Summit Panorama on Erta Ale Crater',
      category: 'Danakil Depression',
      traveler: 'Akash Travelers · Danakil Expedition',
      src: 'assets/aistudio/image_2026-12-06_13-53-14_78fdc954.png',
      isCustom: false,
    },
    {
      id: 'gal-danakil-6',
      title: 'Afar Desert Dunes at Golden Hour',
      category: 'Danakil Depression',
      traveler: 'Akash Travelers · Danakil Expedition',
      src: 'assets/aistudio/image_2026-12-06_13-54-23_85cc0c87.png',
      isCustom: false,
    },
    {
      id: 'gal-wenchi-1',
      title: 'Group Boat Crossing on Wenchi Crater Lake',
      category: 'Wenchi',
      traveler: 'Akash Travelers · Wenchi Escape',
      src: 'assets/aistudio/photo_2026-12-07_21-36-40__2__0daa0c08.jpg',
      isCustom: false,
    },
    {
      id: 'gal-wenchi-2',
      title: 'Overlooking the Crater Rim at the Wanchi Frame',
      category: 'Wenchi',
      traveler: 'Akash Travelers · Wenchi Escape',
      src: 'assets/aistudio/photo_2026-12-07_21-36-40_57d5ab71.jpg',
      isCustom: false,
    },
    {
      id: 'gal-wenchi-3',
      title: 'Akash Travel Group at the Wenchi Viewpoint',
      category: 'Wenchi',
      traveler: 'Akash Travelers · Wenchi Escape',
      src: 'assets/aistudio/photo_2026-12-07_21-36-39_00240efb.jpg',
      isCustom: false,
    },
    {
      id: 'gal-wenchi-4',
      title: 'Wancii Waterfall & White Horse Monument',
      category: 'Wenchi',
      traveler: 'Akash Travelers · Wenchi Escape',
      src: 'assets/aistudio/photo_2026-12-07_21-36-38__2__f49aa34a.jpg',
      isCustom: false,
    },
    {
      id: 'gal-wenchi-5',
      title: 'Emerald Caldera Slopes & Lakeside Eco-Lodges',
      category: 'Wenchi',
      traveler: 'Akash Travelers · Wenchi Escape',
      src: 'assets/aistudio/photo_2026-12-07_21-36-38_3dafab2d.jpg',
      isCustom: false,
    },
    {
      id: 'gal-4',
      title: 'Wooden Dugout Canoes at Wenchi Shore',
      category: 'Wenchi',
      traveler: 'Selamawit T. · Weekend Escape',
      src: 'src/assets/images/dest_wenchi_crater_1795945451108.jpg',
      isCustom: false,
    },
    {
      id: 'gal-harar-1',
      title: 'Historic Harar Gate — Gateway to the Walled City',
      category: 'Harar',
      traveler: 'Akash Travelers · Harar Jugol',
      src: 'assets/aistudio/photo_2026-12-07_21-42-38_a7e2fc84.jpg',
      isCustom: false,
    },
    {
      id: 'gal-harar-2',
      title: 'Evening Campfire Dinner with the Group',
      category: 'Harar',
      traveler: 'Akash Travelers · Eastern Expedition',
      src: 'assets/aistudio/photo_2026-12-07_21-42-36_baf6ee37.jpg',
      isCustom: false,
    },
    {
      id: 'gal-harar-3',
      title: 'Nighttime Hyena Feeding Tradition Outside Harar',
      category: 'Harar',
      traveler: 'Akash Travelers · Harar Jugol',
      src: 'assets/aistudio/photo_2026-12-07_21-42-35_f205a354.jpg',
      isCustom: false,
    },
    {
      id: 'gal-harar-4',
      title: 'Handwoven Harari Baskets & Artisan Crafts',
      category: 'Harar',
      traveler: 'Akash Travelers · Harar Old Town',
      src: 'assets/aistudio/photo_2026-12-07_21-42-39_1f328772.jpg',
      isCustom: false,
    },
    {
      id: 'gal-bale-1',
      title: 'Moss-Draped Trees in the Harenna Cloud Forest',
      category: 'Bale Mountains',
      traveler: 'Akash Travelers · Bale Mountains',
      src: 'assets/aistudio/photo_2026-12-07_21-41-16_16e5ed5d.jpg',
      isCustom: false,
    },
    {
      id: 'gal-bale-2',
      title: 'Frosty Dawn Basecamp Below the Bale Escarpment',
      category: 'Bale Mountains',
      traveler: 'Akash Travelers · Bale Mountains',
      src: 'assets/aistudio/photo_2026-12-07_21-41-15_eb5a20e8.jpg',
      isCustom: false,
    },
    {
      id: 'gal-bale-3',
      title: 'Crisp Highland Morning on the Bale Ridge',
      category: 'Bale Mountains',
      traveler: 'Akash Travelers · Bale Mountains',
      src: 'assets/aistudio/photo_2026-12-07_21-41-14_3444c03c.jpg',
      isCustom: false,
    },
    {
      id: 'gal-arbaminch-1',
      title: 'Dorze Traditional Dance & Celebration',
      category: 'Arba Minch',
      traveler: 'Akash Travelers · Dorze Village, Arba Minch',
      src: 'assets/aistudio/photo_2026-12-07_21-34-29_981c8f21.jpg',
      isCustom: false,
    },
    {
      id: 'gal-arbaminch-2',
      title: 'Traditional Dorze Attire at the Bamboo Hut',
      category: 'Arba Minch',
      traveler: 'Akash Travelers · Dorze Village, Arba Minch',
      src: 'assets/aistudio/photo_2026-12-07_21-34-28_c9c7eb47.jpg',
      isCustom: false,
    },
    {
      id: 'gal-arbaminch-3',
      title: 'Artisan Cotton Spinning Demonstration',
      category: 'Arba Minch',
      traveler: 'Akash Travelers · Dorze Village, Arba Minch',
      src: 'assets/aistudio/photo_2026-12-07_21-34-27_b8551121.jpg',
      isCustom: false,
    },
    {
      id: 'gal-arbaminch-4',
      title: 'Warm Community Welcome in the Dorze Highlands',
      category: 'Arba Minch',
      traveler: 'Akash Travelers · Dorze Village, Arba Minch',
      src: 'assets/aistudio/photo_2026-12-07_21-34-26_6e3c2194.jpg',
      isCustom: false,
    },
    {
      id: 'gal-arbaminch-5',
      title: 'Elephant-Shaped Woven Bamboo Home Portrait',
      category: 'Arba Minch',
      traveler: 'Akash Travelers · Dorze Village, Arba Minch',
      src: 'assets/aistudio/photo_2026-12-07_21-34-40_a0bccac2.jpg',
      isCustom: false,
    },
    {
      id: 'gal-langano-1',
      title: 'Akash Travel Anniversary Ride at Lake Langano',
      category: 'Langano',
      traveler: 'Akash Travelers · Lake Langano',
      src: 'assets/aistudio/photo_2026-12-07_21-32-30_24dd1b97.jpg',
      isCustom: false,
    },
    {
      id: 'gal-langano-2',
      title: 'Jet Ski Adventure on Lake Langano',
      category: 'Langano',
      traveler: 'Akash Travelers · Lake Langano',
      src: 'assets/aistudio/photo_2026-12-07_21-32-29__2__da392564.jpg',
      isCustom: false,
    },
    {
      id: 'gal-langano-3',
      title: 'Lakeside Horseback Trail Under the Palms',
      category: 'Langano',
      traveler: 'Akash Travelers · Lake Langano',
      src: 'assets/aistudio/photo_2026-12-07_21-32-29_2faeacb3.jpg',
      isCustom: false,
    },
    {
      id: 'gal-langano-4',
      title: 'Beach Swing Overlooking Lake Langano',
      category: 'Langano',
      traveler: 'Akash Travelers · Lake Langano',
      src: 'assets/aistudio/photo_2026-12-07_21-32-28_3fa7801e.jpg',
      isCustom: false,
    },
    {
      id: 'gal-langano-5',
      title: 'Acacia Shoreline Camping at Dusk',
      category: 'Langano',
      traveler: 'Akash Travelers · Lake Langano',
      src: 'assets/aistudio/photo_2026-12-07_21-32-27_1f6b0eac.jpg',
      isCustom: false,
    },
  ];

  function loadCustomItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomItems(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch (e) {
      return false;
    }
  }

  function compressImageFile(file, callback) {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxDim = 960;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function initGalleryPage() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    const filterBtns = document.querySelectorAll('[data-gallery-filter]');
    const managerToggle = document.getElementById('toggle-gallery-manager');
    const managerPanel = document.getElementById('gallery-manager-panel');
    const addForm = document.getElementById('gallery-add-form');
    const resetBtn = document.getElementById('gallery-reset-btn');
    const managerStatus = document.getElementById('gallery-manager-status');

    const lightbox = document.getElementById('gallery-lightbox');
    const lbImg = document.getElementById('lb-image');
    const lbTitle = document.getElementById('lb-title');
    const lbMeta = document.getElementById('lb-meta');
    const lbClose = document.getElementById('lb-close');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');

    let activeCategory = 'All';
    let currentFiltered = [];
    let currentIndex = 0;

    function getAllItems() {
      return loadCustomItems().concat(DEFAULT_GALLERY_ITEMS);
    }

    function renderGrid() {
      const all = getAllItems();
      currentFiltered =
        activeCategory === 'All'
          ? all
          : all.filter(function (item) {
              return item.category === activeCategory;
            });

      if (!currentFiltered.length) {
        grid.innerHTML =
          '<div class="empty-state">No traveler photographs in this category yet. Use "Manage Gallery" above to add photos from recent trips.</div>';
        return;
      }

      grid.innerHTML = currentFiltered
        .map(function (item, idx) {
          const frameClass = item.isPoster ? 'image-frame is-poster' : 'image-frame';
          return (
            '<article class="gallery-item reveal is-visible">' +
            '<button type="button" class="gallery-thumb-btn" data-open-lightbox="' +
            idx +
            '" aria-label="View full photo: ' +
            item.title +
            '">' +
            '<div class="' +
            frameClass +
            '" data-fallback="' +
            item.title +
            '">' +
            '<img src="' +
            item.src +
            '" alt="' +
            item.title +
            '" referrerpolicy="no-referrer" loading="lazy">' +
            '</div>' +
            '</button>' +
            '<div class="gallery-caption">' +
            '<div>' +
            '<h3 class="gallery-caption-title">' +
            item.title +
            '</h3>' +
            '<div class="gallery-caption-meta">' +
            item.category +
            ' · ' +
            item.traveler +
            '</div>' +
            '</div>' +
            (item.isCustom
              ? '<button type="button" class="gallery-delete-btn" data-delete-photo="' +
                item.id +
                '">Remove</button>'
              : '') +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    function openLightbox(index) {
      if (!lightbox || !currentFiltered[index]) return;
      currentIndex = index;
      const item = currentFiltered[currentIndex];
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbTitle.textContent = item.title;
      lbMeta.textContent = item.category + ' · ' + item.traveler;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
    }

    function showRelative(step) {
      if (!currentFiltered.length) return;
      currentIndex =
        (currentIndex + step + currentFiltered.length) % currentFiltered.length;
      openLightbox(currentIndex);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        activeCategory = btn.getAttribute('data-gallery-filter');
        renderGrid();
      });
    });

    grid.addEventListener('click', function (e) {
      const openBtn = e.target.closest('[data-open-lightbox]');
      if (openBtn) {
        openLightbox(parseInt(openBtn.getAttribute('data-open-lightbox'), 10));
        return;
      }

      const delBtn = e.target.closest('[data-delete-photo]');
      if (delBtn) {
        const idToDelete = delBtn.getAttribute('data-delete-photo');
        const nextCustom = loadCustomItems().filter(function (it) {
          return it.id !== idToDelete;
        });
        saveCustomItems(nextCustom);
        renderGrid();
      }
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener('click', function () {
        showRelative(-1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener('click', function () {
        showRelative(1);
      });
    }
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showRelative(-1);
      if (e.key === 'ArrowRight') showRelative(1);
    });

    if (managerToggle && managerPanel) {
      managerToggle.addEventListener('click', function () {
        const nextHidden = !managerPanel.hidden;
        managerPanel.hidden = nextHidden;
        managerToggle.setAttribute('aria-expanded', String(!nextHidden));
      });
    }

    if (addForm) {
      addForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const titleInput = document.getElementById('gm-title');
        const catInput = document.getElementById('gm-category');
        const travelerInput = document.getElementById('gm-traveler');
        const urlInput = document.getElementById('gm-url');
        const fileInput = document.getElementById('gm-file');

        const titleVal = titleInput.value.trim();
        const catVal = catInput.value;
        const travelerVal = travelerInput.value.trim() || 'Akash Traveler';
        const urlVal = urlInput.value.trim();
        const file = fileInput.files && fileInput.files[0];

        if (!titleVal) {
          managerStatus.textContent = 'Please provide a caption for the photograph.';
          managerStatus.hidden = false;
          return;
        }

        function commitPhoto(finalSrc) {
          const custom = loadCustomItems();
          custom.unshift({
            id: 'custom-' + Date.now(),
            title: titleVal,
            category: catVal,
            traveler: travelerVal,
            src: finalSrc,
            isCustom: true,
          });
          const saved = saveCustomItems(custom);
          if (!saved) {
            managerStatus.textContent =
              'Browser storage limit reached. Remove an uploaded photo or use a smaller image.';
            managerStatus.hidden = false;
            return;
          }
          addForm.reset();
          managerStatus.textContent =
            'Photo saved to your browser gallery under "' + catVal + '".';
          managerStatus.hidden = false;
          renderGrid();
        }

        if (file) {
          compressImageFile(file, commitPhoto);
        } else if (urlVal) {
          commitPhoto(urlVal);
        } else {
          managerStatus.textContent =
            'Please upload a photo file or enter a valid image path/URL.';
          managerStatus.hidden = false;
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        localStorage.removeItem(STORAGE_KEY);
        if (managerStatus) {
          managerStatus.textContent =
            'Custom uploaded photos cleared. Restored default Akash Travel gallery.';
          managerStatus.hidden = false;
        }
        renderGrid();
      });
    }

    renderGrid();
  }

  document.addEventListener('DOMContentLoaded', initGalleryPage);
})();
