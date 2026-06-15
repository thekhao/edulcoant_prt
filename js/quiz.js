/**
 * quiz.js — Quiz ludique vrai/faux avec score
 * ============================================
 * Questions melangees a chaque partie, feedback immediat,
 * barre de progression, score final et message personnalise.
 */

(function () {
	"use strict";

	const QUESTIONS = [
		{ q: "Le xylitol aide \u00E0 prot\u00E9ger les dents contre les caries.", a: true,
		  e: "Vrai ! Les bact\u00E9ries de la bouche n'arrivent pas \u00E0 le digerer, ce qui les affaiblit." },
		{ q: "L'aspartame contient beaucoup de calories quand on l'utilise.", a: false,
		  e: "Faux. Il est tr\u00E8s sucrant, donc on en met une quantit\u00E9 minuscule : l'apport calorique est negligeable." },
		{ q: "La stevia provient d'une plante.", a: true,
		  e: "Vrai ! On extrait les molecules sucrantes des feuilles de Stevia rebaudiana." },
		{ q: "Les edulcorants intenses font autant grossir que le sucre.", a: false,
		  e: "Faux. La plupart apportent zero ou tres peu de calories par rapport au sucre." },
		{ q: "Le sucralose est fabrique \u00E0 partir du vrai sucre.", a: true,
		  e: "Vrai ! On modifie la molecule de sucre pour la rendre 600\u00D7 plus sucrante et non digerable." },
		{ q: "Manger trop de polyols (xylitol, sorbitol) peut donner mal au ventre.", a: true,
		  e: "Vrai ! En grande quantite, ils ont un effet laxatif (ballonnements, diarrhee)." },
		{ q: "Tous les edulcorants donnent des caries comme le sucre.", a: false,
		  e: "Faux. La plupart sont neutres pour les dents, et certains (xylitol) les protegent meme." },
		{ q: "La saccharine a ete decouverte au 19e siecle.", a: true,
		  e: "Vrai ! C'est le tout premier edulcorant artificiel, decouvert en 1879." },
		{ q: "Le xylitol est sans danger pour les chiens.", a: false,
		  e: "Faux ! Le xylitol est toxique pour les chiens, meme en petite quantite." },
		{ q: "Le cyclamate est autorise en Europe mais interdit aux Etats-Unis.", a: true,
		  e: "Vrai ! Un bon exemple que les regles changent d'un pays \u00E0 l'autre." }
	];

	const $quiz = document.getElementById("quiz");
	let order = [];
	let current = 0;
	let score = 0;
	let answered = false;

	// Melange (Fisher-Yates).
	function shuffle(arr) {
		const a = arr.slice();
		for (let i = a.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[a[i], a[j]] = [a[j], a[i]];
		}
		return a;
	}

	function start() {
		order = shuffle(QUESTIONS);
		current = 0;
		score = 0;
		renderQuestion();
	}

	function renderQuestion() {
		answered = false;
		const item = order[current];
		const pct = Math.round((current / order.length) * 100);
		$quiz.innerHTML =
			'<div class="quiz__card">' +
				'<div class="quiz__progress">Question ' + (current + 1) + " / " + order.length +
				'  \u2022  Score : ' + score + "</div>" +
				'<div class="quiz__bar"><span style="width:' + pct + '%"></span></div>' +
				'<div class="quiz__question">' + item.q + "</div>" +
				'<div class="quiz__answers">' +
					'<button class="btn btn--true" data-val="true">\u2714\uFE0F Vrai</button>' +
					'<button class="btn btn--false" data-val="false">\u2716\uFE0F Faux</button>' +
				"</div>" +
				'<div class="quiz__feedback" id="qfb"></div>' +
				'<button class="btn btn--primary quiz__next" id="qnext">Suivant \u2192</button>' +
			"</div>";

		Array.prototype.forEach.call($quiz.querySelectorAll("[data-val]"), function (btn) {
			btn.addEventListener("click", function () {
				handleAnswer(btn.getAttribute("data-val") === "true");
			});
		});
		document.getElementById("qnext").addEventListener("click", next);
	}

	function handleAnswer(val) {
		if (answered) return;
		answered = true;
		const item = order[current];
		const good = val === item.a;
		if (good) score++;

		const $fb = document.getElementById("qfb");
		$fb.className = "quiz__feedback is-shown " + (good ? "is-good" : "is-bad");
		$fb.innerHTML = "<strong>" + (good ? "\u2705 Bonne reponse !" : "\u274C Rate !") + "</strong>" + item.e;
		document.getElementById("qnext").classList.add("is-shown");
	}

	function next() {
		if (!answered) return;
		current++;
		if (current < order.length) renderQuestion();
		else renderResult();
	}

	function renderResult() {
		const total = order.length;
		const msg = badge(score, total);
		$quiz.innerHTML =
			'<div class="quiz__card quiz__result">' +
				'<div class="quiz__badge-msg">' + msg.emoji + " " + msg.title + "</div>" +
				'<div class="quiz__score">' + score + " / " + total + "</div>" +
				"<p>" + msg.text + "</p>" +
				'<button class="btn btn--primary" id="qreplay">\uD83D\uDD01 Rejouer</button>' +
			"</div>";
		document.getElementById("qreplay").addEventListener("click", start);
	}

	function badge(s, total) {
		const ratio = s / total;
		if (ratio === 1) return { emoji: "\uD83C\uDFC6", title: "Expert du sucre !", text: "Sans faute ! Tu maitrises les edulcorants sur le bout des doigts." };
		if (ratio >= 0.7) return { emoji: "\uD83C\uDF1F", title: "Tres bon niveau !", text: "Bravo, il ne te manque que quelques details." };
		if (ratio >= 0.4) return { emoji: "\uD83D\uDC4D", title: "Pas mal !", text: "Tu progresses. Relis les fiches et retente ta chance." };
		return { emoji: "\uD83C\uDF31", title: "En apprentissage", text: "Pas grave ! Explore les fiches puis reviens battre ton score." };
	}

	start();
})();
