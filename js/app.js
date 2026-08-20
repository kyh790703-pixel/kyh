// ============================================================================
// 🍜 맛잼도시 대전 (Daejeon Taste) - Main Application Controller
// ============================================================================

// State Management
let currentCategory = 'all';
let currentDistrict = 'all';
let currentSearchQuery = '';
let currentSort = 'rating'; // 'rating' | 'reviews' | 'name'
let wishlist = [];

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Wishlist from LocalStorage
    loadWishlist();

    // 2. Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // 3. Render Initial Restaurant Grid
    renderRestaurants();

    // 4. Render Theme Courses
    renderThemeCourses();

    // 5. Initialize Leaflet Map & Roulette
    if (typeof initDaejeonMap === 'function') {
        initDaejeonMap();
    }
    if (typeof initRoulette === 'function') {
        initRoulette();
    }

    // 6. Setup Event Listeners
    setupEventListeners();
});

// ============================================================================
// 1. Filtering & Sorting Logic
// ============================================================================
function getFilteredRestaurants() {
    return DAEJEON_RESTAURANTS.filter(item => {
        // Category Filter
        const matchesCategory = (currentCategory === 'all') || (item.category === currentCategory);

        // District Filter
        const matchesDistrict = (currentDistrict === 'all') || (item.district === currentDistrict);

        // Search Query (Name, Menu, Tags, Station, ShortDesc)
        const q = currentSearchQuery.trim().toLowerCase();
        let matchesSearch = true;
        if (q) {
            const inName = item.name.toLowerCase().includes(q);
            const inShortDesc = item.shortDesc.toLowerCase().includes(q);
            const inDistrict = item.district.toLowerCase().includes(q);
            const inStation = item.station.toLowerCase().includes(q);
            const inTags = item.tags.some(tag => tag.toLowerCase().includes(q));
            const inMenus = item.menus.some(m => m.name.toLowerCase().includes(q));
            matchesSearch = inName || inShortDesc || inDistrict || inStation || inTags || inMenus;
        }

        return matchesCategory && matchesDistrict && matchesSearch;
    }).sort((a, b) => {
        if (currentSort === 'rating') {
            return b.rating - a.rating;
        } else if (currentSort === 'reviews') {
            return b.reviewCount - a.reviewCount;
        } else if (currentSort === 'name') {
            return a.name.localeCompare(b.name, 'ko');
        }
        return 0;
    });
}

