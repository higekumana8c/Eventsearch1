// グローバル変数
let currentDate = new Date();
let events = [];
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

// DOMが読み込まれた後に実行
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// アプリケーション初期化
function initializeApp() {
    setupNavigation();
    setupCalendar();
    setupSearch();
    loadTodayTomorrowEvents();
    generateCalendar(currentYear, currentMonth);
}

// ナビゲーション設定
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // アクティブなリンクを更新
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // セクションを切り替え
            const targetId = this.getAttribute('href').substring(1);
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
        });
    });
}

// カレンダー設定
function setupCalendar() {
    const prevBtn = document.getElementById('prev-month');
    const nextBtn = document.getElementById('next-month');
    
    prevBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        generateCalendar(currentYear, currentMonth);
    });
    
    nextBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        generateCalendar(currentYear, currentMonth);
    });
}

// 検索機能設定
function setupSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// 今日・明日のイベント読み込み
async function loadTodayTomorrowEvents() {
    const loadingElement = document.getElementById('loading-today');
    const eventsContainer = document.getElementById('today-events');
    
    try {
        // サンプルイベントデータ（実際の実装では外部APIから取得）
        const todayTomorrowEvents = await fetchTodayTomorrowEvents();
        
        loadingElement.style.display = 'none';
        displayEvents(todayTomorrowEvents, eventsContainer);
        
    } catch (error) {
        loadingElement.innerHTML = '<i class="fas fa-exclamation-triangle"></i> イベント情報の取得に失敗しました';
        console.error('Error loading events:', error);
    }
}

// 今日・明日のイベント取得（サンプルデータ）
async function fetchTodayTomorrowEvents() {
    // 実際の実装では、高知県の各種イベントサイトのAPIやスクレイピングを行う
    // ここではサンプルデータを返す
    return new Promise((resolve) => {
        setTimeout(() => {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            const sampleEvents = [
                {
                    id: 1,
                    title: '高知城公園 親子ピクニック',
                    date: formatDate(today),
                    location: '高知城公園',
                    description: '家族みんなで楽しめるピクニックイベント。お弁当持参でお越しください。',
                    category: 'outdoor'
                },
                {
                    id: 2,
                    title: 'オーテピア図書館 読み聞かせ会',
                    date: formatDate(today),
                    location: 'オーテピア高知図書館',
                    description: '3歳から小学生向けの読み聞かせ会。参加無料です。',
                    category: 'indoor'
                },
                {
                    id: 3,
                    title: 'アンパンマンミュージアム 特別展',
                    date: formatDate(tomorrow),
                    location: '香美市立やなせたかし記念館',
                    description: 'アンパンマンの世界を楽しめる特別展示。親子で楽しめます。',
                    category: 'museum'
                },
                {
                    id: 4,
                    title: '桂浜水族館 イルカショー',
                    date: formatDate(tomorrow),
                    location: '桂浜水族館',
                    description: '迫力満点のイルカショー。家族みんなで海の生き物と触れ合えます。',
                    category: 'aquarium'
                }
            ];
            
            events = [...events, ...sampleEvents];
            resolve(sampleEvents);
        }, 1000);
    });
}

// 月間イベント取得（サンプルデータ）
async function fetchMonthlyEvents(year, month) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const monthlyEvents = [];
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            
            // ランダムにイベントを生成
            for (let day = 1; day <= daysInMonth; day++) {
                if (Math.random() > 0.7) { // 30%の確率でイベントがある
                    const eventDate = new Date(year, month, day);
                    monthlyEvents.push({
                        id: Date.now() + Math.random(),
                        title: getRandomEventTitle(),
                        date: formatDate(eventDate),
                        location: getRandomLocation(),
                        description: 'サンプルイベントの説明文です。',
                        category: getRandomCategory()
                    });
                }
            }
            
            resolve(monthlyEvents);
        }, 500);
    });
}

// ランダムなイベントタイトル生成
function getRandomEventTitle() {
    const titles = [
        '親子工作教室',
        '自然観察会',
        '音楽コンサート',
        '料理体験教室',
        'スポーツ大会',
        '科学実験ショー',
        '絵本の読み聞かせ',
        'ダンス教室',
        '写真撮影会',
        '季節のお祭り'
    ];
    return titles[Math.floor(Math.random() * titles.length)];
}

// ランダムな場所生成
function getRandomLocation() {
    const locations = [
        '高知城公園',
        'オーテピア高知図書館',
        '高知県立美術館',
        '桂浜水族館',
        '高知市文化プラザ',
        '春野総合運動公園',
        '高知みらい科学館',
        '土佐山田町総合文化センター',
        '南国市立図書館',
        '香南市野市図書館'
    ];
    return locations[Math.floor(Math.random() * locations.length)];
}

// ランダムなカテゴリ生成
function getRandomCategory() {
    const categories = ['outdoor', 'indoor', 'museum', 'sports', 'culture'];
    return categories[Math.floor(Math.random() * categories.length)];
}

// イベント表示
function displayEvents(eventList, container) {
    if (eventList.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">該当するイベントが見つかりませんでした。</p>';
        return;
    }
    
    container.innerHTML = eventList.map(event => `
        <div class="event-card">
            <div class="event-date">${event.date}</div>
            <div class="event-title">${event.title}</div>
            <div class="event-location"><i class="fas fa-map-marker-alt"></i> ${event.location}</div>
            <div class="event-description">${event.description}</div>
        </div>
    `).join('');
}

