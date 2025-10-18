/* Modal */
document.querySelectorAll('[data-open]').forEach((btn) => {
	btn.addEventListener('click', () => {
		const id = btn.getAttribute('data-open');
		const modal = document.getElementById(id);
		if (modal) {
			modal.classList.add('open');
			modal.setAttribute('aria-hidden', 'false');
		} else {
			console.warn('Modal not found:', id);
		}
	});
});

document.querySelectorAll('[data-close]').forEach((btn) => {
	btn.addEventListener('click', () => {
		const modal = btn.closest('.modal');
		if (modal) modal.classList.remove('open');
	});
});

document.querySelectorAll('.modal').forEach((m) => {
	m.addEventListener('click', (e) => {
		if (e.target === m) m.classList.remove('open');
	});
});

function lightboxOpen(img) {
	if (!img) return console.warn('lightboxOpen: no image provided');
	const lb = document.getElementById('lightbox');
	if (!lb) {
		console.warn('Lightbox element not found');
		return;
	}
	const targetImg = lb.querySelector('img');
	targetImg.src = img.dataset.srclarge || img.src;
	lb.classList.add('open');
	lb.setAttribute('aria-hidden', 'false');
}
window.lightboxOpen = lightboxOpen;

const lbEl = document.getElementById('lightbox');
if (lbEl) {
	lbEl.addEventListener('click', function (e) {
		if (e.target === this) this.classList.remove('open');
	});
}

document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('[data-open="modal-aurora"]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const modal = document.getElementById('modal-aurora');
			if (!modal) return console.warn('Modal #modal-aurora not found');

			const pkg = btn.closest('.package') || btn.closest('article') || null;

			const imgEl =
				pkg?.querySelector('img') || document.querySelector('.package img');
			const titleEl =
				pkg?.querySelector('.pkg-title') ||
				document.querySelector('.pkg-title');
			const metaEl =
				pkg?.querySelector('.meta') || pkg?.querySelector('.chips') || null;
			const priceEl = pkg?.querySelector('.price') || null;

			const dataTitle = btn.dataset.title;
			const dataImage = btn.dataset.image;
			const dataItinerary = btn.dataset.itinerary;
			const dataIncludes = btn.dataset.includes;

			const modalTitleEl = modal.querySelector('#modal-aurora-title');
			const modalImgEl = modal.querySelector('.modal-body img');
			const modalH4 = modal.querySelector('.modal-content h4');
			const modalP1 = modal.querySelector('.modal-content p:nth-of-type(1)');
			const modalP2 = modal.querySelector('.modal-content p:nth-of-type(2)');

			if (modalImgEl) {
				modalImgEl.src =
					dataImage ||
					imgEl?.dataset?.srclarge ||
					imgEl?.src ||
					'./pictures/packages/package-1.jpg';
				modalImgEl.alt =
					dataTitle ||
					titleEl?.textContent?.trim() ||
					modalImgEl.alt ||
					'Package image';
			}

			if (modalTitleEl) {
				const titleText =
					dataTitle || titleEl?.textContent?.trim() || 'Aurora Itinerary';
				modalTitleEl.textContent = `${titleText} — Itinerary`;
			}

			if (modalH4) {
				const metaText = metaEl ? metaEl.textContent.trim() : '';
				const priceText = priceEl ? priceEl.textContent.trim() : '';
				modalH4.textContent =
					[metaText, priceText].filter(Boolean).join(' • ') ||
					'Itinerary Overview';
			}

			if (modalP2) {
				modalP2.textContent =
					dataIncludes ||
					`Includes: ${
						priceEl
							? 'Local guide, hotel, transfers'
							: 'Local guide, hotel, transfers, photography assistance.'
					}`;
			}

			modal.classList.add('open');
			modal.setAttribute('aria-hidden', 'false');
		});
	});
});
