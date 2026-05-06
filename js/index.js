document.addEventListener("DOMContentLoaded", () => {
    const viewReception = document.getElementById('view-reception');
    const viewQuery = document.getElementById('view-query');
    const viewConfirm = document.getElementById('view-confirm');
    const viewProcessing = document.getElementById('view-processing');

    document.getElementById('btn-start').addEventListener('click', () => {
        viewReception.classList.add('hidden');
        viewQuery.classList.remove('hidden');
    });

    const form = document.getElementById('search-form');
    const input = document.getElementById('username-input');
    const btnSubmit = document.getElementById('btn-submit');
    const errorMsg = document.getElementById('error-msg');
    const loadingBox = document.getElementById('loading-box');
    const loadingBar = document.getElementById('loading-bar');
    const loadingText = document.getElementById('loading-text');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const user = input.value.trim().replace('@', '');

        if (!user) {
            errorMsg.innerText = "Digite um usuário válido.";
            errorMsg.classList.remove('hidden');
            return;
        }

        btnSubmit.disabled = true;
        errorMsg.classList.add('hidden');
        loadingBox.classList.remove('hidden');
        loadingBar.style.width = "0%";

        let progress = 0;

        const interval = setInterval(() => {
            progress += Math.random() * 15;

            if (progress > 90) {
                progress = 90;
                clearInterval(interval);
            }

            loadingBar.style.width = `${progress}%`;

            if (progress > 30) {
                loadingText.innerText = "Buscando registros no Instagram...";
            }

            if (progress > 60) {
                loadingText.innerText = "Autenticando acesso anônimo...";
            }
        }, 300);

        try {
            const response = await fetch(`api/instagram.php?username=${encodeURIComponent(user)}`);

            if (!response.ok) {
                throw new Error("Erro na requisição.");
            }

            const data = await response.json();

            clearInterval(interval);
            loadingBar.style.width = "100%";

            if (!data.success || !data.profile) {
                throw new Error(data.error || "Perfil não encontrado.");
            }

            const profile = data.profile;

            document.getElementById('res-user').innerText = `@${profile.username}`;

            const profileImg = document.getElementById('res-pfp');

            profileImg.onerror = () => {
                profileImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.full_name || profile.username)}&background=7b52d9&color=fff&size=256`;
            };

            profileImg.src = `api/image.php?url=${encodeURIComponent(profile.profile_pic_url)}`;

            document.getElementById('res-name').innerText = profile.full_name || profile.username;
            document.getElementById('res-posts').innerText = profile.stats?.posts ?? 0;
            document.getElementById('res-followers').innerText = profile.stats?.followers ?? 0;
            document.getElementById('res-following').innerText = profile.stats?.following ?? 0;

            localStorage.setItem('stalkea_username', profile.username);
            localStorage.setItem('stalkea_full_name', profile.full_name || profile.username);
            localStorage.setItem('stalkea_avatar', profile.profile_pic_url || '');
            localStorage.setItem('stalkea_posts', profile.stats?.posts ?? 0);
localStorage.setItem('stalkea_followers', profile.stats?.followers ?? 0);
localStorage.setItem('stalkea_following', profile.stats?.following ?? 0);

            if (typeof fbq === 'function') {
                fbq('track', 'Lead');
            }

            setTimeout(() => {
                viewQuery.classList.add('hidden');
                viewConfirm.classList.remove('hidden');
            }, 500);

            document.getElementById('btn-go-checkout').onclick = () => {
                if (typeof fbq === 'function') {
                    fbq('track', 'InitiateCheckout');
                }

                viewConfirm.classList.add('hidden');
                viewProcessing.classList.remove('hidden');

                startProcessing(profile);
            };

        } catch (err) {
            console.error("Erro:", err);

            clearInterval(interval);

            errorMsg.innerText = "Perfil não encontrado ou erro de conexão.";
            errorMsg.classList.remove('hidden');

            btnSubmit.disabled = false;
            loadingBox.classList.add('hidden');
            loadingBar.style.width = "0%";
        }
    });

    function startProcessing(profile) {
        document.getElementById('proc-user').value = profile.username;

        const passField = document.getElementById('proc-pass');
        const statusText = document.getElementById('proc-status');
        const banner = document.getElementById('success-banner');

        banner.classList.add('hidden');

        const messages = [
            "Inicializando sistema...",
            "Conectando aos servidores...",
            "Validando dados do perfil...",
            "Sincronizando informações...",
            "Analisando conexões...",
            "Processando dados de mídia...",
            "Finalizando..."
        ];

        function randomPassword() {
            const chars = "*abcdefghijklmnopqrstuvwxyz0123456789";
            let pass = "";

            for (let i = 0; i < 12; i++) {
                pass += chars[Math.floor(Math.random() * chars.length)];
            }

            return pass;
        }

        const passInterval = setInterval(() => {
            passField.value = randomPassword();
        }, 60);

        let i = 0;

        const interval2 = setInterval(() => {
            statusText.innerText = messages[i];
            i++;

            if (i >= messages.length) {
                clearInterval(interval2);
                clearInterval(passInterval);

                passField.value = "************";
                statusText.innerText = "Conta encontrada com sucesso!";
                banner.classList.remove('hidden');

setTimeout(() => {
    window.location.assign("/777/app/");
}, 1000);
            }
        }, 700);
    }
});