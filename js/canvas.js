export function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.onload = () => resolve(image);

        image.onerror = () => reject(
            new Error('Impossible de charger l’affiche.')
        );

        image.src = src;
    });
}


export function renderPoster(canvas, poster, qr, { size, position, caption }) {

    const ctx = canvas.getContext('2d');

    canvas.width = poster.naturalWidth;
    canvas.height = poster.naturalHeight;

    const w = canvas.width;
    const h = canvas.height;

    // Dessiner l'image originale
    ctx.drawImage(poster, 0, 0, w, h);

    // Calculer les dimensions du QR code
    const side = Math.round(w * size / 100);
    const pad = Math.round(w * 0.025);
    const border = Math.round(w * 0.012);

    const labelHeight = caption
        ? Math.round(side * 0.23)
        : 0;

    // Dimensions du cadre
    const cardW = side + border * 2;
    const cardH = side + border * 2 + labelHeight;

    // Position horizontale
    const x = position.endsWith('right')
        ? w - pad - cardW
        : pad;

    // Position verticale
    const y = position.startsWith('bottom')
        ? h - pad - cardH
        : pad;

    // Dessiner le fond blanc du QR code
    ctx.fillStyle = '#fff';
    ctx.fillRect(x, y, cardW, cardH);

    // Dessiner le QR code
    ctx.drawImage(
        qr,
        x + border,
        y + border,
        side,
        side
    );

    // Ajouter le texte sous le QR code
    if (caption) {

        ctx.fillStyle = '#111';

        ctx.font = `800 ${Math.round(side * 0.12)}px Arial,sans-serif`;

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillText(
            'SCANNE-MOI',
            x + cardW / 2,
            y + border + side + labelHeight / 2
        );
    }

    return canvas;
}


export function downloadCanvas(canvas) {

    canvas.toBlob(blob => {

        if (!blob) return;

        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');

        a.href = url;
        a.download = 'affiche-party-avec-qr.png';

        a.click();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

    }, 'image/png');
}