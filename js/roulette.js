// ============================================================================
// 🎲 Daejeon Taste - Dynamic Food Roulette Module
// ============================================================================

let rouletteCanvas, rouletteCtx;
let currentRotation = 0;
let isSpinning = false;

function initRoulette() {
    rouletteCanvas = document.getElementById('rouletteCanvas');
    if (!rouletteCanvas) return;

    rouletteCtx = rouletteCanvas.getContext('2d');
    
    // Set high-DPI resolution
    const size = 340;
    const dpr = window.devicePixelRatio || 1;
    rouletteCanvas.width = size * dpr;
    rouletteCanvas.height = size * dpr;
    rouletteCtx.scale(dpr, dpr);

    drawRouletteWheel(currentRotation);

    // Event listener for Spin Button
    const spinBtn = document.getElementById('spinRouletteBtn');
    if (spinBtn) {
        spinBtn.addEventListener('click', spinRoulette);
    }
}

// Draw the colorful wheel
function drawRouletteWheel(angleRad) {
    if (!rouletteCtx) return;

    const size = 340;
    const center = size / 2;
    const radius = center - 6;
    const numSegments = ROULETTE_ITEMS.length;
    const segmentAngle = (2 * Math.PI) / numSegments;

    rouletteCtx.clearRect(0, 0, size, size);

    // Draw Outer Shadow / Border
    rouletteCtx.save();
    rouletteCtx.beginPath();
    rouletteCtx.arc(center, center, radius + 4, 0, 2 * Math.PI);
    rouletteCtx.fillStyle = '#1A1D20';
    rouletteCtx.fill();
    rouletteCtx.restore();

    for (let i = 0; i < numSegments; i++) {
        const item = ROULETTE_ITEMS[i];
        const startAngle = angleRad + i * segmentAngle;
        const endAngle = startAngle + segmentAngle;

        // Segment Wedge
        rouletteCtx.beginPath();
        rouletteCtx.moveTo(center, center);
        rouletteCtx.arc(center, center, radius, startAngle, endAngle);
        rouletteCtx.closePath();
        rouletteCtx.fillStyle = item.color;
        rouletteCtx.fill();
        rouletteCtx.lineWidth = 2;
        rouletteCtx.strokeStyle = 'rgba(255,255,255,0.4)';
        rouletteCtx.stroke();

        // Text & Icon
        rouletteCtx.save();
        rouletteCtx.translate(center, center);
        rouletteCtx.rotate(startAngle + segmentAngle / 2);
        rouletteCtx.textAlign = 'right';
        rouletteCtx.fillStyle = '#FFFFFF';
        rouletteCtx.font = 'bold 13px Pretendard, sans-serif';
        rouletteCtx.shadowColor = 'rgba(0,0,0,0.5)';
        rouletteCtx.shadowBlur = 4;
        
        rouletteCtx.fillText(`${item.icon} ${item.name}`, radius - 20, 5);
        rouletteCtx.restore();
    }
}

// Spin Animation Logic
function spinRoulette() {
    if (isSpinning) return;
    isSpinning = true;

    const numSegments = ROULETTE_ITEMS.length;
    const segmentAngle = (2 * Math.PI) / numSegments;

    // Pick random target index
    const targetIndex = Math.floor(Math.random() * numSegments);
    const targetItem = ROULETTE_ITEMS[targetIndex];

    // Pointer is at TOP (3 * PI / 2)
    const pointerAngle = (3 * Math.PI) / 2;
    
    // Calculate final angle to align target segment with top pointer
    const fullRotations = 5 + Math.floor(Math.random() * 3); // 5 to 7 full spins
    const targetSegmentCenter = targetIndex * segmentAngle + segmentAngle / 2;
    const finalAngle = pointerAngle - targetSegmentCenter + (fullRotations * 2 * Math.PI);

    const spinDuration = 4000; // 4 seconds
    const startTime = performance.now();
    const startAngle = currentRotation % (2 * Math.PI);
    const totalDistance = finalAngle - startAngle;

    function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / spinDuration, 1);

        // Ease Out Cubic function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        currentRotation = startAngle + totalDistance * easeOut;

        drawRouletteWheel(currentRotation);

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isSpinning = false;
            triggerConfetti();
            setTimeout(() => {
                showToast(`🎉 오늘 대전 맛집 당첨: ${targetItem.name}!`);
                openRestaurantModal(targetItem.restaurantId);
            }, 600);
        }
    }

    requestAnimationFrame(animate);
}

// Confetti Particle Effect
function triggerConfetti() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}

// Situation-based Quick Suggestion
function selectSituation(categoryKey) {
    const matched = DAEJEON_RESTAURANTS.filter(r => 
        r.recommendedFor.includes(categoryKey) || r.category === categoryKey
    );
    
    if (matched.length > 0) {
        const randomPick = matched[Math.floor(Math.random() * matched.length)];
        showToast(`✨ 추천 맛집: ${randomPick.name} (${randomPick.categoryName})`);
        openRestaurantModal(randomPick.id);
    }
}
