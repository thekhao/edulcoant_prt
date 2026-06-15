/**
 * cards.js — Fiches cliquables + filtres + modale de detail
 * =========================================================
 * Genere les cartes a partir de window.EDULCORANTS (data.js),
 * gere les filtres (type), la recherche, et l'ouverture du detail.
 */

(function () {
	"use strict";

	const data = window.EDULCORANTS || [];

	// Libelles lisibles pour chaque type.
	const TYPE_LABEL = {
		reference: "Sucre (reference)",
		naturel: "Naturel",
		artificiel: "Artificiel",
		polyol: "Polyol"
	};

	const CARIES_LABEL = {
		favorise: "Favorise les caries",
		neutre: "Neutre pour les dents",
		protege: "Protege les dents"
	};

	// Etat courant des filtres.
	let activeType = "tous";
	let searchText = "";

	const $filters = document.getElementById("filters");
	const $cards = document.getElementById("cards");
	const $search = document.getElementById("search");
	const $modal = document.getElementById("modal");
	const $modalBox = document.getElementById("modalBox");

	/* ---------- Filtres ---------- */
	const FILTERS = [
		{ id: "tous", label: "Tous" },
		{ id: "naturel", label: "\uD83C\uDF3F Naturels" },
		{ id: "polyol", label: "\uD83E\uDDCA Polyols" },
		{ id: "artificiel", label: "\uD83E\uDDEA Artificiels" },
		{ id: "reference", label: "\uD83E\uDDC2 Sucre" }
	];

	function renderFilters() {
		$filters.innerHTML = "";
		FILTERS.forEach(function (f) {
			const btn = document.createElement("button");
			btn.className = "chip" + (f.id === activeType ? " is-active" : "");
			btn.textContent = f.label;
			btn.setAttribute("aria-pressed", f.id === activeType);
			btn.addEventListener("click", function () {
				activeType = f.id;
				renderFilters();
				renderCards();
			});
			$filters.appendChild(btn);
		});
	}

	/* ---------- Cartes ---------- */
	function matches(item) {
		const okType = activeType === "tous" || item.type === activeType;
		const okSearch =
			!searchText ||
			item.nom.toLowerCase().indexOf(searchText) !== -1 ||
			(item.resume && item.resume.toLowerCase().indexOf(searchText) !== -1);
		return okType && okSearch;
	}

	function renderCards() {
		$cards.innerHTML = "";
		const list = data.filter(matches);

		if (list.length === 0) {
			$cards.innerHTML =
				'<p style="grid-column:1/-1;text-align:center;color:var(--ink-soft)">Aucun edulcorant ne correspond \u00E0 ta recherche.</p>';
			return;
		}

		list.forEach(function (item) {
			const card = document.createElement("button");
			card.className = "card";
			card.style.setProperty("--accent", "var(--type-" + item.type + ")");
			card.setAttribute("aria-label", "Voir la fiche de " + item.nom);
			card.innerHTML =
				'<div class="card__emoji">' + item.emoji + "</div>" +
				'<div class="card__name">' + item.nom + "</div>" +
				'<p class="card__resume">' + item.resume + "</p>" +
				'<div class="card__meta">' +
				'<span class="badge badge--' + item.type + '">' + TYPE_LABEL[item.type] + "</span>" +
				'<span class="badge badge--caries-' + item.caries + '">' + cariesShort(item.caries) + "</span>" +
				"</div>";
			card.addEventListener("click", function () { openModal(item); });
			$cards.appendChild(card);
		});
	}

	function cariesShort(c) {
		if (c === "protege") return "\uD83D\uDE03 Dents OK";
		if (c === "favorise") return "\uD83E\uDDB7 Caries";
		return "\uD83D\uDE10 Neutre dents";
	}

	/* ---------- Modale de detail ---------- */
	function openModal(item) {
		$modalBox.innerHTML =
			'<div class="modal__top">' +
				'<button class="modal__close" id="modalClose" aria-label="Fermer">\u00D7</button>' +
				'<div class="modal__emoji">' + item.emoji + "</div>" +
				'<h3 class="modal__title" id="modalTitle">' + item.nom + "</h3>" +
				'<div class="card__meta">' +
					'<span class="badge badge--' + item.type + '">' + TYPE_LABEL[item.type] + "</span>" +
					'<span class="badge badge--caries-' + item.caries + '">' + CARIES_LABEL[item.caries] + "</span>" +
					(item.codeE && item.codeE !== "\u2014"
						? '<span class="badge" style="background:var(--line);color:var(--ink-soft)">' + item.codeE + "</span>"
						: "") +
				"</div>" +
			"</div>" +
			'<div class="modal__stats">' +
				stat("Pouvoir sucrant", item.pouvoirSucrant + "\u00D7") +
				stat("Calories", item.calories + " kcal/g") +
				stat("Index glycemique", item.ig === 0 ? "0 (nul)" : item.ig) +
			"</div>" +
			section("\uD83E\uDDB7 Caries &amp; dents", CARIES_LABEL[item.caries] + ".") +
			section("\u2764\uFE0F Effets sur la sante", item.sante) +
			section("\uD83C\uDFED Comment c'est fabrique", item.production) +
			section("\uD83D\uDED2 Ou on le trouve", item.usage) +
			section("\u2696\uFE0F Dose &amp; reglementation", item.dose) +
			'<div class="modal__funfact">\uD83D\uDCA1 <strong>Le savais-tu&nbsp;?</strong> ' + item.funFact + "</div>";

		$modal.classList.add("is-open");
		document.body.style.overflow = "hidden";
		document.getElementById("modalClose").addEventListener("click", closeModal);
		document.getElementById("modalClose").focus();
	}

	function stat(label, value) {
		return '<div class="stat"><div class="stat__label">' + label +
			'</div><div class="stat__value">' + value + "</div></div>";
	}

	function section(title, body) {
		return '<div class="modal__section"><h4>' + title + "</h4><p>" + body + "</p></div>";
	}

	function closeModal() {
		$modal.classList.remove("is-open");
		document.body.style.overflow = "";
	}

	// Fermer en cliquant a l'exterieur ou avec Echap.
	$modal.addEventListener("click", function (e) {
		if (e.target === $modal) closeModal();
	});
	document.addEventListener("keydown", function (e) {
		if (e.key === "Escape") closeModal();
	});

	/* ---------- Recherche ---------- */
	$search.addEventListener("input", function (e) {
		searchText = e.target.value.trim().toLowerCase();
		renderCards();
	});

	/* ---------- Init ---------- */
	renderFilters();
	renderCards();
})();
