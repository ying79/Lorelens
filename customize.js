//
//
const slider = document.getElementById("budgetSlider");
const text = document.getElementById("budgetText");

// スライダーを動かした時に数値をリアルタイム更新
slider.addEventListener("input", () => {
    // 3桁ごとにカンマを入れる整形
    const formattedValue = Number(slider.value).toLocaleString();
    text.innerText = "¥" + formattedValue;
});

// 生成ボタンの処理
document.getElementById("generateBtn").addEventListener("click", () => {
    const destination = document.getElementById("destination").value;
    const budget = slider.value;

    if (!destination) {
        alert("目的地を入力してください（例：鳥取県）");
        return;
    }

    const customizeData = {
        destination: destination,
        budget: budget
    };

    // データの保存
    localStorage.setItem("customizeData", JSON.stringify(customizeData));
    
    // 次のページ（4枚目のマップ画面）へ
    location.href = "plan.html";
});