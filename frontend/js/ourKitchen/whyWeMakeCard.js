const whyWeMakeItems = [
  {
    imgSrc: "../assets/bun-patty-signature.jpg",
    imgAlt: "",
    number: "01",
    title: "burger",
    desc: "Eight burgers, all built on the same smash. The Signature adds two fried eggs and bacon; the Big One is 750 g and meant for sharing.",
  },
  {
    imgSrc: "../assets/parmesan-truffle-fries.jpg",
    imgAlt: "",
    number: "02",
    title: "sides",
    desc: "Hand-cut fries double-fried in clean oil, finished with aged parmesan, truffle, or cheese sauce and bacon.",
  },
  {
    imgSrc: "../assets/roasted-vanilla-bean-shake.jpg",
    imgAlt: "",
    number: "03",
    title: "shakes",
    desc: "Dense frozen custard spun with whole milk, egg yolk and real vanilla bean. Thick enough to need a spoon.",
  },
];

function appendWhyWeMakeItems(sectionSelector, items) {
  const section = document.querySelector(sectionSelector);
  if (!section) return;

  const wrapper = document.createElement("div");
  wrapper.className = "whyWeMake-item-wrapper";

  const fragment = document.createDocumentFragment();

  items.forEach(({ imgSrc, imgAlt, number, title, desc }) => {
    const item = document.createElement("div");
    item.className = "whyWeMake-item";

    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = imgAlt;
    img.className = "whyWeMake-item__img";

    const titleEl = document.createElement("p");
    titleEl.className = "whyWeMake-item__title";

    const numSpan = document.createElement("span");
    numSpan.textContent = number;

    titleEl.append(numSpan, ` ${title}`);

    const descEl = document.createElement("p");
    descEl.className = "whyWeMake-item__desc";
    descEl.textContent = desc;

    item.append(img, titleEl, descEl);
    fragment.appendChild(item);
  });

  wrapper.appendChild(fragment);
  section.append(wrapper);
}

appendWhyWeMakeItems(".whyWeMake", whyWeMakeItems);