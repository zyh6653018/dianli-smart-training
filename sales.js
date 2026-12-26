const previewMeta = {
  transformer: {
    title: "TMG 630 10/0.4 kV 油浸式变压器",
    meta: "公开来源实机模型 · 可旋转缩放查看",
  },
  polebreaker: {
    title: "ZW32-12 户外柱上真空断路器",
    meta: "真实户外设备细节 · 教学动作逻辑",
  },
  switchgear: {
    title: "KYN28A-12 开关柜",
    meta: "真实柜体外观 · 教学联锁拆解",
  },
};

const tabs = [...document.querySelectorAll("[data-preview]")];
const previews = [...document.querySelectorAll("[data-device]")];

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.preview;
    tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    previews.forEach((image) => image.classList.toggle("is-active", image.dataset.device === key));
    document.querySelector("#previewTitle").textContent = previewMeta[key].title;
    document.querySelector("#previewMeta").textContent = previewMeta[key].meta;
  });
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
