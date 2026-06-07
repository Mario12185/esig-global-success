function showSection(sectionId, btnElement) {
    // 1. Masquer TOUTES les sections (degrés + spécialités)
    const degreeSections = document.querySelectorAll('.degree-section');
    degreeSections.forEach(section => section.classList.remove('active'));
    
    const specSections = document.querySelectorAll('.specialty-section');
    specSections.forEach(section => section.classList.remove('active'));

    // 2. Désactiver visuellement TOUS les boutons (degrés + spécialités)
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    const specButtons = document.querySelectorAll('.spec-btn:not(.disabled)');
    specButtons.forEach(btn => btn.classList.remove('active'));

    // 3. Afficher la section demandée
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // 4. Activer visuellement le bouton cliqué
    if (btnElement) {
        btnElement.classList.add('active');
    }

    // 5. Scroll doux vers le haut de la page pour voir le contenu
    window.scrollTo({ top: 0, behavior: 'smooth' });
}