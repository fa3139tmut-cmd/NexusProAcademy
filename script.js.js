const apexVids = [
    { id: '87YUROmUqwU', title: 'Aim Mastery' }, { id: 'O-L27P1yq3U', title: 'Superglide' },
    { id: 'O_uR8zT9WbY', title: 'Tap Strafe' }, { id: 'zS9X7G2O7f0', title: 'High Ground' },
    { id: 'V6XNAnv_Q5g', title: 'Rotations' }, { id: 'Xq-lGg9j4m0', title: 'Recoil' },
    { id: 'uwl-QV76xS4', title: 'Resets' }, { id: 'W-U9j-8yQ0E', title: 'Armor Swap' },
    { id: 'fW_0uE6fR2M', title: '1v3 Skills' }, { id: 'WJitA2I83xU', title: 'Meta Info' }
];

const wzVids = [
    { id: 'WZpWWUHLWh4', title: 'Omni-Move' }, { id: 'Y0G_qZqN99o', title: 'Slide Cancel' },
    { id: 'wb7n7o1rYuk', title: 'Pinwheel' }, { id: 'fDbeo_wN7k0', title: 'Sniping' },
    { id: '6iJ-3w7v8Y8', title: 'Zone Pred' }, { id: 'P_PqRjZl2m0', title: 'CQC Tactics' },
    { id: 'M0p0X7K8eC8', title: 'Meta Loadouts' }, { id: 'zHkF9e8B-0o', title: 'Economy' },
    { id: 'Q0e6X6M2eXo', title: 'Team Comms' }, { id: 'K8NlS78lUu4', title: 'Final Circle' }
];

function renderVideos(data, containerId) {
    const container = document.getElementById(containerId);
    data.forEach(v => {
        container.innerHTML += `
            <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank">
                <div class="v-card">
                    <div class="v-thumb">
                        <img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg">
                    </div>
                    <div class="v-title">${v.title}</div>
                </div>
            </a>`;
    });
}

renderVideos(apexVids, 'apex-videos');
renderVideos(wzVids, 'warzone-videos');

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn, .game-content').forEach(el => el.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.getAttribute('data-game')).classList.add('active');
    });
});

// Strategy tabs
document.querySelectorAll('.strat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const card = tab.closest('.strategy-card');
        card.querySelectorAll('.strat-tab, .strat-content').forEach(el => el.classList.remove('active'));
        tab.classList.add('active');
        card.querySelector(`.strat-content[data-strat="${tab.getAttribute('data-strat')}"]`).classList.add('active');
    });
});

// Sub-tabs for Apex section
document.querySelectorAll('.sub-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const container = tab.closest('.game-content');
        container.querySelectorAll('.sub-tab, .sub-content').forEach(el => el.classList.remove('active'));
        tab.classList.add('active');
        container.querySelector(`.sub-content[data-sub="${tab.getAttribute('data-sub')}"]`).classList.add('active');
    });
});

// Chatbot functionality
const chatbotResponses = {
    "apex": "Apex Legends es un battle royale con leyendas únicas. ¿Qué quieres saber sobre estrategias, armas o personajes?",
    "warzone": "Warzone es el battle royale de Call of Duty. ¿Preguntas sobre modos como Plunder o Resurgence?",
    "estrategia": "Tenemos estrategias detalladas para cada modo. ¿Cuál te interesa: Solo, Duo, Squad?",
    "arma": "Consulta la sección de armas para estadísticas detalladas. ¿Qué arma buscas?",
    "personaje": "Cada personaje tiene habilidades únicas. ¿Cuál quieres conocer?",
    "loba": "Loba es ideal para loot rápido. Usa su portal para cajas lejanas.",
    "wraith": "Wraith es agresiva con su fase. Flanquea y sorprende.",
    "default": "Lo siento, no entiendo tu pregunta. Prueba con palabras como 'apex', 'estrategia' o 'arma'."
};

function getResponse(message) {
    const lowerMsg = message.toLowerCase();
    for (const key in chatbotResponses) {
        if (lowerMsg.includes(key)) {
            return chatbotResponses[key];
        }
    }
    return chatbotResponses.default;
}

document.getElementById('chatbot-toggle').addEventListener('click', () => {
    document.getElementById('chatbot-window').classList.toggle('active');
});

document.getElementById('chatbot-close').addEventListener('click', () => {
    document.getElementById('chatbot-window').classList.remove('active');
});

document.getElementById('chatbot-send').addEventListener('click', () => {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim();
    if (message) {
        addMessage('user', message);
        const response = getResponse(message);
        setTimeout(() => addMessage('bot', response), 500);
        input.value = '';
    }
});

document.getElementById('chatbot-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('chatbot-send').click();
    }
});

function addMessage(type, text) {
    const messages = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}`;
    msgDiv.textContent = text;
    messages.appendChild(msgDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Sub-tabs for Warzone section
document.querySelectorAll('.sub-tab[data-sub*="wz"]').forEach(tab => {
    tab.addEventListener('click', () => {
        const container = tab.closest('.game-content');
        container.querySelectorAll('.sub-tab[data-sub*="wz"], .sub-content[data-sub*="wz"]').forEach(el => el.classList.remove('active'));
        tab.classList.add('active');
        container.querySelector(`.sub-content[data-sub="${tab.getAttribute('data-sub')}"]`).classList.add('active');
    });
});

// Sub-tabs for Maps section
document.querySelectorAll('.sub-tab[data-sub*="maps"]').forEach(tab => {
    tab.addEventListener('click', () => {
        const container = tab.closest('.game-content');
        container.querySelectorAll('.sub-tab[data-sub*="maps"], .sub-content[data-sub*="maps"]').forEach(el => el.classList.remove('active'));
        tab.classList.add('active');
        container.querySelector(`.sub-content[data-sub="${tab.getAttribute('data-sub')}"]`).classList.add('active');
    });
});