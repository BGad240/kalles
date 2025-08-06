/** =====================
 * Quick Preview Modal
 * ===================== */
const closePrwBtn = document.querySelectorAll(".close-preview");
const prwContainer = document.querySelector(".prw-modal-container");
const prvOverlay = document.querySelector(".prv-overlay");
const openPrvBtn = document.querySelectorAll(".open-brv-btn");

console.log(openPrvBtn)
console.log(prwContainer)
console.log(prvOverlay)



function closeModal(main, overlay, measure, cntr) {
    main.classList.add(measure);
    main.classList.replace("opacity-100", "opacity-0");
    overlay.classList.replace("opacity-100", "opacity-0");
    setTimeout(() => {
        overlay?.classList.add("hidden");
        cntr?.classList.add("hidden");
    }, 707);
}

function openModal(main, overlay, measure, cntr) {
    cntr?.classList.remove("hidden");
    overlay.classList.remove("hidden");
    setTimeout(() => overlay.classList.replace("opacity-0", "opacity-100"), 100);
    setTimeout(() => {
        main.classList.replace("opacity-0", "opacity-100");
        main.classList.remove(measure);
    }, 200);
}

closePrwBtn.forEach(btn => btn.addEventListener("click", () => closeModal(prwContainer, prvOverlay, "translate-y-[400px]")));
openPrvBtn.forEach(btn => btn.addEventListener("click", () => openModal(prwContainer, prvOverlay, "translate-y-[400px]")));



/** =====================
 * Search Modal
 * ======================*/


const openSearch = document.querySelector(".open-search-btn")
const searchModalCntr = document.querySelector(".search-modal");
const searchParent = document.querySelector(".search-parent");
const searchOverlay = document.querySelector(".search-overlay");
const closeSearchBtn = document.querySelector(".close-search-btn")


closeSearchBtn?.addEventListener("click", () => closeModal(searchParent, searchOverlay, "translate-x-[100%]", searchModalCntr))
searchOverlay?.addEventListener("click", () => closeModal(searchParent, searchOverlay, "translate-x-[100%]", searchModalCntr))
openSearch?.addEventListener('click', () => openModal(searchParent, searchOverlay, "translate-x-[100%]", searchModalCntr));




/** =====================
 * sort Modal
 * ======================*/

const filterOpen = document.querySelector(".open-filter-btn")
const filterContainer = document.querySelector(".filter-modal-container");
const filterParent = document.querySelector(".filter-panel");
const filterOverlay = document.querySelector(".filter-overlay");
const closeFilterBtn = document.querySelector(".close-filter-btn")




closeFilterBtn?.addEventListener("click", () => closeModal(filterParent, filterOverlay, "-translate-x-[100%]", filterContainer))
filterOverlay?.addEventListener("click", () => closeModal(filterParent, filterOverlay, "-translate-x-[100%]", filterContainer))
filterOpen?.addEventListener('click', () => openModal(filterParent, filterOverlay, "-translate-x-[100%]", filterContainer));








/** =====================
 * filter Modal
 * ======================*/

const openBottomSort = document.querySelector(".bottom-sort-open-btn")
const sortBottomModalCntr = document.querySelector(".sort-modal-container");
const sortBParent = document.querySelector(".sort-modal");
const sortbOverlay = document.querySelector(".sort-overlay");
const closeBtmSortBtn = document.querySelector(".close-sort-btn")


console.log(sortBParent)

closeBtmSortBtn?.addEventListener("click", () => closeModal(sortBParent, sortbOverlay, "translate-y-full", sortBottomModalCntr))
sortbOverlay?.addEventListener("click", () => closeModal(sortBParent, sortbOverlay, "translate-y-full", sortBottomModalCntr))
openBottomSort?.addEventListener('click', () => openModal(sortBParent, sortbOverlay, "translate-y-full", sortBottomModalCntr));







/** =====================
 * Quick Shop Modal
 * ===================== */
const openQshopMdl = document.querySelectorAll(".open-qshop-modal");
const closeShop = document.querySelector(".close-shop");
const shopOverlay = document.querySelector(".shop-overlay");
const shopContainer = document.querySelector(".shop-container");
const shopMain = document.querySelector(".shop-main");

openQshopMdl?.forEach(btn => btn.addEventListener("click", () => openModal(shopMain, shopOverlay, "translate-y-[400px]", shopContainer)));
closeShop?.addEventListener("click", () =>  closeModal(shopMain, shopOverlay, "translate-y-[400px]", shopContainer))

