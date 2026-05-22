/**
 * Portfolio — Bonraisin Axel
 * Gère :
 *  - Modale "Compétences" (a11y : focus, Escape, focus retour)
 *  - Calendrier mensuel statique
 *  - Sélection de créneaux et formulaire de réservation
 *  - Toast non-bloquant (remplace alert/confirm/prompt)
 */

(() => {
	'use strict';

	// =========================================================
	// Contenu de la modale Compétences
	// =========================================================
	const modalContent = {
		html: {
			title: 'HTML',
			text: "Je suis capable de structurer des pages web de manière claire, sémantique et optimisée pour le SEO. Grâce à une utilisation intelligente des balises HTML, je veille à ce que chaque élément de contenu soit bien ordonné, tout en respectant les normes du web. Que ce soit pour créer une page simple ou un site complexe, je conçois des bases solides qui facilitent l'intégration du CSS et du JavaScript, tout en assurant une compatibilité cross-browser et une accessibilité pour tous les utilisateurs.",
			image: 'images/html-logo.avif'
		},
		css: {
			title: 'CSS',
			text: "Je transforme des structures HTML en interfaces esthétiques, dynamiques et réactives. Grâce à une utilisation experte des techniques modernes comme Flexbox, Grid et des animations CSS, je crée des designs harmonieux et des mises en page fluides, adaptées à toutes les tailles d'écran. Mon approche se concentre également sur l'optimisation des performances et la compatibilité cross-browser, tout en veillant à ce que chaque détail visuel reflète l'identité du projet.",
			image: 'images/css-logo.avif'
		},
		javascript: {
			title: 'JavaScript',
			text: "JavaScript est mon outil de prédilection pour rendre les pages web interactives et dynamiques. Grâce à une connaissance approfondie du langage, je suis capable de créer des interfaces utilisateur fluides, des fonctionnalités interactives et des applications web réactives. De la manipulation du DOM aux requêtes API asynchrones, j'exploite pleinement les fonctionnalités modernes de JavaScript (ES6+), tout en optimisant le code pour la performance et la maintenabilité.",
			image: 'images/javascript-logo.avif'
		},
		react: {
			title: 'React',
			text: "Avec React, je développe des interfaces utilisateur modernes, dynamiques et réactives, en mettant l'accent sur la modularité et la performance. Grâce à ma maîtrise des composants, des hooks et de la gestion d'état (comme Redux), je construis des applications web fluides et maintenables, où chaque interaction est optimisée pour l'expérience utilisateur.",
			image: 'images/react-logo.avif'
		},
		python: {
			title: 'Python',
			text: "Python est au cœur de mon expertise en développement, avec sa syntaxe élégante et sa polyvalence qui me permettent de créer des solutions robustes et efficaces. Que ce soit pour le développement web avec des frameworks comme Django ou Flask, l'automatisation de tâches, ou encore la manipulation de données, je tire parti de la puissance de Python pour résoudre des problèmes complexes avec simplicité.",
			image: 'images/python-logo.avif'
		},
		django: {
			title: 'Django',
			text: "Grâce à Django, j'ai pu créer et déployer un site de jeux multijoueur, me permettant d'exploiter tout le potentiel de ce framework Python robuste. Django m'a offert une structure solide pour la gestion des utilisateurs, l'authentification, et la gestion des données en temps réel, indispensable dans un environnement multijoueur.",
			image: 'images/django-logo.avif'
		},
		nodejs: {
			title: 'Node.js',
			text: "Node.js me permet de créer des applications backend performantes et évolutives en utilisant JavaScript côté serveur. Grâce à son architecture non bloquante et asynchrone, je développe des API robustes, capables de gérer un grand nombre de requêtes simultanées tout en maintenant une haute performance.",
			image: 'images/nodejs-logo.avif'
		},
		mysql: {
			title: 'MySQL',
			text: "Avec une maîtrise approfondie de MySQL, je suis capable de concevoir et de gérer des bases de données relationnelles complexes et optimisées pour la performance. De la modélisation des données à l'écriture de requêtes SQL efficaces, je veille à structurer les données de manière logique et cohérente, en garantissant leur intégrité et leur sécurité.",
			image: 'images/mysql-logo.avif'
		}
	};

	// =========================================================
	// Modale Compétences
	// =========================================================
	const modal = document.getElementById('skill-modal');
	const modalTitleEl = document.getElementById('skill-modal-title');
	const modalTextEl = document.getElementById('skill-modal-text');
	const modalImageEl = document.getElementById('skill-modal-image');
	const closeBtn = modal?.querySelector('.skill-modal__close');
	const bubbles = document.querySelectorAll('.water-bubble');

	let lastFocusedElement = null;

	function openModal(tech, trigger) {
		const data = modalContent[tech];
		if (!data || !modal) return;

		lastFocusedElement = trigger;
		modalTitleEl.textContent = data.title;
		modalTextEl.textContent = data.text;
		modalImageEl.src = data.image;
		modalImageEl.alt = `Logo ${data.title}`;

		modal.hidden = false;
		document.body.style.overflow = 'hidden';

		requestAnimationFrame(() => closeBtn?.focus());
		document.addEventListener('keydown', onModalKeydown);
	}

	function closeModal() {
		if (!modal || modal.hidden) return;
		modal.hidden = true;
		document.body.style.overflow = '';
		document.removeEventListener('keydown', onModalKeydown);
		if (lastFocusedElement?.focus) lastFocusedElement.focus();
		lastFocusedElement = null;
	}

	function onModalKeydown(event) {
		if (event.key === 'Escape') {
			event.preventDefault();
			closeModal();
		}
	}

	bubbles.forEach((bubble) => {
		bubble.addEventListener('click', (event) => {
			openModal(bubble.dataset.tech, event.currentTarget);
		});
	});

	closeBtn?.addEventListener('click', closeModal);
	modal?.addEventListener('click', (event) => {
		if (event.target === modal) closeModal();
	});

	// =========================================================
	// Helper : Promise-based sleep
	// =========================================================
	const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	// =========================================================
	// Mini Quiz (auto-play)
	// =========================================================
	const MINI_QUIZ_ANSWERS = [
		{ id: 1, text: 'Serdaigle', correct: false },
		{ id: 2, text: 'Poufsouffle', correct: false },
		{ id: 3, text: 'Serpentard', correct: false },
		{ id: 4, text: 'Gryffondor', correct: true }
	];

	const miniQuizAnswersEl = document.getElementById('mini-quiz-answers');

	function renderMiniQuiz() {
		if (!miniQuizAnswersEl) return;
		miniQuizAnswersEl.innerHTML = '';
		MINI_QUIZ_ANSWERS.forEach((ans) => {
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'answer-btn';
			btn.disabled = true;
			btn.dataset.id = String(ans.id);
			btn.textContent = ans.text;
			miniQuizAnswersEl.appendChild(btn);
		});
	}

	async function startMiniQuizAutoPlay() {
		if (!miniQuizAnswersEl) return;

		while (true) {
			renderMiniQuiz();
			await sleep(1500);

			const wrongs = [...MINI_QUIZ_ANSWERS.filter((a) => !a.correct)].sort(() => Math.random() - 0.5);
			const correct = MINI_QUIZ_ANSWERS.find((a) => a.correct);
			const rand = Math.random();
			let wrongCount = 0;
			if (rand < 0.3) wrongCount = 0;
			else if (rand < 0.7) wrongCount = 1;
			else wrongCount = Math.min(2 + Math.floor(Math.random() * 2), wrongs.length);

			for (let i = 0; i < wrongCount; i++) {
				const w = wrongs[i];
				const btn = miniQuizAnswersEl.querySelector(`[data-id="${w.id}"]`);
				if (btn) {
					btn.classList.add('answer-btn--incorrect');
					await sleep(500);
					btn.classList.remove('answer-btn--incorrect');
					btn.classList.add('answer-btn--disabled');
				}
				await sleep(1500);
			}

			const correctBtn = miniQuizAnswersEl.querySelector(`[data-id="${correct.id}"]`);
			if (correctBtn) correctBtn.classList.add('answer-btn--correct');
			await sleep(4000);
		}
	}

	startMiniQuizAutoPlay();

	// =========================================================
	// Mini Revelio (Wordle auto-play)
	// =========================================================
	const REVELIO_SOLUTION = 'POUDLARD';
	const REVELIO_FILLERS = ['GRIMOIRE', 'PATRONUS', 'DRAGONNE', 'SORCIERE', 'MALEFICE'];
	const REVELIO_MAX_ATTEMPTS = 7;
	const REVELIO_LENGTH = REVELIO_SOLUTION.length;

	const revelioBoardEl = document.getElementById('mini-revelio-board');

	function buildRevelioBoard() {
		if (!revelioBoardEl) return;
		revelioBoardEl.innerHTML = '';
		for (let r = 0; r < REVELIO_MAX_ATTEMPTS; r++) {
			const row = document.createElement('div');
			row.className = 'revelio-row';
			row.dataset.row = String(r);
			for (let c = 0; c < REVELIO_LENGTH; c++) {
				const tile = document.createElement('div');
				tile.className = 'revelio-tile';
				tile.dataset.col = String(c);
				row.appendChild(tile);
			}
			revelioBoardEl.appendChild(row);
		}
	}

	function evaluateAttempt(solution, attempt) {
		const length = solution.length;
		const result = Array.from({ length }, () => 'absent');
		const used = Array(length).fill(false);

		for (let i = 0; i < length; i++) {
			if (attempt[i] === solution[i]) {
				result[i] = 'correct';
				used[i] = true;
			}
		}
		for (let i = 0; i < length; i++) {
			if (result[i] === 'correct') continue;
			const idx = solution.split('').findIndex((ch, j) => !used[j] && ch === attempt[i]);
			if (idx !== -1) {
				result[i] = 'present';
				used[idx] = true;
			}
		}
		return result;
	}

	async function startMiniRevelioAutoPlay() {
		if (!revelioBoardEl) return;

		while (true) {
			buildRevelioBoard();
			await sleep(1500);

			const correctHints = {};
			const fillers = REVELIO_FILLERS.filter((w) => w !== REVELIO_SOLUTION && w.length === REVELIO_LENGTH);
			const sequence = [];
			for (let i = 0; i < REVELIO_MAX_ATTEMPTS - 1; i++) {
				sequence.push(fillers[i % fillers.length]);
			}
			sequence.push(REVELIO_SOLUTION);

			let won = false;
			for (let rowIdx = 0; rowIdx < sequence.length && !won; rowIdx++) {
				const word = sequence[rowIdx];
				const rowEl = revelioBoardEl.querySelector(`[data-row="${rowIdx}"]`);
				if (!rowEl) break;
				const tiles = rowEl.querySelectorAll('.revelio-tile');

				// Affiche les hints des lettres correctes accumulées
				for (let i = 0; i < REVELIO_LENGTH; i++) {
					if (correctHints[i]) {
						tiles[i].textContent = correctHints[i];
						tiles[i].classList.add('hint');
					}
				}

				// Tape les lettres une par une
				for (let i = 0; i < REVELIO_LENGTH; i++) {
					tiles.forEach((t) => t.classList.remove('tile-cursor'));
					if (!correctHints[i]) {
						tiles[i].textContent = word[i];
						tiles[i].classList.remove('hint');
					}
					if (i + 1 < REVELIO_LENGTH) tiles[i + 1]?.classList.add('tile-cursor');
					await sleep(150);
				}
				tiles.forEach((t) => t.classList.remove('tile-cursor'));

				await sleep(500);

				// Évaluation + colorisation
				const result = evaluateAttempt(REVELIO_SOLUTION, word);
				for (let i = 0; i < REVELIO_LENGTH; i++) {
					tiles[i].classList.remove('hint');
					tiles[i].classList.add(result[i]);
					if (result[i] === 'correct') correctHints[i] = word[i];
				}

				if (result.every((r) => r === 'correct')) won = true;
				else await sleep(2000);
			}

			await sleep(4000);
		}
	}

	startMiniRevelioAutoPlay();

	// =========================================================
	// Mini Quiz Texte (auto-play)
	// =========================================================
	const QUIZTEXT_SOLUTIONS = ['caput draconis'];
	const QUIZTEXT_POSSIBLE = [
		'Harry Potter',
		'Hermione Granger',
		'Ron Weasley',
		'Dumbledore',
		'Voldemort',
		'Hogwarts',
		'Caput Draconis'
	];

	const quizTextInput = document.getElementById('mini-quiztext-input');
	const quizTextFeedback = document.getElementById('mini-quiztext-feedback');

	async function typeText(text) {
		quizTextInput.value = '';
		for (let i = 0; i < text.length; i++) {
			quizTextInput.value += text[i];
			await sleep(100);
		}
	}

	async function startMiniQuizTextAutoPlay() {
		if (!quizTextInput) return;

		while (true) {
			quizTextInput.value = '';
			quizTextInput.classList.remove('shake');
			if (quizTextFeedback) quizTextFeedback.hidden = true;

			await sleep(1500);

			const guess = QUIZTEXT_POSSIBLE[Math.floor(Math.random() * QUIZTEXT_POSSIBLE.length)];
			await typeText(guess);
			await sleep(800);

			const isCorrect = QUIZTEXT_SOLUTIONS.includes(guess.toLowerCase());
			if (isCorrect) {
				if (quizTextFeedback) quizTextFeedback.hidden = false;
				await sleep(4000);
			} else {
				quizTextInput.classList.add('shake');
				await sleep(500);
				quizTextInput.classList.remove('shake');
				await sleep(2000);
			}
		}
	}

	startMiniQuizTextAutoPlay();

	// =========================================================
	// Calendrier mensuel statique
	// =========================================================
	const MONTH_NAMES = [
		'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
		'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
	];
	const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

	const today = new Date();
	let currentYear = today.getFullYear();
	let currentMonth = today.getMonth(); // 0-11
	let selectedDate = null;

	const calendarTitle = document.getElementById('calendar-title');
	const calendarGrid = document.getElementById('calendar-grid');
	const prevBtn = document.getElementById('prev-month');
	const nextBtn = document.getElementById('next-month');

	/**
	 * Génère un statut pseudo-aléatoire mais stable pour chaque jour.
	 * Bug visuel reproductible sans appel réseau.
	 */
	function getDayStatus(year, month, day) {
		const date = new Date(year, month, day);
		const dayOfWeek = date.getDay();
		// Dimanche et samedi = fermé
		if (dayOfWeek === 0 || dayOfWeek === 6) return 'red';
		// Jours passés = fermé
		const todayMidnight = new Date();
		todayMidnight.setHours(0, 0, 0, 0);
		if (date < todayMidnight) return 'red';
		// Pseudo-aléatoire stable
		const seed = (year * 372 + month * 31 + day) % 10;
		if (seed < 6) return 'green';
		if (seed < 9) return 'orange';
		return 'red';
	}

	function renderCalendar() {
		if (!calendarGrid || !calendarTitle) return;
		calendarTitle.textContent = `${MONTH_NAMES[currentMonth]} ${currentYear}`;
		calendarGrid.innerHTML = '';

		// En-têtes jours de la semaine
		WEEKDAYS.forEach((day) => {
			const cell = document.createElement('div');
			cell.className = 'weekday-header';
			cell.textContent = day;
			calendarGrid.appendChild(cell);
		});

		const firstDay = new Date(currentYear, currentMonth, 1).getDay();
		const emptyDays = firstDay === 0 ? 6 : firstDay - 1;
		const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

		for (let i = 0; i < emptyDays; i++) {
			const empty = document.createElement('div');
			empty.className = 'calendar-day empty';
			calendarGrid.appendChild(empty);
		}

		for (let day = 1; day <= daysInMonth; day++) {
			const status = getDayStatus(currentYear, currentMonth, day);
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = `calendar-day ${status}`;
			btn.textContent = String(day);
			btn.disabled = status === 'red';
			btn.setAttribute(
				'aria-label',
				`${day} ${MONTH_NAMES[currentMonth]} ${currentYear} — ${
					status === 'red' ? 'complet' : status === 'orange' ? 'peu de créneaux' : 'beaucoup de créneaux'
				}`
			);

			const isoDate = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
			if (selectedDate === isoDate) btn.classList.add('selected');

			if (status !== 'red') {
				btn.addEventListener('click', () => selectDate(isoDate, btn));
			}

			calendarGrid.appendChild(btn);
		}
	}

	function selectDate(isoDate, btnEl) {
		selectedDate = isoDate;
		calendarGrid.querySelectorAll('.calendar-day.selected').forEach((el) => el.classList.remove('selected'));
		btnEl.classList.add('selected');
		renderTimeSlots(isoDate);
	}

	prevBtn?.addEventListener('click', () => {
		currentMonth--;
		if (currentMonth < 0) {
			currentMonth = 11;
			currentYear--;
		}
		renderCalendar();
	});

	nextBtn?.addEventListener('click', () => {
		currentMonth++;
		if (currentMonth > 11) {
			currentMonth = 0;
			currentYear++;
		}
		renderCalendar();
	});

	renderCalendar();

	// =========================================================
	// Créneaux horaires
	// =========================================================
	const TIME_SLOTS = [
		{ start: '09:00', end: '10:00' },
		{ start: '10:00', end: '11:00' },
		{ start: '11:00', end: '12:00' },
		{ start: '14:00', end: '15:00' },
		{ start: '15:00', end: '16:00' },
		{ start: '16:00', end: '17:00' },
		{ start: '17:00', end: '18:00' }
	];

	const placeholderEl = document.getElementById('timeslots-placeholder');
	const slotsContainerEl = document.getElementById('timeslots-container');
	const slotsDateEl = document.getElementById('timeslots-date');
	const slotsGridEl = document.getElementById('slots-grid');
	const bookingFormEl = document.getElementById('booking-form');

	let selectedSlot = null;

	function formatDateFr(isoDate) {
		const [y, m, d] = isoDate.split('-').map(Number);
		const date = new Date(y, m - 1, d);
		return date.toLocaleDateString('fr-FR', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}

	function renderTimeSlots(isoDate) {
		if (!slotsContainerEl || !slotsGridEl) return;

		placeholderEl.hidden = true;
		slotsContainerEl.hidden = false;
		slotsDateEl.textContent = formatDateFr(isoDate);
		slotsGridEl.innerHTML = '';
		bookingFormEl.hidden = true;
		selectedSlot = null;

		// Disponibilité pseudo-aléatoire stable
		TIME_SLOTS.forEach((slot, index) => {
			const seed = (parseInt(isoDate.replace(/-/g, ''), 10) + index) % 7;
			const isAvailable = seed > 2;

			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = `time-slot ${isAvailable ? 'available' : 'taken'}`;
			btn.textContent = `${slot.start} - ${slot.end}`;
			btn.disabled = !isAvailable;

			if (isAvailable) {
				btn.addEventListener('click', () => {
					slotsGridEl.querySelectorAll('.time-slot.selected').forEach((el) => el.classList.remove('selected'));
					btn.classList.add('selected');
					selectedSlot = slot.start;
					bookingFormEl.hidden = false;
				});
			}

			slotsGridEl.appendChild(btn);
		});
	}

	// =========================================================
	// Formulaire de réservation
	// =========================================================
	bookingFormEl?.addEventListener('submit', (event) => {
		event.preventDefault();
		const formData = new FormData(bookingFormEl);
		const firstName = (formData.get('firstName') || '').toString().trim();
		const lastName = (formData.get('lastName') || '').toString().trim();
		const email = (formData.get('email') || '').toString().trim();

		if (!firstName || !lastName || !email) {
			showToast('Veuillez remplir tous les champs obligatoires.', { type: 'error' });
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			showToast('Adresse email invalide.', { type: 'error' });
			return;
		}

		// Simulation : à brancher sur une vraie API si nécessaire
		showToast(`Rendez-vous confirmé pour ${firstName} le ${formatDateFr(selectedDate)} à ${selectedSlot}.`);
		bookingFormEl.reset();
		bookingFormEl.hidden = true;
	});

	// =========================================================
	// Toast non-bloquant
	// =========================================================
	const toast = document.getElementById('toast');
	let toastTimer = null;

	function showToast(message, { type = 'success', duration = 4000 } = {}) {
		if (!toast) return;
		toast.textContent = message;
		toast.classList.toggle('toast--error', type === 'error');
		toast.hidden = false;
		void toast.offsetWidth;
		toast.classList.add('is-visible');

		clearTimeout(toastTimer);
		toastTimer = setTimeout(() => {
			toast.classList.remove('is-visible');
			setTimeout(() => { toast.hidden = true; }, 350);
		}, duration);
	}
})();
