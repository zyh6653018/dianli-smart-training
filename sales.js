// When a reader taps WeChat's native “阅读原文” link, take them straight to the
// interactive demo. Direct visitors to the sales page keep the full product pitch.
if (document.referrer.includes('mp.weixin.qq.com')) {
  window.location.replace('demo/');
}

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

const copyInquiry = document.querySelector("#copyInquiry");
copyInquiry.addEventListener("click", async () => {
  const text = "智训试点 + 单位名称 + 联系方式";
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
  copyInquiry.textContent = "已复制，去公众号粘贴发送";
  setTimeout(() => { copyInquiry.textContent = "复制咨询内容"; }, 3000);
});
