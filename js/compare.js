/**
 * compare.js — Comparateur de deux edulcorants
 * =============================================
 * Deux menus deroulants, affichage cote a cote, barres visuelles
 * (calories + pouvoir sucrant) et phrase de synthese automatique.
 */

(function () {
	"use strict";

	const data = window.EDULCORANTS || [];
	const $a = document.getElementById("cmpA");
	const $b = document.getElementById("cmpB");
	const $out = document.getElementById("compare");

	// Valeurs max pour calibrer les barres (echelle commune).
	const MAX_POUVOIR = Math.max.apply(null, data.map(function (d) { return d.pouvoirSucrant; }));
	const MAX_CAL = Math.max.apply(null, data.map(function (d) { return d.calories; }));

	const CARIES_LABEL = {
		favorise: "Favorise les caries",
		neutre: "Neutre pour les dents",
		protege: "Protege les dents"
	};

	function fillSelects() {
		data.forEach(function (d, i) {
			$a.appendChild(option(d, i));
			$b.appendChild(option(d, i));
		});
		// Choix par defaut : Sucre vs Stevia (ou les deux premiers).
		$a.value = findIndex("sucre", 0);
		$b.value = findIndex("stevia", 1);
	}

	function option(d, i) {
		const o = document.createElement("option");
		o.value = i;
		o.textContent = d.emoji + "  " + d.nom;
		return o;
	}

	function findIndex(id, fallback) {
		const i = data.findIndex(function (d) { return d.id === id; });
		return i === -1 ? fallback : i;
	}

	function colHTML(d, color) {
		return (
			'<div class="compare__col" style="--accent:var(--type-' + d.type + ')">' +
				"<h3>" + d.emoji + " " + d.nom + "</h3>" +
				row("Pouvoir sucrant", d.pouvoirSucrant + "\u00D7 le sucre",
					bar(d.pouvoirSucrant, MAX_POUVOIR, color)) +
				row("Calories", d.calories + " kcal/g",
					bar(d.calories, MAX_CAL, color)) +
				row("Index glycemique", d.ig === 0 ? "0 (n'eleve pas la glycemie)" : String(d.ig), "") +
				row("Effet sur les dents", CARIES_LABEL[d.caries], "") +
				row("Origine", typeLabel(d.type), "") +
				row("Usages", d.usage, "") +
			"</div>"
		);
	}

	function row(label, value, extra) {
		return '<div class="compare__row"><div class="lbl">' + label +
			'</div><div class="val">' + value + "</div>" + extra + "</div>";
	}

	function bar(value, max, color) {
		const pct = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
		return '<div class="metric-track"><div class="metric-fill" style="width:' +
			pct + "%;background:" + color + '"></div></div>';
	}

	function typeLabel(t) {
		return { reference: "Sucre de reference", naturel: "Naturel (plante/fruit)",
			artificiel: "Artificiel (synthese)", polyol: "Polyol (sucre-alcool)" }[t] || t;
	}

	// Phrase de synthese intelligente.
	function verdict(a, b) {
		if (a.id === b.id) return "Choisis deux edulcorants differents pour les comparer.";
		const parts = [];

		// Calories
		if (a.calories !== b.calories) {
			const less = a.calories < b.calories ? a : b;
			parts.push("<strong>" + less.nom + "</strong> est le moins calorique (" + less.calories + " kcal/g)");
		} else {
			parts.push("les deux ont le meme apport calorique");
		}

		// Pouvoir sucrant
		if (a.pouvoirSucrant !== b.pouvoirSucrant) {
			const more = a.pouvoirSucrant > b.pouvoirSucrant ? a : b;
			parts.push("<strong>" + more.nom + "</strong> sucre le plus fort (" + more.pouvoirSucrant + "\u00D7)");
		}

		// Dents
		const protege = [a, b].filter(function (x) { return x.caries === "protege"; });
		const favorise = [a, b].filter(function (x) { return x.caries === "favorise"; });
		if (protege.length) parts.push("<strong>" + protege[0].nom + "</strong> est meme bon pour les dents");
		else if (favorise.length) parts.push("<strong>" + favorise[0].nom + "</strong> favorise les caries");

		return "\uD83D\uDCA1 " + capitalize(parts.join(" \u2022 ")) + ".";
	}

	function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

	function render() {
		const a = data[parseInt($a.value, 10)];
		const b = data[parseInt($b.value, 10)];
		$out.innerHTML =
			colHTML(a, "var(--pink)") +
			colHTML(b, "var(--purple)") +
			'<div class="compare__verdict">' + verdict(a, b) + "</div>";
	}

	$a.addEventListener("change", render);
	$b.addEventListener("change", render);

	fillSelects();
	render();
})();