// カレンダー生成
async function generateCalendar(year, month) {
    const monthNames = [
        '1月', '2月', '3月', '4月', '5月', '6月',
        '7月', '8月', '9月', '10月', '11月', '12月'
    ];
    
    const dayNames = ['日', '月', '火', '水', '木', '金', '土'];
    
    // 月表示を更新
    document.getElementById('current-month').textContent = `${year}年 ${monthNames[month]}`;
    
    // 月間イベントを取得
    const monthlyEvents = await fetchMonthlyEvents(year, month);
    
    // カレンダーグリッドを生成
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';
    
    // 曜日ヘッダーを追加
    dayNames.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // 月の最初の日と最後の日を取得
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    // カレンダーの日付を生成
    for (let i = 0; i < 42; i++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = currentDate.getDate();
        
        // 他の月の日付
        if (currentDate.getMonth() !== month) {
            dayElement.classList.add('other-month');
        }
        
        // イベントがある日をチェック
        const dayEvents = monthlyEvents.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.toDateString() === currentDate.toDateString();
        });
        
        if (dayEvents.length > 0) {
            dayElement.classList.add('has-events');
            dayEvents.forEach(() => {
                const dot = document.createElement('div');
                dot.className = 'event-dot';
                dayElement.appendChild(dot);
            });
        }
        
        // クリックイベントを追加
        dayElement.addEventListener('click', () => {
            // 選択状態を更新
            document.querySelectorAll('.calendar-day').forEach(day => {
                day.classList.remove('selected');
            });
            dayElement.classList.add('selected');
            
            // 選択された日のイベントを表示
            showSelectedDateEvents(currentDate, dayEvents);
        });
        
        calendarGrid.appendChild(dayElement);
    }
}

// 選択された日のイベント表示
function showSelectedDateEvents(date, dayEvents) {
    const container = document.getElementById('selected-date-events');
    const formattedDate = formatDate(date);
    
    if (dayEvents.length === 0) {
        container.innerHTML = `
            <h3>${formattedDate}のイベント</h3>
            <p style="color: #666; text-align: center; padding: 20px;">この日にはイベントがありません。</p>
        `;
    } else {
        container.innerHTML = `
            <h3>${formattedDate}のイベント</h3>
            <div class="events-grid">
                ${dayEvents.map(event => `
                    <div class="event-card">
                        <div class="event-title">${event.title}</div>
                        <div class="event-location"><i class="fas fa-map-marker-alt"></i> ${event.location}</div>
                        <div class="event-description">${event.description}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    container.classList.add('show');
}

// 検索実行
async function performSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const query = searchInput.value.trim();
    
    if (!query) {
        searchResults.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">検索キーワードを入力してください。</p>';
        return;
    }
    
    searchResults.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 検索中...</div>';
    
    try {
        // 実際の実装では外部APIで検索
        const results = await searchEvents(query);
        
        if (results.length === 0) {
            searchResults.innerHTML = `<p style="text-align: center; color: #666; padding: 20px;">"${query}" に関するイベントが見つかりませんでした。</p>`;
        } else {
            searchResults.innerHTML = `
                <h3>検索結果: "${query}" (${results.length}件)</h3>
                <div class="events-grid">
                    ${results.map(event => `
                        <div class="event-card">
                            <div class="event-date">${event.date}</div>
                            <div class="event-title">${event.title}</div>
                            <div class="event-location"><i class="fas fa-map-marker-alt"></i> ${event.location}</div>
                            <div class="event-description">${event.description}</div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    } catch (error) {
        searchResults.innerHTML = '<p style="text-align: center; color: #e74c3c; padding: 20px;">検索中にエラーが発生しました。</p>';
        console.error('Search error:', error);
    }
}

// イベント検索（サンプル実装）
async function searchEvents(query) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // サンプル検索結果
            const allEvents = [
                {
                    id: 1,
                    title: '高知城公園 親子ピクニック',
                    date: '2024年9月8日',
                    location: '高知城公園',
                    description: '家族みんなで楽しめるピクニックイベント。'
                },
                {
                    id: 2,
                    title: 'オーテピア図書館 読み聞かせ会',
                    date: '2024年9月10日',
                    location: 'オーテピア高知図書館',
                    description: '3歳から小学生向けの読み聞かせ会。'
                },
                {
                    id: 3,
                    title: '親子料理教室',
                    date: '2024年9月15日',
                    location: '高知市文化プラザ',
                    description: '親子で一緒に料理を作る楽しい教室です。'
                }
            ];
            
            // 簡単な検索フィルタリング
            const results = allEvents.filter(event => 
                event.title.includes(query) || 
                event.location.includes(query) || 
                event.description.includes(query)
            );
            
            resolve(results);
        }, 800);
    });
}

// 日付フォーマット
function formatDate(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dayNames = ['日', '月', '火', '水', '木', '金', '土'];
    const dayName = dayNames[date.getDay()];
    
    return `${year}年${month}月${day}日(${dayName})`;
}

// 実際のイベント収集機能（将来の拡張用）
async function collectEventsFromSources() {
    // 実際の実装では以下のようなソースからイベント情報を収集
    const sources = [
        'https://www.city.kochi.kochi.jp/', // 高知市公式サイト
        'https://www.pref.kochi.lg.jp/',    // 高知県公式サイト
        // その他のイベント情報サイト
    ];
    
    // 各ソースからイベント情報をスクレイピングまたはAPI経由で取得
    // CORS制限により、実際の実装では別途バックエンドサーバーが必要
    
    console.log('イベント収集機能は開発中です');
}
