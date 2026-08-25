const albums = Array.isArray(window.PHOTO_ALBUMS) ? window.PHOTO_ALBUMS : [];

const photoGallery = document.querySelector("#photoGallery");
const photoFilterOptions = document.querySelector("#photoFilterOptions");
const heroImage = document.querySelector("#heroImage");

const dialog = document.querySelector("#photoDialog");
const closeDialog = document.querySelector("#closeDialog");
const dialogImage = document.querySelector("#dialogImage");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogStory = document.querySelector("#dialogStory");
const dialogLocation = document.querySelector("#dialogLocation");
const dialogDate = document.querySelector("#dialogDate");
const dialogGear = document.querySelector("#dialogGear");
const dialogTags = document.querySelector("#dialogTags");

let activePhotoTag = "全部";
const PHOTO_FILTER_TAGS = ["全部", "人像", "风光", "美食", "街道"];

const cover = window.PHOTO_COVER || albums[0];
if (cover) {
  heroImage.src = cover.image;
  heroImage.alt = cover.title || "";
}

function formatDate(value) {
  if (!value) return "未填写";
  const match = String(value).match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!match) return value;
  return `${match[1]}/${match[2].padStart(2, "0")}/${match[3].padStart(2, "0")}`;
}

function getFilteredPhotos() {
  const works = albums.flatMap((album) => album.photos);
  if (activePhotoTag === "全部") return works;
  return works.filter((work) => (work.tags || []).includes(activePhotoTag));
}

function getPhotoOrientation(work) {
  if (["portrait", "landscape", "square"].includes(work.orientation)) {
    return work.orientation;
  }
  if (work.width && work.height) {
    if (work.width > work.height) return "landscape";
    if (work.height > work.width) return "portrait";
    return "square";
  }
  return "square";
}

function shufflePhotos(works) {
  const shuffled = [...works];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index]
    ];
  }
  return shuffled;
}

function renderPhotoGallery() {
  const works = shufflePhotos(getFilteredPhotos());
  if (!works.length) {
    photoGallery.innerHTML = `<div class="empty-state">没有找到匹配的照片。</div>`;
    return;
  }
  photoGallery.innerHTML = works
    .map(
      (work) => `
        <article class="photo-card is-${getPhotoOrientation(work)}" tabindex="0" role="button" data-photo="${work.id}" aria-label="查看${work.title}">
          <figure>
            <div class="thumb">
              <img src="${work.image}" alt="${work.title}" loading="lazy" />
            </div>
          </figure>
          <div class="photo-meta">
            <h3>${work.title}</h3>
            <p>${formatDate(work.date)} · ${work.location || "未填写"}</p>
            ${work.story ? `<p class="photo-story">${work.story}</p>` : ""}
          </div>
        </article>
      `
    )
    .join("");
}

function renderFilterOptions() {
  photoFilterOptions.innerHTML = PHOTO_FILTER_TAGS
    .map(
      (tag) => `
        <button
          type="button"
          class="filter-chip ${tag === activePhotoTag ? "is-active" : ""}"
          data-tag="${tag}"
          aria-pressed="${tag === activePhotoTag}"
        >
          ${tag}
        </button>
      `
    )
    .join("");
}

const allPhotos = () => albums.flatMap((album) => album.photos);

function openWork(work) {
  dialogImage.src = work.image;
  dialogImage.alt = work.title;
  dialog.dataset.orientation = getPhotoOrientation(work);
  dialogImage.style.aspectRatio =
    work.width && work.height ? `${work.width} / ${work.height}` : "";
  dialogTitle.textContent = work.title;
  dialogStory.textContent = work.story;
  dialogLocation.textContent = work.location || "未填写";
  dialogDate.textContent = formatDate(work.date);
  dialogGear.textContent = [work.camera, work.lens].filter(Boolean).join(" / ") || "未填写";
  dialogTags.innerHTML = (work.tags || []).map((tag) => `<span>${tag}</span>`).join("");
  dialog.showModal();
}

photoGallery.addEventListener("click", (event) => {
  const card = event.target.closest(".photo-card");
  if (!card) return;
  const work = allPhotos().find((item) => item.id === card.dataset.photo);
  if (work) openWork(work);
});

photoGallery.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".photo-card");
  if (!card) return;
  event.preventDefault();
  const work = allPhotos().find((item) => item.id === card.dataset.photo);
  if (work) openWork(work);
});

photoFilterOptions.addEventListener("click", (event) => {
  const chip = event.target.closest(".filter-chip");
  if (!chip) return;
  activePhotoTag = chip.dataset.tag;
  renderFilterOptions();
  renderPhotoGallery();
});

closeDialog.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderFilterOptions();
renderPhotoGallery();