/** =====================
 * Sidebar Modal
 * ===================== */
const sbmodal = document.querySelector(".sidebar-modal");
const sboverlay = document.querySelector(".sb-overlay");
const sbmain = document.querySelector(".sb-main");
const sbbtn = document.querySelector(".sb-open-btn");
const closeSbBtn = document.querySelector(".close-sb");
const sbMenu = document.querySelector(".sb-menu");
const sbCate = document.querySelector(".sb-cate");
const sbBar = document.querySelector(".sb-bar");
const sbCateTab = document.querySelector(".sb-cate-part");

sbbtn?.addEventListener("click", () => openModal(sbmain, sboverlay, "-translate-x-[300px]", sbmodal));
closeSbBtn?.addEventListener("click", () => closeModal(sbmain, sboverlay, "-translate-x-[300px]", sbmodal));
sboverlay?.addEventListener("click", () => closeModal(sbmain, sboverlay, "-translate-x-[300px]", sbmodal));

let activeTab = 'sb-menu';
updateActiveStyles();

sbCate?.addEventListener('click', () => switchTab('sb-cate'));
sbMenu?.addEventListener('click', () => switchTab('sb-menu'));

function switchTab(tab) {
    activeTab = tab;
    sbBar.classList.toggle("translate-x-[100%]", tab === 'sb-cate');
    sbCateTab.classList.toggle("hidden", tab !== 'sb-cate');
    updateActiveStyles();
}

function updateActiveStyles() {
    sbCate.classList.toggle("bg-black/10", activeTab === 'sb-cate');
    sbMenu.classList.toggle("bg-black/10", activeTab === 'sb-menu');
}

/** =====================
 * Sidebar Submenus
 * ===================== */
const sbSubMenuBtns = document.querySelectorAll(".toggle-main-submenu");
const sbSecondMenuBtns = document.querySelectorAll(".toggle-second-submenu");

function toggleSubmenu(btn) {
    const subMenu = btn.parentElement.nextElementSibling;
    const parent = btn.parentElement;
    const icon = btn.querySelector("svg");
    const path = btn.querySelector(".icon-path");

    if (!subMenu) return;

    subMenu.classList.toggle("hidden");
    const isOpen = !subMenu.classList.contains("hidden");

    parent.classList.toggle("bg-gray-100", isOpen);
    icon.classList.toggle("rotate-180", isOpen);

    setTimeout(() => {
        path.setAttribute("d", isOpen ? "M4 12h16" : "M12 4v16m8-8H4");
    }, 350);
}

sbSubMenuBtns?.forEach(btn => btn.addEventListener("click", () => toggleSubmenu(btn)));
sbSecondMenuBtns?.forEach(btn => btn.addEventListener("click", () => toggleSubmenu(btn)));

/** =====================
 * Cart Modal & Free Shipping Truck
 * ===================== */
const openCartBtn = document.querySelector(".open-cart-btn");
const cartOverlay = document.querySelector(".cart-overlay");
const cartMain = document.querySelector(".cart-parent");
const cartCntr = document.querySelector(".quick-cart-modal");
const closeCartModalBtn = document.querySelector(".close-cart-btn");

openCartBtn?.addEventListener("click", () => openModal(cartMain, cartOverlay, "translate-x-[400px]", cartCntr));
closeCartModalBtn?.addEventListener("click", () => closeModal(cartMain, cartOverlay, "translate-x-[400px]", cartCntr));
cartOverlay?.addEventListener("click", () => closeModal(cartMain, cartOverlay, "translate-x-[400px]", cartCntr));

const car = document.querySelector(".truck-free-ship");
const mainCar = document.querySelector(".main-car");
const priceElms = document.querySelectorAll(".item-price");
const carRoad = document.querySelector(".the-road");
const notEmpty = document.querySelector(".not-empty");
const totalElm = document.querySelector(".total");
const freeShippingGoal = 100;

let totalValue = parseFloat(totalElm.textContent.replace("$", ""));
let itemsTotal = !notEmpty.classList.contains("hidden") ? totalValue : 0;
let progressAmount = (itemsTotal / freeShippingGoal) * 100;

carRoad.classList.replace("before:w-[2%]", `before:w-[${progressAmount}%]`);
car.classList.replace("w-[0%]", `w-[calc(${progressAmount}%-15px)]`);

const colorClasses = [
    'before:bg-red-700',
    'before:bg-yellow-500',
    'before:bg-[#00badb]',
    'before:bg-green-700'
];
carRoad.classList.remove(...colorClasses);

