export function makeQr(url) {

    return new Promise((resolve, reject) => {

        // Vérifier si la bibliothèque QRCode est disponible
        if (!window.QRCode) {

            reject(
                new Error(
                    'Bibliothèque QR indisponible. Vérifie ta connexion Internet.'
                )
            );

            return;
        }

        // Créer un conteneur temporaire
        const holder = document.createElement('div');

        holder.style.position = 'absolute';
        holder.style.left = '-99999px';

        document.body.appendChild(holder);

        try {

            // Générer le QR code
            new window.QRCode(holder, {

                text: url,

                width: 900,
                height: 900,

                colorDark: '#111111',
                colorLight: '#ffffff',

                correctLevel: window.QRCode.CorrectLevel.H

            });

            // Attendre la génération du QR code
            setTimeout(() => {

                const canvas = holder.querySelector('canvas');
                const img = holder.querySelector('img');

                if (canvas) {

                    const result = new Image();

                    result.onload = () => {

                        holder.remove();

                        resolve(result);

                    };

                    result.onerror = () => {

                        holder.remove();

                        reject(
                            new Error('Impossible de lire le QR code.')
                        );

                    };

                    result.src = canvas.toDataURL('image/png');

                } else if (img) {

                    const result = new Image();

                    result.onload = () => {

                        holder.remove();

                        resolve(result);

                    };

                    result.onerror = () => {

                        holder.remove();

                        reject(
                            new Error('Impossible de lire le QR code.')
                        );

                    };

                    result.src = img.src;

                } else {

                    holder.remove();

                    reject(
                        new Error(
                            'Le QR code n’a pas pu être généré.'
                        )
                    );

                }

            }, 100);

        } catch (err) {

            holder.remove();

            reject(err);

        }

    });

}