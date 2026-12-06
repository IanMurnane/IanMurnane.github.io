document.addEventListener("DOMContentLoaded", function() {
    const textFitObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
            const h3 = entry.target;
            h3.style.fontSize = '1.15rem';
            let fontSize = parseFloat(window.getComputedStyle(h3).fontSize);
            while (h3.scrollHeight > h3.clientHeight && fontSize > 10) {
                fontSize -= 0.5;
                h3.style.fontSize = fontSize + 'px';
            }
        }
    });

    fetch('apps.json?v=20261206')
        .then(response => response.json())
        .then(data => {
            const appsContainer = document.getElementById('apps-container');

            data.apps.forEach(app => {
                const appCard = document.createElement('div');
                appCard.classList.add('app-card');
                if (app.disabled) {
                    appCard.classList.add('disabled');
                }

                const logoPath = `pics/logos/${app.filename}.png`;
                const screenshotPath = `pics/screenshots/${app.filename}.jpeg`;
                const privacyPolicyPath = `policies/privacy/${app.filename}.html`;
                const tosPath = `policies/tos/${app.filename}.html`;

                // Only render links that have a target URL
                const playLink = app.googlePlay
                    ? `<a href="${app.googlePlay}" target="_blank" class="icon-link play-active" title="Google Play Store"><i class="fab fa-google-play"></i></a>`
                    : '';

                const iosLink = app.appleStore
                    ? `<a href="${app.appleStore}" target="_blank" class="icon-link ios-active" title="Apple App Store"><i class="fab fa-apple"></i></a>`
                    : '';

                const pubDevLink = app.pubDev
                    ? `<a href="${app.pubDev}" target="_blank" class="icon-link pubdev-active" title="pub.dev Package"><i class="fas fa-cube"></i></a>`
                    : '';

                const itchLink = app.itchIo
                    ? `<a href="${app.itchIo}" target="_blank" class="icon-link itch-active" title="itch.io (Windows / macOS / Linux)"><i class="fab fa-itch-io"></i></a>`
                    : '';

                const webPlayLink = app.webPlay
                    ? `<a href="${app.webPlay}" target="_blank" class="icon-link webplay-active" title="Play Web Demo"><i class="fas fa-gamepad"></i></a>`
                    : '';

                const showPolicies = app.hasPolicies !== false;
                const privacyLink = showPolicies
                    ? `<a href="${privacyPolicyPath}" target="_blank" class="icon-link doc-link" title="Privacy Policy"><i class="fas fa-shield-alt"></i></a>`
                    : '';
                const tosLink = showPolicies
                    ? `<a href="${tosPath}" target="_blank" class="icon-link doc-link" title="Terms of Service"><i class="fas fa-file-alt"></i></a>`
                    : '';

                const discordLink = app.discordLink
                    ? `<a href="${app.discordLink}" target="_blank" class="icon-link discord-active" title="Discord Community"><i class="fab fa-discord"></i></a>`
                    : '';

                appCard.innerHTML = `
                    <img src="${screenshotPath}" alt="${app.title} Screenshot" class="screenshot">
                    <div class="app-info">
                        <div class="logo-title">
                            <img src="${logoPath}" alt="${app.title} Logo" class="logo">
                            <h3 class="dynamic-title">${app.title}</h3>
                        </div>
                        
                        <p class="description">${app.description}</p>
                        
                        <div class="icon-dock">
                            <div class="dock-left">
                                ${playLink}
                                ${iosLink}
                                ${pubDevLink}
                                ${itchLink}
                                ${webPlayLink}
                            </div>
                            <div class="dock-right">
                                ${privacyLink}
                                ${tosLink}
                                ${discordLink}
                            </div>
                        </div>
                    </div>
                `;

                appsContainer.appendChild(appCard);
                const titleElement = appCard.querySelector('.dynamic-title');
                textFitObserver.observe(titleElement);
            });
        })
        .catch(error => console.error('Error loading app data:', error));
});
