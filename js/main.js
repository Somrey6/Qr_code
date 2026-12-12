import { makeQr } from './qr-generator.js';

import {
    loadImage,
    renderPoster,
    downloadCanvas
} from './canvas.js';


// =========================
// RÉCUPÉRATION DES ÉLÉMENTS
// =========================

const $ = id => document.getElementById(id);

const canvas = $('poster');
const status = $('status');
const button = $('generate');
const download = $('download');
const urlField = $('url');
const size = $('size');


// =========================
// CONFIGURATION
// =========================

const posterPath = '/public/images/affiche-rose.jpg';

const publicUrl =
    location.protocol === 'https:' ||
    location.hostname === 'localhost'
        ? new URL('/invitation.html', location.href).href
        : '';

urlField.value = publicUrl;


// =========================
// GESTION DE LA TAILLE
// =========================

size.addEventListener('input', () => {

    $('sizeValue').value = `${size.value} %`;

});


// =========================
// AFFICHAGE DES MESSAGES
// =========================

function setStatus(message, error = false) {

    status.textContent = message;

    status.classList.toggle('error', error);

}


// =========================
// INITIALISATION DE L'AFFICHE
// =========================

let poster;

async function init() {

    try {

        poster = await loadImage(posterPath);

        canvas.width = poster.naturalWidth;
        canvas.height = poster.naturalHeight;

        canvas.getContext('2d').drawImage(
            poster,
            0,
            0
        );

        setStatus('Affiche chargée. Génère ton QR code.');

    } catch (err) {

        setStatus(err.message, true);

    }

}


// =========================
// GÉNÉRATION DU QR CODE
// =========================

button.addEventListener('click', async () => {

    let link;

    // Vérification du lien
    try {

        link = new URL(urlField.value.trim());

        if (!['http:', 'https:'].includes(link.protocol)) {
            throw Error();
        }

    } catch {

        setStatus(
            'Entre une adresse http:// ou https:// valide.',
            true
        );

        return;
    }


    // Vérification du chargement de l'affiche
    if (!poster) {

        setStatus(
            'L’affiche n’est pas chargée.',
            true
        );

        return;
    }


    // Désactivation temporaire des boutons
    button.disabled = true;
    download.disabled = true;

    setStatus('Génération en cours…');


    try {

        // Génération du QR code
        const qr = await makeQr(link.href);

        // Superposition du QR code sur l'affiche
        renderPoster(canvas, poster, qr, {

            size: Number(size.value),

            position: $('position').value,

            caption: $('caption').checked

        });

        // Activation du téléchargement
        download.disabled = false;

        setStatus(
            'Affiche prête ! Télécharge le PNG puis teste le scan.'
        );

    } catch (err) {

        setStatus(err.message, true);

    } finally {

        // Réactivation du bouton
        button.disabled = false;

    }

});


// =========================
// TÉLÉCHARGEMENT DE L'AFFICHE
// =========================

download.addEventListener('click', () => {

    downloadCanvas(canvas);

});


// =========================
// DÉMARRAGE DE L'APPLICATION
// =========================

init();