// ============================================================================
// 2. Render Restaurant Grid
// ============================================================================
function renderRestaurants() {
    const grid = document.getElementById('restaurantGrid');
    const countBadge = document.getElementById('restaurantCountBadge');
    if (!grid) return;

    const filtered = getFilteredRestaurants();

    if (countBadge) {
        countBadge.textContent = `총 ${filtered.length}개 맛집`;
    }

    // Update Leaflet Map Markers
    if (typeof updateMapMarkers === 'function') {
        updateMapMarkers(filtered);
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>일치하는 대전 맛집을 찾을 수 없습니다</h3>
                <p>검색어를 변경하거나 필터를 초기화해 보세요.</p>
                <button class="btn-reset-filters" onclick="resetAllFilters()">
                    <i data-lucide="rotate-ccw"></i> 필터 초기화
                </button>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    grid.innerHTML = filtered.map(rest => {
        const isWished = wishlist.includes(rest.id);
        const signatureMenu = rest.menus.find(m => m.isSignature) || rest.menus[0];

        return `
            <article class="restaurant-card" onclick="openRestaurantModal('${rest.id}')">
                <div class="card-img-wrapper">
                    <img src="${rest.heroImage}" alt="${rest.name} 대표 음식" class="card-img" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80';">
                    
                    ${rest.isLocalPick ? `
                        <div class="card-badge-local">
                            <i data-lucide="award"></i> 현지인 1티어
                        </div>
                    ` : ''}

                    <button class="btn-card-wishlist ${isWished ? 'active' : ''}" 
                            title="위시리스트 담기"
                            onclick="event.stopPropagation(); toggleWishlist('${rest.id}');">
                        <i data-lucide="heart" style="${isWished ? 'fill: #FF3B30; stroke: #FF3B30;' : ''}"></i>
                    </button>

                    <div class="card-category-overlay">${rest.categoryName}</div>
                    <div class="card-price-overlay">${rest.priceRange}</div>
                </div>

                <div class="card-body">
                    <div class="card-header-line">
                        <div class="card-name-wrap">
                            <h3 class="card-name">${rest.name}</h3>
                            <span class="card-branch">${rest.branch}</span>
                        </div>
                        <div class="card-rating-wrap">
                            <i data-lucide="star"></i>
                            <span class="card-rating-num">${rest.rating}</span>
                            <span class="card-review-count">(${rest.reviewCount.toLocaleString()})</span>
                        </div>
                    </div>

                    <p class="card-desc">${rest.shortDesc}</p>

                    ${signatureMenu ? `
                        <div class="card-signature">
                            <div class="sig-label">대표 시그니처 메뉴</div>
                            <div class="sig-name">${signatureMenu.name} <span style="font-weight:600; color:#FF4713;">(${signatureMenu.price})</span></div>
                        </div>
                    ` : ''}

                    <div class="card-info-list">
                        <div class="card-info-item">
                            <i data-lucide="map-pin"></i>
                            <span>${rest.address} (${rest.station})</span>
                        </div>
                        <div class="card-info-item">
                            <i data-lucide="clock"></i>
                            <span>${rest.hours}</span>
                        </div>
                        <div class="card-info-item">
                            <i data-lucide="car"></i>
                            <span>${rest.parking}</span>
                        </div>
                    </div>

                    <div class="card-tags">
                        ${rest.tags.map(tag => `<span class="mini-tag">#${tag}</span>`).join('')}
                    </div>
                </div>
            </article>
        `;
    }).join('');

    if (window.lucide) {
        lucide.createIcons();
    }
}

// ============================================================================
// 3. Render Theme Travel Courses
// ============================================================================
function renderThemeCourses() {
    const courseContainer = document.getElementById('themeCoursesWrapper');
    if (!courseContainer || !window.DAEJEON_THEME_COURSES) return;

    courseContainer.innerHTML = DAEJEON_THEME_COURSES.map(course => `
        <div class="course-card">
            <span class="course-badge">${course.badge}</span>
            <h3>${course.title}</h3>
            <p class="course-sub">${course.subtitle}</p>

            <div class="course-timeline">
                ${course.stops.map(stop => `
                    <div class="timeline-step">
                        <div class="step-dot"></div>
                        <div class="step-title">${stop.step}: ${stop.name}</div>
                        <div class="step-desc">${stop.desc}</div>
                    </div>
                `).join('')}
            </div>

            <div class="course-footer">
                <span>⏱️ ${course.time}</span>
                <button class="btn-hero-search" style="padding: 6px 14px; font-size: 0.8rem;" onclick="filterCourseRestaurants('${course.id}')">
                    코스 맛집 보기 ➜
                </button>
            </div>
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

function filterCourseRestaurants(courseId) {
    if (courseId === 'course-original-downtown') {
        currentDistrict = '중구';
    } else if (courseId === 'course-yuseong-night') {
        currentDistrict = '유성구';
    } else if (courseId === 'course-mz-galridan') {
        currentDistrict = '서구';
    }
    
    // Update active district button UI
    document.querySelectorAll('.dist-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.dist === currentDistrict);
    });

    renderRestaurants();

    const restSec = document.getElementById('restaurants');
    if (restSec) {
        restSec.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================================================
// 4. Restaurant Detail Modal
// ============================================================================
function openRestaurantModal(restaurantId) {
    const rest = DAEJEON_RESTAURANTS.find(r => r.id === restaurantId);
    if (!rest) return;

    const modalOverlay = document.getElementById('detailModalOverlay');
    const modalContent = document.getElementById('detailModalContent');
    if (!modalOverlay || !modalContent) return;

    const isWished = wishlist.includes(rest.id);

    // Map navigation links
    const kakaoMapUrl = `https://map.kakao.com/link/search/${encodeURIComponent(rest.name + ' 대전')}`;
    const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(rest.name + ' 대전')}`;

    modalContent.innerHTML = `
        <div class="modal-hero-img-wrap">
            <img src="${rest.heroImage}" alt="${rest.name}" class="modal-hero-img" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80';">
            <div class="modal-hero-content">
                <div class="modal-title-row">
                    <h2>${rest.name}</h2>
                    <span>${rest.branch}</span>
                </div>
                <div style="display:flex; align-items:center; gap:10px; font-size:0.95rem;">
                    <span style="color:#FFB800; font-weight:800;">⭐ ${rest.rating}점</span>
                    <span>|</span>
                    <span>리뷰 ${rest.reviewCount.toLocaleString()}개</span>
                    <span>|</span>
                    <span>${rest.district} · ${rest.categoryName}</span>
                </div>
            </div>
        </div>

        <div class="modal-body">
            <!-- Full Description -->
            <p style="font-size:1.05rem; color:#333; line-height:1.7; margin-bottom:24px;">
                ${rest.fullDesc}
            </p>

            <!-- Local Tips Box -->
            <div class="modal-tips-box">
                <div class="tips-header">
                    <i data-lucide="lightbulb"></i>
                    <span>대전 현지인이 전하는 꿀팁 & 주문 공식</span>
                </div>
                <ul class="tips-list">
                    ${rest.localTips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>

            <!-- Menus Section -->
            <div class="modal-section-title">
                <i data-lucide="utensils" style="color:var(--primary);"></i>
                <span>대표 메뉴 & 가격</span>
            </div>
            <div class="menu-grid">
                ${rest.menus.map(menu => `
                    <div class="menu-item-card" style="${menu.isSignature ? 'border-color:#FFC0B2; background:#FFFBF8;' : ''}">
                        <div class="menu-item-head">
                            <span class="menu-item-name">
                                ${menu.isSignature ? '<span style="color:#FF4713; font-size:0.75rem; font-weight:800; margin-right:4px;">[대표]</span>' : ''}
                                ${menu.name}
                            </span>
                            <span class="menu-item-price">${menu.price}</span>
                        </div>
                        <div class="menu-item-desc">${menu.desc}</div>
                    </div>
                `).join('')}
            </div>

            <!-- Info Details -->
            <div class="modal-section-title">
                <i data-lucide="info" style="color:var(--primary);"></i>
                <span>식당 상세 정보</span>
            </div>
            <div class="info-detail-grid">
                <div class="info-item">
                    <i data-lucide="map-pin"></i>
                    <div>
                        <span class="info-label">주소 / 위치</span>
                        <span class="info-val">${rest.address} (${rest.station})</span>
                    </div>
                </div>
                <div class="info-item">
                    <i data-lucide="phone"></i>
                    <div>
                        <span class="info-label">전화번호</span>
                        <span class="info-val"><a href="tel:${rest.phone}" style="color:#007AFF; text-decoration:underline;">${rest.phone}</a></span>
                    </div>
                </div>
                <div class="info-item">
                    <i data-lucide="clock"></i>
                    <div>
                        <span class="info-label">영업시간</span>
                        <span class="info-val">${rest.hours}</span>
                    </div>
                </div>
                <div class="info-item">
                    <i data-lucide="car"></i>
                    <div>
                        <span class="info-label">주차 안내</span>
                        <span class="info-val">${rest.parking}</span>
                    </div>
                </div>
            </div>

            <!-- Tags -->
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:24px;">
                ${rest.tags.map(t => `<span class="mini-tag" style="padding:6px 12px; font-size:0.82rem;">#${t}</span>`).join('')}
            </div>

            <!-- Naver Photo Reviews Section -->
            ${rest.naverReviews && rest.naverReviews.length > 0 ? `
                <div class="naver-review-section">
                    <div class="modal-section-title">
                        <span class="naver-badge">NAVER</span>
                        <span>네이버 방문자 영수증 포토리뷰</span>
                    </div>
                    <div class="naver-review-cards">
                        ${rest.naverReviews.map(rev => `
                            <div class="naver-review-card">
                                <img src="${rev.photo}" alt="${rest.name} 실제 음식 사진" class="naver-review-photo" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80';">
                                <div class="naver-review-content">
                                    <div class="naver-review-head">
                                        <span class="naver-author">${rev.author}</span>
                                        <span class="naver-date">${rev.date}</span>
                                    </div>
                                    <div class="naver-rating">⭐⭐⭐⭐⭐ ${rev.rating}</div>
                                    <p class="naver-text">"${rev.text}"</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <!-- Action Bar (Maps & Wishlist) -->
            <div class="modal-action-bar">
                <a href="${naverMapUrl}" target="_blank" rel="noopener noreferrer" class="btn-nav-map">
                    <i data-lucide="navigation"></i> 네이버 플레이스 & 리뷰 보기
                </a>
                <a href="${kakaoMapUrl}" target="_blank" rel="noopener noreferrer" class="btn-kakao-map">
                    <i data-lucide="map"></i> 카카오맵 길찾기
                </a>
                <button class="btn-modal-wish ${isWished ? 'active' : ''}" onclick="toggleWishlist('${rest.id}', true)">
                    <i data-lucide="heart" style="${isWished ? 'fill:white;' : ''}"></i>
                    <span>${isWished ? '찜 완료' : '맛집 찜하기'}</span>
                </button>
            </div>
        </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (window.lucide) {
        lucide.createIcons();
    }
}

function closeRestaurantModal() {
    const modalOverlay = document.getElementById('detailModalOverlay');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';
}

// ============================================================================
// 5. Wishlist Management (Local Storage)
// ============================================================================
function loadWishlist() {
    try {
        const saved = localStorage.getItem('daejeon_taste_wishlist');
        wishlist = saved ? JSON.parse(saved) : [];
    } catch (e) {
        wishlist = [];
    }
    updateWishlistUI();
}

function saveWishlist() {
    try {
        localStorage.setItem('daejeon_taste_wishlist', JSON.stringify(wishlist));
    } catch (e) {
        console.error(e);
    }
    updateWishlistUI();
}

function toggleWishlist(restaurantId, fromModal = false) {
    const index = wishlist.indexOf(restaurantId);
    const rest = DAEJEON_RESTAURANTS.find(r => r.id === restaurantId);
    const restName = rest ? rest.name : '식당';

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`💔 '${restName}' 찜 목록에서 제거되었습니다.`);
    } else {
        wishlist.push(restaurantId);
        showToast(`❤️ '${restName}' 찜 목록에 추가되었습니다!`);
    }

    saveWishlist();
    renderRestaurants();

    if (fromModal) {
        openRestaurantModal(restaurantId);
    }
}

function updateWishlistUI() {
    const countElements = document.querySelectorAll('.wishlistCount');
    countElements.forEach(el => {
        el.textContent = wishlist.length;
    });

    renderWishlistDrawerItems();
}

function renderWishlistDrawerItems() {
    const drawerList = document.getElementById('wishlistDrawerList');
    if (!drawerList) return;

    if (wishlist.length === 0) {
        drawerList.innerHTML = `
            <div style="text-align:center; padding: 60px 20px; color:#8C93A0;">
                <i data-lucide="heart-off" style="width:48px; height:48px; margin-bottom:12px; stroke:#A0AAB5;"></i>
                <p style="font-size:0.95rem; font-weight:600;">아직 찜한 맛집이 없습니다.</p>
                <p style="font-size:0.8rem; margin-top:4px;">하트 아이콘을 눌러 가고 싶은 맛집을 담아보세요!</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    const wishedRestaurants = DAEJEON_RESTAURANTS.filter(r => wishlist.includes(r.id));

    drawerList.innerHTML = wishedRestaurants.map(rest => `
        <div class="wishlist-item" onclick="openRestaurantModal('${rest.id}')" style="cursor:pointer;">
            <img src="${rest.heroImage}" alt="${rest.name}" class="wish-img">
            <div class="wish-info">
                <div class="wish-name">${rest.name}</div>
                <div class="wish-cat">${rest.district} · ${rest.categoryName} ⭐ ${rest.rating}</div>
            </div>
            <button class="btn-remove-wish" onclick="event.stopPropagation(); toggleWishlist('${rest.id}');" title="삭제">
                <i data-lucide="trash-2"></i>
            </button>
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

function clearAllWishlist() {
    if (confirm('찜한 모든 맛집을 목록에서 삭제하시겠습니까?')) {
        wishlist = [];
        saveWishlist();
        renderRestaurants();
        showToast('🗑️ 찜 목록이 초기화되었습니다.');
    }
}

function openWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const overlay = document.getElementById('wishlistOverlay');
    if (drawer && overlay) {
        drawer.classList.add('active');
        overlay.classList.add('active');
    }
}

function closeWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const overlay = document.getElementById('wishlistOverlay');
    if (drawer && overlay) {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
    }
}

// ============================================================================
// 6. Reset Filters & Search Helpers
// ============================================================================
function resetAllFilters() {
    currentCategory = 'all';
    currentDistrict = 'all';
    currentSearchQuery = '';
    currentSort = 'rating';

    const searchInput = document.getElementById('heroSearchInput');
    if (searchInput) searchInput.value = '';

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'rating';

    document.querySelectorAll('.cat-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.category === 'all');
    });

    document.querySelectorAll('.dist-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.dist === 'all');
    });

    document.querySelectorAll('.tag-chip').forEach(c => {
        c.classList.remove('active');
    });

    renderRestaurants();
    showToast('🔄 모든 검색 및 필터 조건이 초기화되었습니다.');
}

// ============================================================================
// 7. Toast Notification Helper
// ============================================================================
function showToast(message) {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toastNotification';
        toast.className = 'toast-notification';
        document.body.appendChild(toast);
    }

    toast.innerHTML = `<span>${message}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================================================
// 8. Event Listeners Setup
// ============================================================================
function setupEventListeners() {
    // Category Tabs
    document.querySelectorAll('.cat-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.category || 'all';
            renderRestaurants();
        });
    });

    // District Filters
    document.querySelectorAll('.dist-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.dist-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentDistrict = btn.dataset.dist || 'all';
            renderRestaurants();
        });
    });

    // Quick Tag Chips
    document.querySelectorAll('.tag-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const tagValue = chip.dataset.tag;
            const searchInput = document.getElementById('heroSearchInput');
            if (chip.classList.contains('active')) {
                chip.classList.remove('active');
                currentSearchQuery = '';
                if (searchInput) searchInput.value = '';
            } else {
                document.querySelectorAll('.tag-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                currentSearchQuery = tagValue;
                if (searchInput) searchInput.value = tagValue;
            }
            renderRestaurants();
        });
    });

    // Hero Search Input
    const searchInput = document.getElementById('heroSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            renderRestaurants();
        });
    }

    // Sort Select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderRestaurants();
        });
    }

    // Modal Close
    const modalCloseBtn = document.getElementById('detailModalCloseBtn');
    const modalOverlay = document.getElementById('detailModalOverlay');
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeRestaurantModal);
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeRestaurantModal();
        });
    }

    // Wishlist Drawer Controls
    const openWishlistBtn = document.getElementById('openWishlistBtn');
    const closeWishlistBtn = document.getElementById('closeWishlistBtn');
    const clearWishlistBtn = document.getElementById('clearWishlistBtn');
    const wishlistOverlay = document.getElementById('wishlistOverlay');

    if (openWishlistBtn) openWishlistBtn.addEventListener('click', openWishlistDrawer);
    if (closeWishlistBtn) closeWishlistBtn.addEventListener('click', closeWishlistDrawer);
    if (clearWishlistBtn) clearWishlistBtn.addEventListener('click', clearAllWishlist);
    if (wishlistOverlay) wishlistOverlay.addEventListener('click', closeWishlistDrawer);

    // Escape Key to close modals
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeRestaurantModal();
            closeWishlistDrawer();
        }
    });
}
