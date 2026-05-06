document.addEventListener("DOMContentLoaded", () => {
    // 1. Puxa os dados que salvamos na página anterior
    const data = localStorage.getItem('stalkea_target');
    
    if (!data) {
        // Se alguém tentar acessar a página direto sem pesquisar, volta pro início
        window.location.href = '../';
        return;
    }

    const profile = JSON.parse(data);

    // 2. Injeta os dados na tela (IDs baseados no seu print)
    // Se os IDs no seu HTML forem diferentes, ajuste-os aqui:
    if (profile.username) {
        document.querySelector('h2 + p span')?.textContent = `@${profile.username}`; 
        // ou use um ID específico se você tiver adicionado no HTML
    }
    
    // Foto de Perfil
    const profileImg = document.querySelector('img[src*="avatar"]'); 
    if (profileImg && profile.profile_pic_url) {
        profileImg.src = profile.profile_pic_url;
    }

    // Nome (Onde aparece "Bruno")
    const nameHeading = document.querySelector('h2.text-white'); 
    if (nameHeading) {
        nameHeading.textContent = profile.full_name || profile.username;
    }

    // Os 3 Números (Posts, Seguidores, Seguindo)
    const stats = document.querySelectorAll('.text-white.font-bold.text-xl'); 
    if (stats.length >= 3) {
        stats[0].textContent = profile.posts || '0';
        stats[1].textContent = profile.followers || '0';
        stats[2].textContent = profile.following || '0';
    }
});

// Função para o botão "Confirmar" levar ao Checkout
function confirmarPerfil() {
    // Aqui você coloca o seu link de checkout (Kiwify, Perfect Pay, etc)
    window.location.href = 'https://SUA_URL_DE_CHECKOUT_AQUI';
}