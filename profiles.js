// profiles.js
// Demo profile data for LoreLens.
// Each profile simulates a different Instagram saved-post preference pattern.

const LORELENS_PROFILES = {
  japan_demo: {
    displayName: "Japan Culture Traveler",
    fallbackId: "japan_demo",
    analysisSubtitle: "Instagramの保存済みから抽出した日本旅行の傾向",
    mapCenter: [35.0000, 135.7750],
    mapZoom: 13,

    savedData: [
      {
        region: "Tokyo",
        count: 15,
        images: [
          { name: "渋谷スクランブル交差点", url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf" },
          { name: "新宿御苑", url: "https://images.unsplash.com/photo-1555529355-4728ef73d1ed" },
          { name: "東京タワー", url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26" },
          { name: "浅草寺", url: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8" },
          { name: "代々木公園", url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd" }
        ]
      },
      {
        region: "Kyoto",
        count: 10,
        images: [
          { name: "清水寺", url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e" },
          { name: "伏見稲荷大社", url: "https://images.unsplash.com/photo-1528360983277-13d401cdc186" },
          { name: "金閣寺", url: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9" },
          { name: "嵐山", url: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36" },
          { name: "祇園", url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e" }
        ]
      },
      {
        region: "Osaka",
        count: 7,
        images: [
          { name: "道頓堀", url: "https://images.unsplash.com/photo-1590559899731-a382839e5549" },
          { name: "大阪城", url: "https://images.unsplash.com/photo-1571439773822-7945ca09c857" },
          { name: "梅田スカイビル", url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b" }
        ]
      }
    ],

    lensAnalysis: [
      {
        label: "Calm Places",
        value: "92%",
        suggestion: "静寂を楽しめる寺社や庭園への関心が高いです。",
        images: [
          "https://images.unsplash.com/photo-1545569341-9eb8b30979d9",
          "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"
        ]
      },
      {
        label: "Local Food",
        value: "88%",
        suggestion: "地元の味や市場めぐりに強い興味があります。",
        images: [
          "https://images.unsplash.com/photo-1526318896980-cf78c088247c",
          "https://images.unsplash.com/photo-1533757271378-f71667610023"
        ]
      },
      {
        label: "Aesthetic Cafes",
        value: "81%",
        suggestion: "写真映えするカフェや街歩きスポットも好まれています。",
        images: [
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
          "https://images.unsplash.com/photo-1501339817302-382d3d050ad7"
        ]
      },
      {
        label: "Low-Crowd Spots",
        value: "74%",
        suggestion: "人混みを避けて落ち着いて過ごせる場所との相性が良いです。",
        images: [
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
          "https://images.unsplash.com/photo-1472214103451-9374bd1c798e"
        ]
      }
    ],

    recommendations: [
      {
        tag: "Culture",
        title: "Kanazawa",
        text: "歴史、庭園、静かな街歩きを楽しむ旅"
      },
      {
        tag: "Aesthetic",
        title: "Kamakura",
        text: "海辺のカフェと古都散策を組み合わせる旅"
      }
    ],

    planCards: {
      efficient: {
        title: "Efficient",
        label: "Fastest",
        description: "時間を有効に使いたい方向け"
      },
      standard: {
        title: "Standard",
        label: "Popular",
        description: "王道の京都を楽しみたい方向け"
      },
      "golden-hour": {
        title: "Golden Hour",
        label: "Scenic",
        description: "最高の写真が撮りたい方向け"
      }
    },

    routes: {
      efficient: [
        { type: "spot", name: "伏見稲荷大社", time: "07:00 - 08:30", coords: [34.9671, 135.7727], detail: "朝の空気が澄んでいる時間に千本鳥居を歩きます。奥社奉拝所までをゆっくり巡るコースです。" },
        { type: "travel", icon: "fa-train", text: "京阪本線で三条方面へ移動（約30分）" },
        { type: "spot", name: "本能寺", time: "09:10 - 10:00", coords: [35.0103, 135.7680], detail: "市街地の中にある歴史スポットを短時間で訪問します。" },
        { type: "travel", icon: "fa-taxi", text: "タクシーで東山方面へ移動（約15分）" },
        { type: "spot", name: "清水寺", time: "10:30 - 12:30", coords: [34.9948, 135.7850], detail: "清水寺と産寧坂・二年坂をまとめて楽しみます。" },
        { type: "travel", icon: "fa-bus", text: "昼食後、市バスで二条城方面へ移動" },
        { type: "spot", name: "二条城", time: "15:00 - 16:30", coords: [35.0142, 135.7482], detail: "午後の落ち着いた時間帯に二の丸御殿と庭園を見学します。" }
      ],
      standard: [
        { type: "spot", name: "清水寺", time: "06:00 - 07:30", coords: [34.9948, 135.7850], detail: "開門直後の静かな時間を狙います。朝の光で舞台からの眺めも綺麗です。" },
        { type: "travel", icon: "fa-bus", text: "市バスで二条城へ移動（約25分）" },
        { type: "spot", name: "二条城", time: "08:45 - 10:15", coords: [35.0142, 135.7482], detail: "開門直後に入り、混雑する前の二の丸御殿を見学します。" },
        { type: "travel", icon: "fa-walking", text: "街中を歩いて本能寺へ移動" },
        { type: "spot", name: "本能寺", time: "11:00 - 12:00", coords: [35.0103, 135.7680], detail: "信長公ゆかりの場所を静かに訪れます。" },
        { type: "travel", icon: "fa-train", text: "夕方の伏見稲荷へ移動（約30分）" },
        { type: "spot", name: "伏見稲荷大社", time: "17:30 - 19:00", coords: [34.9671, 135.7727], detail: "夕方以降の神秘的な雰囲気を楽しみます。" }
      ],
      "golden-hour": [
        { type: "spot", name: "本能寺", time: "07:00 - 08:00", coords: [35.0103, 135.7680], detail: "朝の斜光が境内に入る時間を狙います。" },
        { type: "travel", icon: "fa-taxi", text: "タクシーで清水寺方面へ移動" },
        { type: "spot", name: "清水寺", time: "09:30 - 11:30", coords: [34.9948, 135.7850], detail: "午前中の光で寺院と坂道の写真を撮りやすい時間です。" },
        { type: "travel", icon: "fa-bus", text: "市バスで二条城へ移動" },
        { type: "spot", name: "二条城", time: "13:30 - 15:30", coords: [35.0142, 135.7482], detail: "庭園の緑と建築装飾を明るい時間に楽しみます。" },
        { type: "travel", icon: "fa-train", text: "夕刻の伏見稲荷へ移動" },
        { type: "spot", name: "伏見稲荷大社", time: "16:30 - 18:30", coords: [34.9671, 135.7727], detail: "夕方の光で朱色の鳥居がより印象的に見える時間です。" }
      ]
    }
  },

  outdoor_demo: {
    displayName: "Outdoor Nature Explorer",
    fallbackId: "outdoor_demo",
    analysisSubtitle: "Saved posts show a strong preference for mountains, lakes, trails, and low-crowd nature.",
    mapCenter: [46.0207, 7.7491],
    mapZoom: 11,

    savedData: [
      {
        region: "Swiss Alps",
        count: 14,
        images: [
          { name: "Zermatt", url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7" },
          { name: "Matterhorn Viewpoint", url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
          { name: "Gornergrat", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" },
          { name: "Riffelsee", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
          { name: "Alpine Trail", url: "https://images.unsplash.com/photo-1551632811-561732d1e306" }
        ]
      },
      {
        region: "Canadian Rockies",
        count: 11,
        images: [
          { name: "Lake Louise", url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" },
          { name: "Moraine Lake", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4" },
          { name: "Banff National Park", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
          { name: "Jasper", url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" }
        ]
      },
      {
        region: "Iceland",
        count: 8,
        images: [
          { name: "Skógafoss", url: "https://images.unsplash.com/photo-1504829857797-ddff29c27927" },
          { name: "Black Sand Beach", url: "https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b" },
          { name: "Glacier Lagoon", url: "https://images.unsplash.com/photo-1520763185298-1b434c919102" }
        ]
      },
      {
        region: "Pacific Northwest",
        count: 6,
        images: [
          { name: "Mount Rainier", url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" },
          { name: "Olympic National Park", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e" },
          { name: "Vancouver Island", url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" }
        ]
      }
    ],

    lensAnalysis: [
      {
        label: "Mountain Trails",
        value: "96%",
        suggestion: "The saved posts strongly favor hiking routes and high-altitude viewpoints.",
        images: [
          "https://images.unsplash.com/photo-1551632811-561732d1e306",
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
        ]
      },
      {
        label: "Glaciers & Lakes",
        value: "91%",
        suggestion: "Blue lakes, glaciers, and reflective landscapes appear repeatedly.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
        ]
      },
      {
        label: "Low-Crowd Nature",
        value: "87%",
        suggestion: "This user prefers wide-open scenery over crowded city attractions.",
        images: [
          "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
        ]
      },
      {
        label: "Road Trip Friendly",
        value: "79%",
        suggestion: "The pattern fits flexible trips with scenic stops along the way.",
        images: [
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
          "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
        ]
      }
    ],

    recommendations: [
      {
        tag: "Hiking",
        title: "Swiss Alps",
        text: "Mountain trails, alpine lakes, and scenic railway access"
      },
      {
        tag: "Nature",
        title: "Canadian Rockies",
        text: "Lakes, viewpoints, wildlife, and national park road trips"
      },
      {
        tag: "Landscape",
        title: "Iceland South Coast",
        text: "Waterfalls, black sand beaches, glaciers, and dramatic light"
      }
    ],

    planCards: {
      efficient: {
        title: "Efficient",
        label: "Trail Day",
        description: "A compact alpine route with iconic views"
      },
      standard: {
        title: "Standard",
        label: "Balanced",
        description: "Nature, village time, and scenic viewpoints"
      },
      "golden-hour": {
        title: "Golden Hour",
        label: "Photo Route",
        description: "Best for soft light and mountain photography"
      }
    },

    routes: {
      efficient: [
        { type: "spot", name: "Zermatt Village", time: "07:30 - 08:30", coords: [46.0207, 7.7491], detail: "Start early in Zermatt and prepare for a high-altitude scenic day." },
        { type: "travel", icon: "fa-train", text: "Take the mountain railway toward Gornergrat" },
        { type: "spot", name: "Gornergrat", time: "09:30 - 11:00", coords: [45.9833, 7.7850], detail: "A panoramic viewpoint with wide views of the Matterhorn and surrounding peaks." },
        { type: "travel", icon: "fa-person-hiking", text: "Short alpine walk toward Riffelsee" },
        { type: "spot", name: "Riffelsee", time: "11:30 - 13:00", coords: [45.9848, 7.7707], detail: "A classic lake viewpoint where the Matterhorn can reflect on calm days." },
        { type: "travel", icon: "fa-train", text: "Return by railway and rest in town" },
        { type: "spot", name: "Zermatt Viewpoint", time: "16:30 - 18:00", coords: [46.0230, 7.7520], detail: "End with an easy viewpoint near town before dinner." }
      ],
      standard: [
        { type: "spot", name: "Sunnegga", time: "08:30 - 10:00", coords: [46.0172, 7.7834], detail: "A gentle start with mountain views and easy access from Zermatt." },
        { type: "travel", icon: "fa-person-hiking", text: "Light hike toward alpine lake area" },
        { type: "spot", name: "Leisee", time: "10:30 - 12:00", coords: [46.0166, 7.7893], detail: "A calm lake stop suitable for relaxed walking and photos." },
        { type: "travel", icon: "fa-mug-hot", text: "Lunch break at a mountain restaurant" },
        { type: "spot", name: "Findeln", time: "13:30 - 15:00", coords: [46.0103, 7.7764], detail: "A small alpine hamlet with scenic views and a slower pace." },
        { type: "travel", icon: "fa-train", text: "Return to Zermatt for late afternoon" },
        { type: "spot", name: "Zermatt Old Village", time: "16:00 - 17:30", coords: [46.0196, 7.7469], detail: "A relaxed ending with local architecture and village atmosphere." }
      ],
      "golden-hour": [
        { type: "spot", name: "Zermatt Village", time: "09:30 - 11:00", coords: [46.0207, 7.7491], detail: "Start later to save energy for the best light in the afternoon." },
        { type: "travel", icon: "fa-train", text: "Go up toward the Riffelsee area" },
        { type: "spot", name: "Riffelsee", time: "14:30 - 16:00", coords: [45.9848, 7.7707], detail: "Arrive before the light becomes soft and wait for reflection conditions." },
        { type: "travel", icon: "fa-camera", text: "Move slowly between viewpoints" },
        { type: "spot", name: "Rotenboden", time: "16:15 - 17:15", coords: [45.9866, 7.7650], detail: "A strong photo stop with open alpine scenery." },
        { type: "travel", icon: "fa-train", text: "Return after golden-hour shooting" },
        { type: "spot", name: "Zermatt Evening Walk", time: "18:30 - 19:30", coords: [46.0207, 7.7491], detail: "Finish with village lights and mountain silhouettes." }
      ]
    }
  }
};

function getProfileKeyFromInput(instagramId) {
  const normalizedId = String(instagramId || "").trim().toLowerCase();
  if (LORELENS_PROFILES[normalizedId]) {
    return normalizedId;
  }
  return "japan_demo";
}

function getCurrentProfile() {
  const savedKey = localStorage.getItem("loreLens_profile_key") || "japan_demo";
  return LORELENS_PROFILES[savedKey] || LORELENS_PROFILES.japan_demo;
}