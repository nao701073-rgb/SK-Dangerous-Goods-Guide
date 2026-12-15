
(() => {
  "use strict";

  const domesticRoot = document.getElementById("domesticRegulations");
  const internationalRoot = document.getElementById("internationalRegulations");
  const regulations = Array.isArray(window.REGULATION_REGISTRY)
    ? window.REGULATION_REGISTRY
    : [];

  const escapeHtml = value =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const statusLabel = {
    active: "利用可能",
    reference: "公的原典登録済み",
    planned: "データ準備中",
    future: "将来追加",
    "source-uploaded": "原本資料登録済み"
  };

  const documentTypeLabel = {
    law: "法律",
    notification: "告示",
    "ministerial-ordinance": "省令",
    "international-code": "国際コード",
    "international-convention": "国際条約"
  };

  const publisherLinks = {
    "domestic-dangerous-goods-notification": { url: "https://www.mlit.go.jp/maritime/maritime_fr8_000016.html", label: "国土交通省の掲載ページ" },
    "international-imdg": { url: "https://www.imo.org/en/publications/pages/imdg%20code.aspx", label: "IMOの版情報・Supplement" }
  };
  const storedPdfLabels = {
    "domestic-dangerous-goods-notification": "システム登録の危告示PDF",
    "domestic-radioactive-material-transport": "システム登録の放告示PDF",
    "international-imdg": "改正決議PDF（MSC.556(108)、統合版ではありません）"
  };

  function render(items) {
    if (!items.length) {
      return '<div class="empty-state"><strong>登録データがありません</strong></div>';
    }

    return items.map(item => {
      const sourceUrl = item.officialSource?.url;
      const sourcePublisher = item.officialSource?.publisher;
      const sourceOwner = item.officialSource?.sourceOwner;
      const sourceDescription = item.sourceNote || "公的原典";
      const sourceAttribution = sourcePublisher
        ? `
          <div class="regulation-source-attribution" aria-label="出典情報">
            <span class="regulation-source-label">出典</span>
            <div class="regulation-source-body">
              <strong>${escapeHtml(sourcePublisher)}</strong>
              <small>${escapeHtml(sourceDescription)}</small>
              ${sourceOwner && sourceOwner !== sourcePublisher ? `<small>所管：${escapeHtml(sourceOwner)}</small>` : ""}
            </div>
          </div>`
        : "";
      const sourceLink = sourceUrl
        ? `<a class="regulation-source-link" href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(storedPdfLabels[item.regulationId] || "公的原典を開く")} ↗</a>`
        : "";
      const publisher = publisherLinks[item.regulationId];
      const publisherLink = publisher
        ? '<a class="regulation-source-link" href="' + escapeHtml(publisher.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(publisher.label) + ' ↗</a>'
        : "";
      const sourceArea = sourceLink || sourceAttribution
        ? `<div class="regulation-source-area">${publisherLink}${sourceLink}${sourceAttribution}</div>`
        : "";

      const identifiers = [
        item.lawNumber,
        item.lawId ? `法令ID：${item.lawId}` : ""
      ].filter(Boolean);

      return `
        <article class="regulation-card">
          <div class="regulation-meta">
            <span class="regulation-status ${escapeHtml(item.status)}">
              ${escapeHtml(statusLabel[item.status] || item.status)}
            </span>
            <span class="regulation-status">
              ${escapeHtml(documentTypeLabel[item.documentType] || item.documentType)}
            </span>
          </div>
          <div>
            <h3>${escapeHtml(item.shortName)}</h3>
            <p>${escapeHtml(item.officialName)}</p>
            ${item.officialNameJa ? `<p class="regulation-name-ja">${escapeHtml(item.officialNameJa)}</p>` : ""}
            ${item.officialNameEn ? `<p>${escapeHtml(item.officialNameEn)}</p>` : ""}
          </div>
          ${identifiers.length ? `<div class="regulation-identifiers">${identifiers.map(escapeHtml).join("<br>")}</div>` : ""}
          ${sourceArea}
        </article>
      `;
    }).join("");
  }

  domesticRoot.innerHTML = render(
    regulations.filter(item => item.category === "domestic" && item.regulationId !== "domestic-high-pressure-gas-safety")
  );

  internationalRoot.innerHTML = render(
    regulations.filter(item => item.category === "international")
  );
})();
