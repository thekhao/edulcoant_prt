/**
 * main.js — Sections "Mythes/Realites" + "Fabrication" + animations
 * =================================================================
 * - Genere les cartes retournables (mythes vs realites)
 * - Genere le schema de fabrication par etapes (onglets)
 * - Gere les animations d'apparition au scroll (reveal)
 */

(function () {
	"use strict";

	/* ============ 1. Mythes vs Realites ============ */
	const MYTHS = [
		{
			mythe: "Les edulcorants donnent autant de caries que le sucre.",
			realite: "Faux. Les bacteries de la bouche ne peuvent pas les transformer en acide. Beaucoup sont neutres, et le xylitol protege meme les dents."
		},
		{
			mythe: "L'aspartame est un poison dangereux.",
			realite: "A doses normales, il est juge sur par les agences sanitaires. Il faudrait en consommer des quantites enormes pour depasser la dose de securite."
		},
		{
			mythe: "Tous les edulcorants sont des produits chimiques de synthese.",
			realite: "Non. Certains viennent de plantes (stevia) ou de fruits (fruit du moine), d'autres sont des polyols presents dans la nature."
		},
		{
			mythe: "Les boissons 'zero' font maigrir automatiquement.",
			realite: "Elles evitent les calories du sucre, mais ne font pas maigrir a elles seules. L'alimentation globale et l'activite comptent le plus."
		},
		{
			mythe: "On peut manger autant de bonbons 'sans sucre' qu'on veut.",
			realite: "Attention : beaucoup contiennent des polyols qui, en exces, donnent des maux de ventre et un effet laxatif."
		},
		{
			mythe: "Les edulcorants conviennent a tout le monde sans exception.",
			realite: "Presque. Mais l'aspartame est deconseille en cas de phenylcetonurie, et le xylitol est toxique pour les chiens."
		}
	];

	const $myths = document.getElementById("myths");
	MYTHS.forEach(function (m) {
		const card = document.createElement("div");
		card.className = "flip";
		card.setAttribute("tabindex", "0");
		card.setAttribute("role", "button");
		card.setAttribute("aria-label", "Reveler la realite");
		card.innerHTML =
			'<div class="flip__inner">' +
				'<div class="flip__face flip__front">' +
					'<div class="flip__tag">\u274C Mythe</div>' +
					'<div class="flip__text">' + m.mythe + "</div>" +
					'<div class="flip__hint">\uD83D\uDC46 Clique pour la realite</div>' +
				"</div>" +
				'<div class="flip__face flip__back">' +
					'<div class="flip__tag">\u2705 Realite</div>' +
					'<div class="flip__text">' + m.realite + "</div>" +
				"</div>" +
			"</div>";
		function toggle() { card.classList.toggle("is-flipped"); }
		card.addEventListener("click", toggle);
		card.addEventListener("keydown", function (e) {
			if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
		});
		$myths.appendChild(card);
	});

	/* ============ 2. Schema de fabrication ============ */
	const RECETTES = [
		{
			id: "stevia", label: "\uD83C\uDF3F Stevia",
			steps: [
				{ emoji: "\uD83C\uDF31", t: "Culture", d: "On cultive la plante Stevia rebaudiana." },
				{ emoji: "\uD83C\uDF43", t: "Recolte", d: "On recolte et seche les feuilles riches en molecules sucrantes." },
				{ emoji: "\uD83D\uDCA7", t: "Extraction", d: "On infuse les feuilles dans l'eau pour extraire les glycosides de steviol." },
				{ emoji: "\u2728", t: "Purification", d: "On filtre et purifie pour obtenir une poudre blanche tres sucrante." }
			]
		},
		{
			id: "aspartame", label: "\uD83E\uDDEA Aspartame",
			steps: [
				{ emoji: "\uD83E\uDDEB", t: "Acides amines", d: "On part de deux acides amines : acide aspartique et phenylalanine." },
				{ emoji: "\uD83D\uDD17", t: "Liaison", d: "On les lie chimiquement en laboratoire pour former la molecule." },
				{ emoji: "\u2697\uFE0F", t: "Synthese", d: "Une serie de reactions controlees produit l'aspartame." },
				{ emoji: "\uD83E\uDDC2", t: "Sechage", d: "On purifie et seche en une poudre 200\u00D7 plus sucrante que le sucre." }
			]
		},
		{
			id: "erythritol", label: "\u2744\uFE0F Erythritol",
			steps: [
				{ emoji: "\uD83C\uDF3D", t: "Glucose", d: "On part du glucose issu de l'amidon de mais." },
				{ emoji: "\uD83E\uDDA0", t: "Fermentation", d: "Des levures transforment le glucose en erythritol." },
				{ emoji: "\uD83D\uDD0E", t: "Filtration", d: "On separe et nettoie le liquide obtenu." },
				{ emoji: "\u2744\uFE0F", t: "Cristallisation", d: "On le fait cristalliser en petits grains presque sans calorie." }
			]
		},
		{
			id: "xylitol", label: "\uD83E\uDDB7 Xylitol",
			steps: [
				{ emoji: "\uD83E\uDEB5", t: "Fibres vegetales", d: "On part de fibres de bois (bouleau) ou de rafles de mais." },
				{ emoji: "\uD83D\uDCA7", t: "Extraction", d: "On en extrait un sucre appele xylose." },
				{ emoji: "\u2697\uFE0F", t: "Hydrogenation", d: "On ajoute de l'hydrogene au xylose pour le transformer en xylitol." },
				{ emoji: "\uD83E\uDDC2", t: "Cristallisation", d: "On obtient des cristaux au gout proche du sucre, doux pour les dents." }
			]
		}
	];

	const $tabs = document.getElementById("prodTabs");
	const $flow = document.getElementById("prodFlow");
	let activeRecette = RECETTES[0].id;

	function renderTabs() {
		$tabs.innerHTML = "";
		RECETTES.forEach(function (r) {
			const b = document.createElement("button");
			b.className = "chip" + (r.id === activeRecette ? " is-active" : "");
			b.textContent = r.label;
			b.addEventListener("click", function () {
				activeRecette = r.id;
				renderTabs();
				renderFlow();
			});
			$tabs.appendChild(b);
		});
	}

	function renderFlow() {
		const r = RECETTES.find(function (x) { return x.id === activeRecette; });
		$flow.innerHTML = "";
		r.steps.forEach(function (s, i) {
			const step = document.createElement("div");
			step.className = "flow__step";
			step.innerHTML =
				'<div class="flow__num">' + (i + 1) + "</div>" +
				'<div class="flow__emoji">' + s.emoji + "</div>" +
				"<h4>" + s.t + "</h4><p>" + s.d + "</p>";
			$flow.appendChild(step);
			if (i < r.steps.length - 1) {
				const arrow = document.createElement("div");
				arrow.className = "flow__arrow";
				arrow.textContent = "\u2192";
				$flow.appendChild(arrow);
			}
		});
	}

	renderTabs();
	renderFlow();

	/* ============ 3. Animations au scroll ============ */
	const reveals = document.querySelectorAll(".reveal");
	if ("IntersectionObserver" in window) {
		const io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) {
					e.target.classList.add("is-visible");
					io.unobserve(e.target);
				}
			});
		}, { threshold: 0.15 });
		reveals.forEach(function (el) { io.observe(el); });
	} else {
		reveals.forEach(function (el) { el.classList.add("is-visible"); });
	}
})();