if (progressAmount >= 100) {
    carRoad.classList.add('before:bg-green-700');
    mainCar.classList.add('text-green-700');
} else if (progressAmount > 50) {
    carRoad.classList.add('before:bg-[#00badb]');
    mainCar.classList.add('text-[#00badb]');
} else if (progressAmount > 10) {
    carRoad.classList.add('before:bg-yellow-500');
    mainCar.classList.add('text-yellow-500');
} else {
    carRoad.classList.add('before:bg-red-700');
    mainCar.classList.add('text-red-700');
}

/** =====================
 * Totals & Cart Operations
 * مش كاملة
 * ===================== */
const taxRate = 0.07;

const updateTotals = () => {
    let subtotal = 0;

    document.querySelectorAll(".cart-item").forEach(item => {
        const price = parseFloat(item.querySelector(".item-price").textContent.replace("$", ""));
        const qty = parseInt(item.querySelector(".item-qty").textContent);
        subtotal += price * qty;
    });

    const taxes = subtotal * taxRate;
    const total = subtotal + taxes;

    document.querySelector(".subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.querySelector(".taxes").textContent = `$${taxes.toFixed(2)}`;
    document.querySelector(".total").textContent = `$${total.toFixed(2)}`;
};

updateTotals();

document.querySelectorAll(".cart-item").forEach(item => {
    const qtyElm = item.querySelector(".item-qty");
    const minusBtn = item.querySelector(".btn-minus");
    const plusBtn = item.querySelector(".btn-plus");
    const deleteBtn = item.querySelector(".btn-delete");

    minusBtn.addEventListener("click", () => {
        let qty = parseInt(qtyElm.textContent);
        if (qty > 1) qtyElm.textContent = --qty;
        updateTotals();
    });

    plusBtn.addEventListener("click", () => {
        let qty = parseInt(qtyElm.textContent);
        qtyElm.textContent = ++qty;
        updateTotals();
    });

    deleteBtn.addEventListener("click", () => {
        item.remove();
        updateTotals();
    });
});

/** =====================
 * Cart Image Change
 * ===================== */
const colorDots = document.querySelectorAll(".color-dot");
colorDots.forEach(dot => {
    dot.addEventListener("pointerenter", () => {
        const card = dot.closest("div.flex.flex-col.gap-3");
        const mainImg = card.querySelector(".main-img-cart");
        mainImg.src = dot.dataset.img;
    });
});

/** =====================
 * Header Megamenu Animation (To be reviewed)
 * ===================== */

/** =====================
 * Slider Drag (Mouse & Touch)
 * ===================== */
const sliderTrack = document.getElementById('slider-track');
const slides = document.querySelectorAll('#slider-track > div');

let isDragging = false, startX = 0, currentTranslate = 0, prevTranslate = 0, currentIndex = 0;

sliderTrack.addEventListener('mousedown', startDrag);
sliderTrack.addEventListener('mousemove', dragMove);
sliderTrack.addEventListener('mouseup', endDrag);
sliderTrack.addEventListener('mouseleave', endDrag);

sliderTrack.addEventListener('touchstart', startDrag);
sliderTrack.addEventListener('touchmove', dragMove);
sliderTrack.addEventListener('touchend', endDrag);

function startDrag(e) {
    isDragging = true;
    startX = getPositionX(e);
    sliderTrack.style.transition = 'none';
}

function dragMove(e) {
    if (!isDragging) return;
    const currentPosition = getPositionX(e);
    currentTranslate = prevTranslate + currentPosition - startX;
    sliderTrack.style.transform = `translateX(${currentTranslate}px)`;
}

function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    const movedBy = currentTranslate - prevTranslate;

    if (movedBy < -100 && currentIndex < slides.length - 1) currentIndex++;
    if (movedBy > 100 && currentIndex > 0) currentIndex--;

    setPositionByIndex();
}

function getPositionX(e) {
    return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
}

function setPositionByIndex() {
    currentTranslate = currentIndex * -window.innerWidth;
    prevTranslate = currentTranslate;
    sliderTrack.style.transition = 'transform 0.5s ease';
    sliderTrack.style.transform = `translateX(${currentTranslate}px)`;
    resetAnimations(slides[currentIndex]);
}

function resetAnimations(slide) {
    const animatedElements = slide.querySelectorAll('[class*="animate-"]');
    animatedElements.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = '';
    });
}
