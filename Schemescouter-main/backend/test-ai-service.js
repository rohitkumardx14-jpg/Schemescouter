require('dotenv').config();
const { getAiRecommendation } = require('./services/gemini');

(async () => {
    try {
        const resp = await getAiRecommendation({ user: { name: 'Vikas' }, schemes: [{name: 'Test Scheme'}] });
        console.log("RESPONSE:", resp);
    } catch (e) {
        console.log("ERROR:", e);
    }
})();
