const myData = {
    images: [
        { url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9', title: 'Kyoto Temple' },
        { url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e', title: 'Matcha Cafe' },
        { url: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186', title: 'Old Street' },
        { url: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36', title: 'Anime Spot' }
    ],
    analysis: [
        { label: 'Culture', value: '92%' },
        { label: 'Food', value: '88%' },
        { label: 'Anime', value: '76%' },
        { label: 'Nature', value: '54%' }
    ]
};

function init() {
    // 1. 写真カードを表示
    const grid = document.getElementById('inspiration-grid');
    myData.images.forEach(img => {
        const div = document.createElement('div');
        div.className = 'image-card';
        div.innerHTML = `<img src="${img.url}"><p style="font-size:0.6rem; color:gray; text-align:center;">${img.title}</p>`;
        grid.appendChild(div);
    });

    // 2. 分析バーを表示
    const bars = document.getElementById('analysis-bars');
    myData.analysis.forEach(item => {
        const div = document.createElement('div');
        div.className = 'bar-container';
        div.innerHTML = `
            <div class="bar-label"><span>${item.label}</span><span>${item.value}</span></div>
            <div class="bar-bg"><div class="bar-fill" style="width: ${item.value}"></div></div>
        `;
        bars.appendChild(div);
    });

    // 3. インサイト（一言コメント）を表示
    document.getElementById('insight-text').innerText = 
        "You love cultural experiences and traditional aesthetics. Based on your saves, we suggest exploring hidden gems like Ninenzaka.";
}

// ページが読み込まれたら実行
window.onload = init;